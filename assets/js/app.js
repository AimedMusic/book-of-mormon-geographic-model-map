"use strict";

(() => {
  const data = window.BOOK_OF_MORMON_DATA;
  if (!data || !Array.isArray(data.models) || !Array.isArray(data.sources)) {
    console.error("Project data did not load. Check assets/js/data.js.");
    return;
  }

  const byId = new Map(data.models.map(model => [model.id, model]));
  const sourceById = new Map(data.sources.map(source => [source.id, source]));
  const selectedCompareIds = { first: "heartland", second: "sorenson-1955" };
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const escapeHTML = value => String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);

  function entryType(model) {
    if (model.status === "lead") return "Research lead";
    if (model.recordKind === "Model family overview") return "Model family";
    return "Individual profile";
  }

  function statusClass(model) {
    return model.status === "lead" ? "lead" : "";
  }

  function modelCard(model) {
    const attribution = model.proponents?.length
      ? `<p class="model-byline">${model.recordKind === "Model family overview" ? "Includes" : "Proposed by"} ${escapeHTML(model.proponents.slice(0, 2).join(" · "))}${model.proponents.length > 2 ? " and others" : ""}</p>`
      : "";
    return `
      <article class="model-card">
        <div class="card-top"><span class="category">${escapeHTML(model.family)}</span><span class="status-pill ${statusClass(model)}">${escapeHTML(entryType(model))}</span></div>
        <h3>${escapeHTML(model.name)}</h3>
        ${attribution}
        <p>${escapeHTML(model.summary)}</p>
        <div class="card-bottom"><span class="card-region">${escapeHTML(model.region)}</span><button class="card-open" data-model="${escapeHTML(model.id)}">Open profile <span aria-hidden="true">→</span></button></div>
      </article>`;
  }

  function renderHome() {
    $("#stat-models").textContent = data.models.length;
    $("#stat-profiles").textContent = data.models.filter(m => m.status !== "lead" && m.recordKind !== "Model family overview").length;
    $("#stat-sources").textContent = data.sources.length;
    const featuredIds = ["heartland", "mesoamerican", "sorenson-1955"];
    $("#home-models").innerHTML = featuredIds.map(id => byId.get(id)).filter(Boolean).map(modelCard).join("");
  }

  function populateFamilyFilter() {
    const families = [...new Set(data.models.map(model => model.family).filter(Boolean))].sort((a,b)=>a.localeCompare(b));
    $("#family-filter").innerHTML = '<option value="all">All families</option>' + families.map(f => `<option value="${escapeHTML(f)}">${escapeHTML(f)}</option>`).join("");
  }

  function renderModels() {
    const query = ($("#model-search").value || "").trim().toLowerCase();
    const family = $("#family-filter").value || "all";
    const type = $("#status-filter").value || "all";
    const filtered = data.models.filter(model => {
      const haystack = [model.name, model.family, model.region, model.summary, model.overview, ...(model.proponents || []), ...(model.primaryWorks || [])].join(" ").toLowerCase();
      const matchesType = type === "all" ||
        (type === "family" && model.recordKind === "Model family overview") ||
        (type === "profile" && model.status !== "lead" && model.recordKind !== "Model family overview") ||
        (type === "lead" && model.status === "lead");
      return (!query || haystack.includes(query)) && (family === "all" || model.family === family) && matchesType;
    });
    $("#model-grid").innerHTML = filtered.map(modelCard).join("") || '<div class="empty-state"><strong>No matching models found.</strong><p>Try another name, researcher, region, or filter.</p></div>';
    $("#result-count").textContent = `Showing ${filtered.length} of ${data.models.length} catalog entries`;
  }

  function sourceCards(ids) {
    return (ids || []).map(id => {
      const source = sourceById.get(id);
      if (!source) return "";
      return `<a class="dialog-source" href="${escapeHTML(source.url)}" target="_blank" rel="noopener noreferrer"><strong>${escapeHTML(source.name)}</strong><small>${escapeHTML(source.kind)} · ${escapeHTML(source.note)}</small></a>`;
    }).join("");
  }

  function profileFields(model, fields) {
    return fields.map(([label, value]) => `
      <section class="dialog-field"><h3>${escapeHTML(label)}</h3><p>${escapeHTML(value || "Not specified in this profile.")}</p></section>`
    ).join("");
  }

  function openModel(id) {
    const model = byId.get(id);
    if (!model) return;

    const overviewPanel = `
      <section class="profile-panel" data-profile-panel="overview">
        <h3 class="profile-panel-title">At a glance</h3>
        <p class="dialog-intro">${escapeHTML(model.overview)}</p>
        ${(model.proponents?.length || model.proposedDate) ? `<div class="profile-meta">
          ${model.proponents?.length ? `<section><h3>Proponent(s)</h3><p>${escapeHTML(model.proponents.join(" · "))}</p></section>` : ""}
          ${model.proposedDate ? `<section><h3>Development / publication</h3><p>${escapeHTML(model.proposedDate)}</p></section>` : ""}
        </div>` : ""}
        ${model.primaryWorks?.length ? `<section class="profile-publications"><h3>Principal publications</h3><ul>${model.primaryWorks.map(work => `<li>${escapeHTML(work)}</li>`).join("")}</ul></section>` : ""}
        ${model.profileNote ? `<aside class="profile-note"><strong>Important research note</strong><p>${escapeHTML(model.profileNote)}</p></aside>` : ""}
        ${model.sourceBasis ? `<aside class="source-basis"><strong>What this profile is based on</strong><p>${escapeHTML(model.sourceBasis)}</p>${model.lastReviewed ? `<small>Reviewed for this project: ${escapeHTML(model.lastReviewed)}</small>` : ""}</aside>` : ""}
      </section>`;

    const geographyPanel = `
      <section class="profile-panel" data-profile-panel="geography" hidden>
        <h3 class="profile-panel-title">Proposed geography</h3>
        <div class="dialog-fields">${profileFields(model,[
          ["Geographic scope",model.scope],
          ["Land northward",model.landNorthward],
          ["Land southward",model.landSouthward],
          ["Narrow neck of land",model.narrowNeck],
          ["River Sidon",model.riverSidon],
          ["Hill Cumorah",model.cumorah],
          ["Lehi's landing",model.landing],
          ["Map and location status",model.mapStatus]
        ])}</div>
      </section>`;

    const evidencePanel = `
      <section class="profile-panel" data-profile-panel="evidence" hidden>
        <h3 class="profile-panel-title">Arguments & open questions</h3>
        <div class="evidence-block"><h3>Arguments described by proponents</h3><p>${escapeHTML(model.evidence || "No detailed argument has been recorded yet.")}</p></div>
        <div class="evidence-block"><h3>Critiques and responses</h3><p>${escapeHTML(model.objections || "No model-specific critique has been recorded yet.")}</p></div>
        <details class="research-questions"><summary>Questions still to investigate</summary><ul>${(model.questions || []).map(q => `<li>${escapeHTML(q)}</li>`).join("")}</ul></details>
      </section>`;

    const sourcesPanel = `
      <section class="profile-panel" data-profile-panel="sources" hidden>
        <h3 class="profile-panel-title">Sources for this profile</h3>
        <p class="source-intro">Open the references below to examine the source material. A catalog or secondary summary may help locate a claim; it does not replace checking the original publication.</p>
        ${sourceCards(model.sources) || '<p class="empty-source">Sources still need to be added to this entry.</p>'}
      </section>`;

    $("#dialog-content").innerHTML = `
      <section class="profile-hero">
        <div class="profile-hero-copy">
          <div class="dialog-meta"><span class="category">${escapeHTML(model.family)}</span><span class="status-pill ${statusClass(model)}">${escapeHTML(entryType(model))}</span></div>
          <h2 class="profile-title" id="profile-dialog-title">${escapeHTML(model.name)}</h2>
          <p class="dialog-region">${escapeHTML(model.region)}</p>
        </div>
        <aside class="profile-index-card"><span>ATLAS ENTRY</span><strong>${String(data.models.findIndex(item => item.id === model.id) + 1).padStart(2,"0")}</strong><small>Research record</small></aside>
      </section>
      <nav class="profile-tabs" role="tablist" aria-label="Model profile sections">
        <button class="profile-tab" type="button" role="tab" aria-selected="true" data-profile-tab="overview">Overview</button>
        <button class="profile-tab" type="button" role="tab" aria-selected="false" data-profile-tab="geography">Proposed geography</button>
        <button class="profile-tab" type="button" role="tab" aria-selected="false" data-profile-tab="evidence">Arguments & questions</button>
        <button class="profile-tab" type="button" role="tab" aria-selected="false" data-profile-tab="sources">Sources</button>
      </nav>
      ${overviewPanel}${geographyPanel}${evidencePanel}${sourcesPanel}`;

    const dialog = $("#model-dialog");
    dialog.scrollTop = 0;
    if (typeof dialog.showModal === "function") dialog.showModal();
    else alert(model.name + "\\n\\n" + model.overview);
  }

  function setProfileTab(name) {
    $$(".profile-tab").forEach(button => button.setAttribute("aria-selected", String(button.dataset.profileTab === name)));
    $$("[data-profile-panel]").forEach(panel => panel.hidden = panel.dataset.profilePanel !== name);
  }

  function populateCompareSelects() {
    const options = data.models.map(model => `<option value="${escapeHTML(model.id)}">${escapeHTML(model.name)} · ${escapeHTML(entryType(model))}</option>`).join("");
    $("#compare-first").innerHTML = options;
    $("#compare-second").innerHTML = options;
    $("#compare-first").value = selectedCompareIds.first;
    $("#compare-second").value = selectedCompareIds.second;
    renderComparison();
  }

  function comparisonCard(model) {
    const fields = [
      ["Geographic region",model.region],
      ["Narrow neck",model.narrowNeck],
      ["River Sidon",model.riverSidon],
      ["Hill Cumorah",model.cumorah],
      ["Lehi's landing",model.landing],
      ["Land northward",model.landNorthward],
      ["Land southward",model.landSouthward]
    ];
    return `<article class="compare-card">
      <div class="card-top"><span class="category">${escapeHTML(model.family)}</span><span class="status-pill ${statusClass(model)}">${escapeHTML(entryType(model))}</span></div>
      <h2>${escapeHTML(model.name)}</h2><p class="compare-region">${escapeHTML(model.region)}</p>
      ${fields.map(([label,value])=>`<section class="compare-field"><h3>${escapeHTML(label)}</h3><p>${escapeHTML(value || "Not specified in this profile.")}</p></section>`).join("")}
      <button class="text-link" data-model="${escapeHTML(model.id)}">Open full profile →</button>
    </article>`;
  }

  function renderComparison() {
    const first = byId.get($("#compare-first").value);
    const second = byId.get($("#compare-second").value);
    if (!first || !second) return;
    if (first.id === second.id) {
      $("#compare-output").innerHTML = '<div class="empty-state"><strong>Choose two different entries.</strong><p>Select a different model in either menu to compare them.</p></div>';
      return;
    }
    $("#compare-output").innerHTML = `<div class="compare-grid">${comparisonCard(first)}${comparisonCard(second)}</div>`;
  }

  function renderSources() {
    const featuredIds = ["byu-geographies","sorenson-sourcebook","sorenson-1985-book"];
    const featured = featuredIds.map(id => sourceById.get(id)).filter(Boolean);
    $("#source-featured").innerHTML = featured.map(source => `
      <a class="source-feature-card" href="${escapeHTML(source.url)}" target="_blank" rel="noopener noreferrer">
        <span>${escapeHTML(source.kind)}</span><strong>${escapeHTML(source.name)}</strong><small>${escapeHTML(source.note)}</small>
      </a>`).join("");
    $("#source-list").innerHTML = data.sources.map(source => `
      <a class="source-item" href="${escapeHTML(source.url)}" target="_blank" rel="noopener noreferrer"><strong>${escapeHTML(source.name)}</strong><small>${escapeHTML(source.kind)} · ${escapeHTML(source.note)}</small></a>`).join("");
    $("#source-count").textContent = `(${data.sources.length} references)`;
  }

  function renderMapQueue() {
    $("#map-queue").innerHTML = data.models.map(model => `
      <div class="queue-item"><span>${escapeHTML(model.name)}</span><span>${escapeHTML(model.mapStatus || "Map research not yet recorded.")}</span></div>`).join("");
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
    window.scrollTo({top:0,behavior:"smooth"});
    if (name === "models") renderModels();
    if (name === "compare") renderComparison();
  }

  document.addEventListener("click", event => {
    const viewButton = event.target.closest("[data-view]");
    if (viewButton) {
      event.preventDefault();
      showView(viewButton.dataset.view);
      return;
    }
    const modelButton = event.target.closest("[data-model]");
    if (modelButton) {
      openModel(modelButton.dataset.model);
      return;
    }
    const tabButton = event.target.closest("[data-profile-tab]");
    if (tabButton) {
      setProfileTab(tabButton.dataset.profileTab);
      return;
    }
  });

  $("#menu-toggle").addEventListener("click", () => {
    const open = $("#main-nav").classList.toggle("open");
    $("#menu-toggle").setAttribute("aria-expanded", String(open));
  });

  const profileDialog = $("#model-dialog");
  const closeProfile = () => {
    if (profileDialog.open) profileDialog.close();
  };
  $("#dialog-close").addEventListener("click", closeProfile);
  $("#dialog-back").addEventListener("click", closeProfile);
  profileDialog.addEventListener("click", event => {
    // When the event target is the dialog itself, the user clicked the backdrop.
    if (event.target === profileDialog) closeProfile();
  });
  profileDialog.addEventListener("close", () => {
    profileDialog.scrollTop = 0;
  });
  $("#model-search").addEventListener("input", renderModels);
  $("#family-filter").addEventListener("change", renderModels);
  $("#status-filter").addEventListener("change", renderModels);
  $("#clear-filters").addEventListener("click", () => {
    $("#model-search").value = "";
    $("#family-filter").value = "all";
    $("#status-filter").value = "all";
    renderModels();
  });

  $("#compare-first").addEventListener("change", event => {
    selectedCompareIds.first = event.target.value;
    if (selectedCompareIds.first === selectedCompareIds.second) {
      const alternative = data.models.find(model => model.id !== selectedCompareIds.first);
      if (alternative) {
        selectedCompareIds.second = alternative.id;
        $("#compare-second").value = alternative.id;
      }
    }
    renderComparison();
  });
  $("#compare-second").addEventListener("change", event => {
    selectedCompareIds.second = event.target.value;
    if (selectedCompareIds.second === selectedCompareIds.first) {
      const alternative = data.models.find(model => model.id !== selectedCompareIds.second);
      if (alternative) {
        selectedCompareIds.first = alternative.id;
        $("#compare-first").value = alternative.id;
      }
    }
    renderComparison();
  });

  populateFamilyFilter();
  renderHome();
  renderModels();
  populateCompareSelects();
  renderSources();
  renderMapQueue();
})();