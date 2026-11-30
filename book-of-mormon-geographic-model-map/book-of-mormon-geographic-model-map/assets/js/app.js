(() => {
  "use strict";
  const data = window.SITE_DATA;
  if (!data || !Array.isArray(data.models) || !Array.isArray(data.sources)) {
    document.body.insertAdjacentHTML("afterbegin", '<div style="padding:1rem;background:#fff0d8;color:#542">The project data file did not load. Check that data/site-data.js is present.</div>');
    return;
  }

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const escapeHtml = (value) => String(value ?? "").replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
  const sourceById = id => data.sources.find(source => source.id === id);
  let selectedForCompare = [];
  let lastFocusedElement = null;

  function statusLabel(status) {
    return status === "cataloged" ? "Cataloged proposal" : "Research lead";
  }

  function cardMarkup(model) {
    return `<article class="model-card">
      <div class="card-topline"><span class="tag ${model.status === "lead" ? "lead" : ""}">${escapeHtml(statusLabel(model.status))}</span><span class="card-category">${escapeHtml(model.category)}</span></div>
      <h3>${escapeHtml(model.name)}</h3>
      <p>${escapeHtml(model.summary)}</p>
      <div class="card-region">Proposed setting / search area: ${escapeHtml(model.region)}</div>
      <button class="card-open" data-open-model="${escapeHtml(model.id)}">View entry & research questions →</button>
    </article>`;
  }

  function renderHomeCards() {
    const target = $("#home-models");
    target.innerHTML = data.models.filter(m => m.status === "cataloged").slice(0, 3).map(cardMarkup).join("");
  }

  function renderModelLibrary() {
    const query = $("#model-search").value.trim().toLowerCase();
    const status = $("#status-filter").value;
    const filtered = data.models.filter(model => {
      const matchesStatus = status === "all" || model.status === status;
      const searchable = [model.name, model.category, model.region, model.summary, model.overview, model.evidence].join(" ").toLowerCase();
      return matchesStatus && searchable.includes(query);
    }).sort((a,b) => a.name.localeCompare(b.name));
    $("#model-grid").innerHTML = filtered.map(cardMarkup).join("");
    $("#results-count").textContent = `${filtered.length} ${filtered.length === 1 ? "entry" : "entries"}`;
    $("#empty-state").hidden = filtered.length !== 0;
  }

  function renderCompareOptions() {
    $("#compare-options").innerHTML = data.models.map(model => `
      <label class="compare-option"><input type="checkbox" value="${escapeHtml(model.id)}" ${selectedForCompare.includes(model.id) ? "checked" : ""}>
        <span><strong>${escapeHtml(model.name)}</strong><small>${escapeHtml(statusLabel(model.status))}</small></span>
      </label>`).join("");
    updateCompareControls();
  }

  function updateCompareControls() {
    $("#selection-count").textContent = `${selectedForCompare.length} / 3 selected`;
    $("#run-compare").disabled = selectedForCompare.length < 2;
    $$("#compare-options input").forEach(input => { input.disabled = selectedForCompare.length >= 3 && !input.checked; });
  }

  function buildComparison() {
    const chosen = selectedForCompare.map(id => data.models.find(model => model.id === id)).filter(Boolean);
    if (chosen.length < 2) return;
    const rows = [
      ["Documentation status", model => statusLabel(model.status)],
      ["Category", model => model.category],
      ["Proposed setting / region", model => model.geography],
      ["Narrow neck identification", model => model.narrowNeck],
      ["Cumorah identification", model => model.cumorah],
      ["Proposed landing location", model => model.landing],
      ["Evidence / arguments to investigate", model => model.evidence]
    ];
    const head = `<thead><tr><th>Comparison field</th>${chosen.map(m => `<th>${escapeHtml(m.name)}</th>`).join("")}</tr></thead>`;
    const body = `<tbody>${rows.map(([label, value]) => `<tr><th scope="row">${escapeHtml(label)}</th>${chosen.map(model => `<td>${escapeHtml(value(model) || "Not documented in the starter record.")}</td>`).join("")}</tr>`).join("")}</tbody>`;
    $("#comparison-result").innerHTML = `<div class="table-wrap"><table class="comparison-table">${head}${body}</table></div>`;
  }

  function renderSourceList() {
    $("#source-list").innerHTML = data.sources.map(source => `<a class="source-item" href="${escapeHtml(source.url)}" target="_blank" rel="noopener noreferrer"><strong>${escapeHtml(source.name)} ↗</strong><span>${escapeHtml(source.type)} · ${escapeHtml(source.description)}</span></a>`).join("");
  }

  function renderMapQueue() {
    $("#map-queue").innerHTML = data.models.map(model => `<tr><td>${escapeHtml(model.name)}</td><td>${escapeHtml(model.mapStatus)}</td><td>${escapeHtml(model.nextMapStep)}</td></tr>`).join("");
  }

  function openModel(id, trigger) {
    const model = data.models.find(item => item.id === id);
    if (!model) return;
    lastFocusedElement = trigger || document.activeElement;
    const sources = model.sourceIds.map(sourceById).filter(Boolean);
    const questions = model.questions.map(question => `<li>${escapeHtml(question)}</li>`).join("");
    const sourceLinks = sources.length ? sources.map(source => `<a href="${escapeHtml(source.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(source.name)} ↗</a>`).join("") : "<span>No discovery sources entered yet.</span>";
    $("#detail-content").innerHTML = `
      <span class="tag ${model.status === "lead" ? "lead" : ""}">${escapeHtml(statusLabel(model.status))}</span>
      <h2 id="detail-title">${escapeHtml(model.name)}</h2>
      <div class="detail-region">${escapeHtml(model.category)} · ${escapeHtml(model.region)}</div>
      <p class="detail-intro">${escapeHtml(model.overview)}</p>
      <div class="detail-fields">
        <div class="detail-field"><h3>Geographic scope</h3><p>${escapeHtml(model.geography)}</p></div>
        <div class="detail-field"><h3>Narrow neck</h3><p>${escapeHtml(model.narrowNeck)}</p></div>
        <div class="detail-field"><h3>Cumorah</h3><p>${escapeHtml(model.cumorah)}</p></div>
        <div class="detail-field"><h3>Lehi's landing</h3><p>${escapeHtml(model.landing)}</p></div>
        <div class="detail-field" style="grid-column:1/-1"><h3>Evidence to investigate</h3><p>${escapeHtml(model.evidence)}</p></div>
      </div>
      <h3 class="detail-section-title">Open research questions</h3><ul>${questions}</ul>
      <h3 class="detail-section-title">Discovery sources</h3><div class="detail-sources">${sourceLinks}</div>
      <p class="fine-print">Catalog note: these links are research starting points. They do not necessarily substantiate every statement in this entry. The specific proponent publication and page reference still need to be recorded.</p>`;
    $("#detail-overlay").hidden = false;
    document.body.style.overflow = "hidden";
    $("#detail-close").focus();
  }

  function closeModel() {
    $("#detail-overlay").hidden = true;
    document.body.style.overflow = "";
    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") lastFocusedElement.focus();
  }

  function showView(name) {
    const valid = ["home", "models", "compare", "maps", "research"];
    if (!valid.includes(name)) name = "home";
    $$(".page-view").forEach(view => {
      const active = view.id === `view-${name}`;
      view.classList.toggle("active", active);
      view.hidden = !active;
    });
    $$("[data-nav]").forEach(button => button.classList.toggle("active", button.dataset.nav === name && button.classList.contains("nav-link")));
    $("#primary-nav").classList.remove("open");
    $("#menu-toggle").setAttribute("aria-expanded", "false");
    closeModel();
    window.scrollTo({top: 0, behavior: "smooth"});
    if (name === "models") renderModelLibrary();
  }

  document.addEventListener("click", event => {
    const nav = event.target.closest("[data-nav]");
    if (nav) { showView(nav.dataset.nav); return; }
    const openButton = event.target.closest("[data-open-model]");
    if (openButton) { openModel(openButton.dataset.openModel, openButton); return; }
    if (event.target.closest("[data-close-detail]")) closeModel();
  });

  $("#model-search").addEventListener("input", renderModelLibrary);
  $("#status-filter").addEventListener("change", renderModelLibrary);
  $("#compare-options").addEventListener("change", event => {
    const input = event.target.closest("input[type=checkbox]");
    if (!input) return;
    if (input.checked && selectedForCompare.length < 3) selectedForCompare.push(input.value);
    else selectedForCompare = selectedForCompare.filter(id => id !== input.value);
    renderCompareOptions();
  });
  $("#run-compare").addEventListener("click", buildComparison);
  $("#clear-compare").addEventListener("click", () => {
    selectedForCompare = [];
    renderCompareOptions();
    $("#comparison-result").innerHTML = '<div class="empty-compare"><span class="empty-compare-icon">⇄</span><strong>Your comparison will appear here.</strong><span>Choose at least two proposals above to get started.</span></div>';
  });
  $("#detail-close").addEventListener("click", closeModel);
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && !$("#detail-overlay").hidden) closeModel();
  });
  $("#menu-toggle").addEventListener("click", () => {
    const menu = $("#primary-nav");
    const open = menu.classList.toggle("open");
    $("#menu-toggle").setAttribute("aria-expanded", String(open));
  });

  $("#current-year").textContent = new Date().getFullYear();
  renderHomeCards();
  renderModelLibrary();
  renderCompareOptions();
  renderSourceList();
  renderMapQueue();
})();
