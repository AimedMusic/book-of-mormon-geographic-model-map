"use strict";

(() => {
  const data = window.BOOK_OF_MORMON_DATA;
  if (!data || !Array.isArray(data.models) || !Array.isArray(data.sources)) {
    console.error("Project data did not load. Check assets/js/data.js.");
    return;
  }

  const byId = new Map(data.models.map(model => [model.id, model]));
  const sourceById = new Map(data.sources.map(source => [source.id, source]));
  const selectedModels = new Set();
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const escapeHTML = value => String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);

  function sourceLinks(ids) {
    return (ids || []).map(id => {
      const source = sourceById.get(id);
      return source ? `<a class="dialog-source" href="${escapeHTML(source.url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(source.name)}</a>` : "";
    }).join("");
  }

  function statusLabel(model) {
    return model.status === "lead" ? "Research lead" : "Cataloged · needs deeper research";
  }

  function modelCard(model) {
    return `
      <article class="model-card">
        <div class="card-top"><span class="category">${escapeHTML(model.family)}</span><span class="status-pill ${model.status === "lead" ? "lead" : ""}">${model.status === "lead" ? "Research lead" : "Cataloged"}</span></div>
        <h3>${escapeHTML(model.name)}</h3>
        ${model.proponents?.length ? `<p class="model-byline">${model.recordKind === "Model family overview" ? "Proponents include" : "By"} ${escapeHTML(model.proponents.join(" · "))}</p>` : ""}
        <p>${escapeHTML(model.summary)}</p>
        <div class="card-bottom"><span class="card-region">${escapeHTML(model.region)}</span><button class="card-open" data-model="${escapeHTML(model.id)}">View profile ↗</button></div>
      </article>`;
  }

  function renderModels() {
    const query = ($("#model-search")?.value || "").trim().toLowerCase();
    const status = $("#status-filter")?.value || "all";
    const filtered = data.models.filter(model => {
      const haystack = [model.name, model.family, model.region, model.summary, model.overview].join(" ").toLowerCase();
      return (!query || haystack.includes(query)) && (status === "all" || model.status === status);
    });
    $("#model-grid").innerHTML = filtered.map(modelCard).join("") || '<div class="empty-state"><strong>No matching entries.</strong><p>Try another search term or status filter.</p></div>';
    $("#result-count").textContent = `Showing ${filtered.length} of ${data.models.length} entries`;
  }

  function openModel(id) {
    const model = byId.get(id);
    if (!model) return;
    const fields = [
      ["Geographic scope", model.scope],
      ["Land northward", model.landNorthward || "Not specified in this profile."],
      ["Land southward", model.landSouthward || "Not specified in this profile."],
      ["Narrow neck of land", model.narrowNeck],
      ["River Sidon", model.riverSidon],
      ["Hill Cumorah", model.cumorah],
      ["Lehi's landing", model.landing],
      ["Evidence and arguments described by proponents", model.evidence],
      ["Critiques and responses", model.objections],
      ["Map status", model.mapStatus]
    ];
    $("#dialog-content").innerHTML = `
      <div class="dialog-meta"><span class="category">${escapeHTML(model.family)}</span><span class="status-pill ${model.status === "lead" ? "lead" : ""}">${escapeHTML(statusLabel(model))}</span>${model.recordKind ? `<span class="record-kind">${escapeHTML(model.recordKind)}</span>` : ""}</div>
      <h2>${escapeHTML(model.name)}</h2><p class="dialog-region">${escapeHTML(model.region)}</p>
      <p class="dialog-intro">${escapeHTML(model.overview)}</p>
      ${(model.proponents?.length || model.proposedDate) ? `<div class="profile-meta">
        ${model.proponents?.length ? `<section><h3>Proponent(s)</h3><p>${escapeHTML(model.proponents.join(" · "))}</p></section>` : ""}
        ${model.proposedDate ? `<section><h3>Development / publication date</h3><p>${escapeHTML(model.proposedDate)}</p></section>` : ""}
      </div>` : ""}
      ${model.primaryWorks?.length ? `<section class="profile-publications"><h3>Principal publications and source trail</h3><ul>${model.primaryWorks.map(work => `<li>${escapeHTML(work)}</li>`).join("")}</ul></section>` : ""}
      ${model.profileNote ? `<aside class="profile-note"><strong>Research note</strong><p>${escapeHTML(model.profileNote)}</p></aside>` : ""}
      ${model.sourceBasis ? `<aside class="source-basis"><strong>Source basis</strong><p>${escapeHTML(model.sourceBasis)}</p>${model.lastReviewed ? `<small>Reviewed for this project: ${escapeHTML(model.lastReviewed)}</small>` : ""}</aside>` : ""}
      <div class="dialog-fields">${fields.map(([label, value]) => `<section class="dialog-field"><h3>${escapeHTML(label)}</h3><p>${escapeHTML(value)}</p></section>`).join("")}</div>
      <h3 class="dialog-section">Questions for further research</h3>
      <ul class="dialog-list">${(model.questions || []).map(q => `<li>${escapeHTML(q)}</li>`).join("")}</ul>
      <h3 class="dialog-section">Discovery sources</h3><p class="helper">These links help locate material; they do not necessarily support every statement in this profile.</p>
      <div>${sourceLinks(model.sources)}</div>`;
    const dialog = $("#model-dialog");
    if (typeof dialog.showModal === "function") dialog.showModal();
    else alert(model.name + "\n\n" + model.overview);
  }

  function renderCompareOptions() {
    $("#compare-options").innerHTML = data.models.map(model => `
      <label class="compare-option"><input type="checkbox" value="${escapeHTML(model.id)}" ${selectedModels.has(model.id) ? "checked" : ""}>
      <span><strong>${escapeHTML(model.name)}</strong><br><small>${escapeHTML(model.region)}</small></span></label>`).join("");
    $("#compare-count").textContent = `${selectedModels.size} of 3 selected`;
    renderComparison();
  }

  function renderComparison() {
    const selected = Array.from(selectedModels).map(id => byId.get(id)).filter(Boolean);
    const output = $("#compare-output");
    if (selected.length < 2) {
      output.innerHTML = '<div class="empty-state"><span>⇄</span><strong>Your comparison will appear here.</strong><p>Select at least two models above.</p></div>';
      return;
    }
    const rows = [
      ["Family", model => model.family],
      ["Geographic region", model => model.region],
      ["Geographic scope", model => model.scope],
      ["Narrow neck", model => model.narrowNeck],
      ["River Sidon", model => model.riverSidon],
      ["Cumorah", model => model.cumorah],
      ["Landing location", model => model.landing],
      ["Evidence described", model => model.evidence],
      ["Map research status", model => model.mapStatus],
      ["Documentation status", model => statusLabel(model)]
    ];
    output.innerHTML = `<table class="comparison-table"><thead><tr><th>Comparison field</th>${selected.map(m => `<th>${escapeHTML(m.name)}</th>`).join("")}</tr></thead><tbody>${rows.map(([label, getter]) => `<tr><th>${escapeHTML(label)}</th>${selected.map(m => `<td>${escapeHTML(getter(m))}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
  }

  function renderSources() {
    $("#source-list").innerHTML = data.sources.map(source => `
      <a class="source-item" href="${escapeHTML(source.url)}" target="_blank" rel="noopener noreferrer"><strong>${escapeHTML(source.name)}</strong><small>${escapeHTML(source.kind)} · ${escapeHTML(source.note)}</small></a>`).join("");
  }

  function renderMapQueue() {
    $("#map-queue").innerHTML = data.models.map(model => `
      <div class="queue-item"><span>${escapeHTML(model.name)}</span><span>${escapeHTML(model.mapStatus)}</span></div>`).join("");
  }

  function showView(name) {
    if (!$("#view-" + name)) name = "home";
    $$(".view").forEach(view => {
      const active = view.id === "view-" + name;
      view.hidden = !active;
      view.classList.toggle("active", active);
    });
    $$(".nav-link").forEach(button => button.classList.toggle("active", button.dataset.view === name));
    $("#main-nav").classList.remove("open");
    $("#menu-toggle").setAttribute("aria-expanded", "false");
    window.scrollTo({top:0, behavior:"smooth"});
    if (name === "models") renderModels();
    if (name === "compare") renderCompareOptions();
  }

  document.addEventListener("click", event => {
    const viewButton = event.target.closest("[data-view]");
    if (viewButton) {
      event.preventDefault();
      showView(viewButton.dataset.view);
      return;
    }
    const modelButton = event.target.closest("[data-model]");
    if (modelButton) openModel(modelButton.dataset.model);
  });

  $("#menu-toggle").addEventListener("click", () => {
    const menu = $("#main-nav");
    const open = menu.classList.toggle("open");
    $("#menu-toggle").setAttribute("aria-expanded", String(open));
  });

  $("#model-search").addEventListener("input", renderModels);
  $("#status-filter").addEventListener("change", renderModels);

  $("#compare-options").addEventListener("change", event => {
    const input = event.target;
    if (!input.matches('input[type="checkbox"]')) return;
    if (input.checked && selectedModels.size >= 3) {
      input.checked = false;
      return;
    }
    if (input.checked) selectedModels.add(input.value);
    else selectedModels.delete(input.value);
    renderCompareOptions();
  });

  const featuredIds = ["heartland", "sorenson-1955", "meldrum-heartland", "ferguson-hunter-1950", "pate-2002", "poulsen-2004"];
  $("#home-models").innerHTML = featuredIds.map(id => byId.get(id)).filter(Boolean).map(modelCard).join("");
  renderModels();
  renderSources();
  renderMapQueue();
})();