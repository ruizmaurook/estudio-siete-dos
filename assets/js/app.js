(function () {
  const data = window.STUDIO_DATA;
  if (!data) return;

  const state = {
    pluginCategory: "Todos",
    pluginFormat: "Todos",
    pluginQuery: "",
    articleCategory: "Todos",
    videoLang: "Todos"
  };

  // Helper de seguridad para HTML
  function esc(str) {
    return String(str ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
  }

  let toastTimer = null;
  function showToast(message) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = message;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.hidden = true;
    }, 3400);
  }

  // Mockups SVG minimalistas de UI de plugins
  function renderPluginMock(kind) {
    if (kind === "eq") {
      return `
        <svg viewBox="0 0 360 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Vista ilustrativa del ecualizador">
          <defs>
            <linearGradient id="eqFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#22d3ee" stop-opacity="0.38"/>
              <stop offset="100%" stop-color="#22d3ee" stop-opacity="0.02"/>
            </linearGradient>
          </defs>
          <rect x="8" y="8" width="344" height="204" rx="12" fill="#0d101b" stroke="rgba(255,255,255,0.1)"/>
          <g stroke="rgba(255,255,255,0.06)" stroke-width="1">
            <line x1="28" y1="60" x2="332" y2="60"/>
            <line x1="28" y1="100" x2="332" y2="100"/>
            <line x1="28" y1="140" x2="332" y2="140"/>
            <line x1="90" y1="30" x2="90" y2="160"/>
            <line x1="180" y1="30" x2="180" y2="160"/>
            <line x1="270" y1="30" x2="270" y2="160"/>
          </g>
          <path d="M28 135 C 90 132, 130 112, 180 96 C 230 80, 270 62, 332 58 L332 160 L28 160 Z" fill="url(#eqFill)"/>
          <path d="M28 135 C 90 132, 130 112, 180 96 C 230 80, 270 62, 332 58" fill="none" stroke="#22d3ee" stroke-width="3" stroke-linecap="round"/>
          <circle cx="180" cy="96" r="6" fill="#0d101b" stroke="#22d3ee" stroke-width="2.5"/>
          <g fill="#161a29" stroke="rgba(255,255,255,0.14)">
            <circle cx="88" cy="186" r="14"/>
            <circle cx="180" cy="186" r="14"/>
            <circle cx="272" cy="186" r="14"/>
          </g>
          <line x1="88" y1="186" x2="96" y2="176" stroke="#22d3ee" stroke-width="2.2" stroke-linecap="round"/>
          <line x1="180" y1="186" x2="180" y2="174" stroke="#f59e0b" stroke-width="2.2" stroke-linecap="round"/>
          <line x1="272" y1="186" x2="262" y2="178" stroke="#8b5cf6" stroke-width="2.2" stroke-linecap="round"/>
        </svg>`;
    }
    if (kind === "comp") {
      return `
        <svg viewBox="0 0 360 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Vista ilustrativa del compresor">
          <rect x="8" y="8" width="344" height="204" rx="12" fill="#12101a" stroke="rgba(255,255,255,0.1)"/>
          <rect x="44" y="34" width="272" height="92" rx="10" fill="#1b1518" stroke="rgba(255,82,82,0.35)"/>
          <path d="M90 108 A 90 90 0 0 1 270 108" fill="none" stroke="rgba(255,255,255,0.2)" stroke-width="2"/>
          <path d="M210 56 A 90 90 0 0 1 270 108" fill="none" stroke="#ff5252" stroke-width="3.5" stroke-linecap="round"/>
          <line x1="180" y1="112" x2="225" y2="54" stroke="#fcd34d" stroke-width="2.6" stroke-linecap="round"/>
          <circle cx="180" cy="112" r="5" fill="#fcd34d"/>
          <g fill="#181b28" stroke="rgba(255,255,255,0.14)">
            <circle cx="78" cy="172" r="18"/>
            <circle cx="146" cy="172" r="18"/>
            <circle cx="214" cy="172" r="18"/>
            <circle cx="282" cy="172" r="18"/>
          </g>
          <line x1="78" y1="172" x2="66" y2="162" stroke="#ff5252" stroke-width="2.5" stroke-linecap="round"/>
          <line x1="146" y1="172" x2="154" y2="159" stroke="#f59e0b" stroke-width="2.5" stroke-linecap="round"/>
          <line x1="214" y1="172" x2="214" y2="156" stroke="#22d3ee" stroke-width="2.5" stroke-linecap="round"/>
          <line x1="282" y1="172" x2="294" y2="164" stroke="#8b5cf6" stroke-width="2.5" stroke-linecap="round"/>
        </svg>`;
    }
    return `
      <svg viewBox="0 0 360 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Vista ilustrativa de la reverb">
        <defs>
          <linearGradient id="verbGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#8b5cf6" stop-opacity="0.75"/>
            <stop offset="60%" stop-color="#ec4899" stop-opacity="0.35"/>
            <stop offset="100%" stop-color="#22d3ee" stop-opacity="0.06"/>
          </linearGradient>
        </defs>
        <rect x="8" y="8" width="344" height="204" rx="12" fill="#0d0e1a" stroke="rgba(255,255,255,0.1)"/>
        <path d="M36 150 L54 46 C 95 72, 145 102, 210 124 C 258 140, 294 146, 324 149 L324 150 Z" fill="url(#verbGrad)"/>
        <path d="M36 150 L54 46 C 95 72, 145 102, 210 124 C 258 140, 294 146, 324 149" fill="none" stroke="#a78bfa" stroke-width="2.5"/>
        <path d="M54 150 C 90 105, 160 122, 240 138 C 280 144, 305 147, 324 149" fill="none" stroke="#22d3ee" stroke-width="1.5" opacity="0.65"/>
        <g fill="#161928" stroke="rgba(255,255,255,0.14)">
          <rect x="44" y="168" width="76" height="24" rx="6"/>
          <rect x="142" y="168" width="76" height="24" rx="6"/>
          <rect x="240" y="168" width="76" height="24" rx="6"/>
        </g>
        <rect x="48" y="172" width="52" height="16" rx="4" fill="#8b5cf6"/>
        <rect x="146" y="172" width="36" height="16" rx="4" fill="#22d3ee"/>
        <rect x="244" y="172" width="44" height="16" rx="4" fill="#ff5252"/>
      </svg>`;
  }

  // Datos generales del sitio
  function hydrateSiteMeta() {
    document.getElementById("heroTitle").textContent = data.site.heroTitle;
    document.getElementById("heroTagline").textContent = data.site.tagline;
    document.getElementById("footerNote").textContent = data.site.footerNote;
    document.getElementById("yearNow").textContent = new Date().getFullYear();

    const emailBtn = document.getElementById("contactEmailBtn");
    if (emailBtn) {
      emailBtn.href = `mailto:${data.site.email}`;
      emailBtn.textContent = data.site.email;
    }

    const ghBtn = document.getElementById("contactGithubBtn");
    if (ghBtn) {
      ghBtn.href = data.site.githubUrl || "#";
    }

    document.querySelectorAll("[data-patreon-link]").forEach((link) => {
      if (data.site.patreonUrl) {
        link.href = data.site.patreonUrl;
        if (data.site.patreonUrl !== "https://www.patreon.com/") {
          link.target = "_blank";
          link.rel = "noopener";
        }
      }
    });
  }

  // Filtros y tarjetas de plugins
  function renderPluginCategories() {
    const container = document.getElementById("pluginCategories");
    const cats = ["Todos", ...new Set(data.plugins.map((p) => p.category))];
    container.innerHTML = cats
      .map(
        (cat) => `
      <button type="button" class="chip ${cat === state.pluginCategory ? "active" : ""}" data-pcat="${esc(cat)}">
        ${esc(cat)}
      </button>`
      )
      .join("");

    container.querySelectorAll("[data-pcat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.pluginCategory = btn.dataset.pcat;
        renderPluginCategories();
        renderPlugins();
      });
    });
  }

  function accessBadge(access) {
    if (access === "Gratis") return `<span class="badge badge-free">Gratis</span>`;
    if (access === "Patreon") return `<span class="badge badge-patreon">Patreon</span>`;
    return `<span class="badge badge-soon">Próximamente</span>`;
  }

  function renderPlugins() {
    const grid = document.getElementById("pluginsGrid");
    const empty = document.getElementById("pluginsEmpty");
    const q = state.pluginQuery.trim().toLowerCase();

    const filtered = data.plugins.filter((p) => {
      const okCat = state.pluginCategory === "Todos" || p.category === state.pluginCategory;
      const okFmt = state.pluginFormat === "Todos" || p.formats.includes(state.pluginFormat);
      const okQ =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.shortDesc.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);
      return okCat && okFmt && okQ;
    });

    if (!filtered.length) {
      grid.innerHTML = "";
      empty.hidden = false;
      return;
    }

    empty.hidden = true;
    grid.innerHTML = filtered
      .map(
        (p) => `
      <article class="plugin-card">
        <div class="plugin-visual">
          <div class="plugin-badges-top">
            ${accessBadge(p.access)}
            ${p.isExample ? `<span class="badge badge-example">Ejemplo</span>` : ""}
          </div>
          ${renderPluginMock(p.guiMock)}
        </div>
        <div class="plugin-body">
          <div class="plugin-meta">
            <span>${esc(p.category)}</span>
            <span>${/^\d/.test(p.version) ? "v" : ""}${esc(p.version)}</span>
          </div>
          <h3 class="plugin-title">${esc(p.name)}</h3>
          <p class="plugin-desc">${esc(p.shortDesc)}</p>
          <div class="plugin-tags">
            ${p.formats.map((f) => `<span class="pill">${esc(f)}</span>`).join("")}
            ${p.os.map((o) => `<span class="pill">${esc(o)}</span>`).join("")}
          </div>
          <div class="plugin-actions">
            <button type="button" class="btn btn-coral btn-sm" data-open-plugin="${esc(p.id)}">
              Ver detalles
            </button>
            <button type="button" class="btn btn-ghost btn-sm" data-download-plugin="${esc(p.id)}">
              ${esc(p.downloadLabel || "Descargar")}
            </button>
          </div>
        </div>
      </article>`
      )
      .join("");

    grid.querySelectorAll("[data-open-plugin]").forEach((btn) => {
      btn.addEventListener("click", () => openPluginModal(btn.dataset.openPlugin));
    });
    grid.querySelectorAll("[data-download-plugin]").forEach((btn) => {
      btn.addEventListener("click", () => handlePluginDownload(btn.dataset.downloadPlugin));
    });
  }

  function handlePluginDownload(id) {
    const p = data.plugins.find((item) => item.id === id);
    if (!p) return;
    if (p.downloadUrl) {
      window.open(p.downloadUrl, "_blank", "noopener");
      return;
    }
    if (p.access === "Patreon") {
      showToast("Este plugin tendrá acceso anticipado para miembros de Patreon.");
      return;
    }
    showToast("Próximamente estará disponible el enlace de descarga directa.");
  }

  function openPluginModal(id) {
    const p = data.plugins.find((item) => item.id === id);
    if (!p) return;
    const modal = document.getElementById("pluginModal");
    const body = document.getElementById("pluginModalBody");

    body.innerHTML = `
      <span class="eyebrow">${esc(p.category)} · ${esc(p.access)}</span>
      <h2 id="pluginModalTitle" style="margin-bottom:0.8rem">${esc(p.name)}</h2>
      <div style="margin-bottom:1.2rem;border-radius:12px;overflow:hidden;border:1px solid rgba(255,255,255,0.1)">
        ${renderPluginMock(p.guiMock)}
      </div>
      <p style="color:#b6becf">${esc(p.fullDesc)}</p>
      <div class="modal-specs">
        <div class="spec-box"><span>Formatos</span><strong>${esc(p.formats.join(" · "))}</strong></div>
        <div class="spec-box"><span>Sistemas</span><strong>${esc(p.os.join(" · "))}</strong></div>
        <div class="spec-box"><span>Frecuencia</span><strong>${esc(p.sampleRate)}</strong></div>
      </div>
      <h3 style="font-family:var(--font-display);text-transform:uppercase;margin:1.2rem 0 0.5rem">Características</h3>
      <ul class="modal-list">
        ${p.features.map((f) => `<li>${esc(f)}</li>`).join("")}
      </ul>
      <h3 style="font-family:var(--font-display);text-transform:uppercase;margin:1.2rem 0 0.5rem">Changelog</h3>
      <ul class="modal-list">
        ${p.changelog.map((c) => `<li><strong>${/^\d/.test(c.version) ? "v" : ""}${esc(c.version)}</strong> (${esc(c.date)}) — ${esc(c.note)}</li>`).join("")}
      </ul>
      <div style="margin-top:1.5rem;display:flex;gap:0.75rem;flex-wrap:wrap">
        <button type="button" class="btn btn-coral btn-lg" id="modalDlBtn">${esc(p.downloadLabel || "Descargar")}</button>
        <a href="#patreon" class="btn btn-ghost btn-lg" data-close-modal>Apoyar en Patreon</a>
      </div>
    `;

    body.querySelector("#modalDlBtn").addEventListener("click", () => handlePluginDownload(p.id));
    body.querySelectorAll("[data-close-modal]").forEach((el) => {
      el.addEventListener("click", () => (modal.hidden = true));
    });
    modal.hidden = false;
  }

  // Proyecto destacado (Suno Prompt Generator v4.0)
  function renderSpotlight() {
    const f = data.featuredProject;
    if (!f) return;
    const card = document.getElementById("spotlightCard");
    card.innerHTML = `
      <div>
        <span class="eyebrow">${esc(f.badge)}</span>
        <h2>${esc(f.title)}</h2>
        <p class="spotlight-sub">${esc(f.subtitle)}</p>
        <p class="spotlight-desc">${esc(f.description)}</p>
        <div class="plugin-tags" style="margin-bottom:1.4rem">
          ${f.requirements.map((r) => `<span class="pill">${esc(r)}</span>`).join("")}
        </div>
        <div class="spotlight-actions">
          <button type="button" class="btn btn-coral" id="spotlightPrimaryBtn">${esc(f.primaryLabel)}</button>
          <a href="${esc(f.secondaryLink)}" class="btn btn-ghost"${f.secondaryLink.startsWith("http") ? ' target="_blank" rel="noopener"' : ""}>
            ${esc(f.secondaryLabel)}
          </a>
        </div>
      </div>
      <div class="terminal-box" aria-label="Vista previa de Suno Prompt Generator v4.0">
        <div class="terminal-head">
          <span></span><span></span><span></span>
          <em>suno-prompt-generator · v4.0</em>
        </div>
        <div class="terminal-body">
          <div><span class="t-prompt">$</span> ./scripts/start.sh</div>
          <div><span class="t-key">providers:</span> <span class="t-val">Claude &amp; Gemini (CLI · sin API)</span></div>
          <div><span class="t-key">kb:</span> suno_knowledge.json (v3.0 · v4–v5.5)</div>
          <div><span class="t-key">modes:</span> Vocal · Instrumental · Cover · Extend · Remaster</div>
          <div style="margin-top:0.65rem;color:#67e8f9">→ http://127.0.0.1:8000 (lista)</div>
        </div>
      </div>
    `;

    document.getElementById("spotlightPrimaryBtn").addEventListener("click", () => {
      if (f.primaryLink) {
        window.open(f.primaryLink, "_blank", "noopener");
      } else {
        showToast("Suno Prompt Generator v4.0: descarga directa próximamente.");
      }
    });
  }

  // Radar de datos IA & Audio
  function renderRadarStats() {
    const grid = document.getElementById("radarGrid");
    if (!grid || !Array.isArray(data.radarStats) || !data.radarStats.length) return;
    grid.innerHTML = data.radarStats
      .map(
        (s) => `
      <div class="radar-card">
        <span class="radar-value">${esc(s.value)}</span>
        <span class="radar-label">${esc(s.label)}</span>
        <span class="radar-detail">${esc(s.detail)}</span>
        <span class="radar-source">${esc(s.source)}</span>
      </div>`
      )
      .join("");
  }

  // Artículos
  function renderArticleCategories() {
    const container = document.getElementById("articleCategories");
    const cats = ["Todos", ...new Set(data.articles.map((a) => a.category))];
    container.innerHTML = cats
      .map(
        (cat) => `
      <button type="button" class="chip ${cat === state.articleCategory ? "active" : ""}" data-acat="${esc(cat)}">
        ${esc(cat)}
      </button>`
      )
      .join("");

    container.querySelectorAll("[data-acat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.articleCategory = btn.dataset.acat;
        renderArticleCategories();
        renderArticles();
      });
    });
  }

  function renderArticles() {
    const grid = document.getElementById("articlesGrid");
    const list = data.articles.filter(
      (a) => state.articleCategory === "Todos" || a.category === state.articleCategory
    );

    grid.innerHTML = list
      .map(
        (a) => `
      <article class="article-card" data-open-article="${esc(a.id)}" tabindex="0" role="button">
        <div class="article-meta">
          <span class="article-cat">${esc(a.category)}</span>
          <span>${esc(a.date)} · ${esc(a.readTime)}</span>
        </div>
        <h3>${esc(a.title)}</h3>
        <p>${esc(a.excerpt)}</p>
        <div class="article-foot">
          <div class="plugin-tags" style="margin:0">
            ${a.tags.map((t) => `<span class="pill">#${esc(t)}</span>`).join("")}
          </div>
          <span class="article-read">Leer nota →</span>
        </div>
      </article>`
      )
      .join("");

    grid.querySelectorAll("[data-open-article]").forEach((card) => {
      card.addEventListener("click", () => openArticleModal(card.dataset.openArticle));
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openArticleModal(card.dataset.openArticle);
        }
      });
    });
  }

  function openArticleModal(id) {
    const a = data.articles.find((item) => item.id === id);
    if (!a) return;
    const modal = document.getElementById("articleModal");
    const body = document.getElementById("articleModalBody");

    body.innerHTML = `
      <span class="eyebrow">${esc(a.category)} · ${esc(a.date)}</span>
      <h2 id="articleModalTitle" style="margin-bottom:1.1rem;font-size:clamp(1.6rem,3vw,2.1rem)">${esc(a.title)}</h2>
      ${a.body.map((p) => `<p style="color:#cbd5e1;margin:0 0 1rem">${esc(p)}</p>`).join("")}
      <div class="plugin-tags" style="margin-top:1.25rem">
        ${a.tags.map((t) => `<span class="pill">#${esc(t)}</span>`).join("")}
      </div>
    `;
    modal.hidden = false;
  }

  // Videos recomendados
  function renderVideoFilters() {
    const container = document.getElementById("videoLangFilters");
    if (!container) return;
    const options = [
      { key: "Todos", label: "Todos" },
      { key: "ES", label: "Español" },
      { key: "EN", label: "Inglés" }
    ];
    container.innerHTML = options
      .map(
        (opt) => `
      <button type="button" class="chip ${opt.key === state.videoLang ? "active" : ""}" data-vlang="${esc(opt.key)}">
        ${esc(opt.label)}
      </button>`
      )
      .join("");

    container.querySelectorAll("[data-vlang]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.videoLang = btn.dataset.vlang;
        renderVideoFilters();
        renderVideos();
      });
    });
  }

  function renderVideos() {
    const grid = document.getElementById("videosGrid");
    if (!grid || !Array.isArray(data.videos)) return;

    const list = data.videos.filter(
      (v) => state.videoLang === "Todos" || (v.lang || "EN") === state.videoLang
    );

    grid.innerHTML = list
      .map(
        (v) => `
      <article class="video-card">
        <button type="button" class="video-thumb" data-open-video="${esc(v.id)}" aria-label="Reproducir ${esc(v.title)}">
          <img src="https://i.ytimg.com/vi/${esc(v.id)}/hqdefault.jpg" alt="${esc(v.title)}" loading="lazy" />
          <span class="video-play" aria-hidden="true"></span>
        </button>
        <div class="video-body">
          <div class="video-meta">
            <span class="video-tag">${esc(v.tag)} · ${esc(v.lang || "EN")}</span>
            <span>${esc(v.channel)}</span>
          </div>
          <h3>${esc(v.title)}</h3>
          <p>${esc(v.summary)}</p>
          <div class="video-actions">
            <button type="button" class="btn btn-coral btn-sm" data-open-video="${esc(v.id)}">
              Ver acá
            </button>
            <a href="https://www.youtube.com/watch?v=${esc(v.id)}" target="_blank" rel="noopener" class="btn btn-ghost btn-sm">
              Abrir en YouTube ↗
            </a>
          </div>
        </div>
      </article>`
      )
      .join("");

    grid.querySelectorAll("[data-open-video]").forEach((btn) => {
      btn.addEventListener("click", () => openVideoModal(btn.dataset.openVideo));
    });
  }

  function openVideoModal(id) {
    const v = (data.videos || []).find((item) => item.id === id);
    if (!v) return;
    const modal = document.getElementById("videoModal");
    const body = document.getElementById("videoModalBody");
    body.innerHTML = `
      <span class="eyebrow">${esc(v.tag)} · ${esc(v.channel)}</span>
      <h2 id="videoModalTitle" style="font-size:clamp(1.25rem,2.4vw,1.65rem);margin-bottom:0.4rem">${esc(v.title)}</h2>
      <div class="video-embed">
        <iframe
          src="https://www.youtube-nocookie.com/embed/${esc(v.id)}?autoplay=1&rel=0"
          title="${esc(v.title)}"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowfullscreen
        ></iframe>
      </div>
      <div style="margin-top:0.9rem;display:flex;justify-content:flex-end">
        <a href="https://www.youtube.com/watch?v=${esc(v.id)}" target="_blank" rel="noopener" class="btn btn-ghost btn-sm">
          Ver en YouTube ↗
        </a>
      </div>
    `;
    modal.hidden = false;
  }

  // Patreon
  function renderPatreon() {
    document.getElementById("patreonHeading").textContent = data.patreon.heading;
    document.getElementById("patreonDesc").textContent = data.patreon.description;
    const grid = document.getElementById("tiersGrid");

    grid.innerHTML = data.patreon.tiers
      .map(
        (t) => `
      <div class="tier-card ${t.highlight ? "tier-card--featured" : ""}">
        <h3 class="tier-name">${esc(t.name)}</h3>
        <div class="tier-price">${esc(t.price)}</div>
        <ul class="tier-perks">
          ${t.perks.map((perk) => `<li>${esc(perk)}</li>`).join("")}
        </ul>
        <a
          href="${esc(data.site.patreonUrl)}"
          class="btn ${t.highlight ? "btn-coral" : "btn-ghost"}"
          ${data.site.patreonUrl !== "https://www.patreon.com/" ? 'target="_blank" rel="noopener"' : ""}
        >
          ${esc(t.cta)}
        </a>
      </div>`
      )
      .join("");
  }

  // Eventos de UI (filtros, modales, menú móvil)
  function bindEvents() {
    document.getElementById("formatFilter").addEventListener("change", (e) => {
      state.pluginFormat = e.target.value;
      renderPlugins();
    });

    document.getElementById("pluginSearch").addEventListener("input", (e) => {
      state.pluginQuery = e.target.value;
      renderPlugins();
    });

    const toggle = document.getElementById("menuToggle");
    const mobileNav = document.getElementById("mobileNav");
    toggle.addEventListener("click", () => {
      const open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      mobileNav.hidden = open;
    });

    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        toggle.setAttribute("aria-expanded", "false");
        mobileNav.hidden = true;
      });
    });

    function closeAllModals() {
      document.querySelectorAll(".modal-backdrop").forEach((m) => (m.hidden = true));
      const vBody = document.getElementById("videoModalBody");
      if (vBody) vBody.innerHTML = "";
    }

    document.querySelectorAll(".modal-backdrop").forEach((modal) => {
      modal.addEventListener("click", (e) => {
        if (e.target === modal || e.target.matches("[data-close-modal]")) {
          closeAllModals();
        }
      });
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeAllModals();
      }
    });
  }

  // Canvas animado: onda espectral 3D neón en el Hero
  function initHeroCanvas() {
    const canvas = document.getElementById("heroCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0;
    let h = 0;
    let t = 0;

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function drawFrame() {
      ctx.clearRect(0, 0, w, h);

      // Fondo profundo tipo estudio
      const bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, "#08090f");
      bg.addColorStop(0.55, "#0d0f1d");
      bg.addColorStop(1, "#090a12");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      // Barras verticales suaves de espectro
      const bars = Math.max(42, Math.floor(w / 22));
      const barW = w / bars;
      for (let i = 0; i < bars; i++) {
        const u = i / (bars - 1);
        const env = Math.pow(Math.sin(u * Math.PI), 1.45);
        const wave =
          0.5 +
          0.3 * Math.sin(u * 12 + t * 0.9) +
          0.2 * Math.sin(u * 27 - t * 1.35);
        const barH = env * wave * h * 0.48;
        const x = i * barW;
        const grad = ctx.createLinearGradient(0, h - barH, 0, h);
        if (u < 0.35) {
          grad.addColorStop(0, "rgba(139,92,246,0.42)");
          grad.addColorStop(1, "rgba(139,92,246,0.0)");
        } else if (u < 0.68) {
          grad.addColorStop(0, "rgba(255,140,66,0.46)");
          grad.addColorStop(1, "rgba(255,82,82,0.0)");
        } else {
          grad.addColorStop(0, "rgba(34,211,238,0.42)");
          grad.addColorStop(1, "rgba(34,211,238,0.0)");
        }
        ctx.fillStyle = grad;
        ctx.fillRect(x + barW * 0.28, h * 0.94 - barH, Math.max(2, barW * 0.32), barH);
      }

      // Capas tipo montaña de ondas contour (estilo banner original)
      const layers = 9;
      for (let l = 0; l < layers; l++) {
        const depth = l / (layers - 1);
        const baseY = h * (0.58 + depth * 0.34);
        const amp = h * (0.28 - depth * 0.14);

        const strokeGrad = ctx.createLinearGradient(0, 0, w, 0);
        strokeGrad.addColorStop(0.05, `rgba(139, 92, 246, ${0.18 + (1 - depth) * 0.65})`);
        strokeGrad.addColorStop(0.38, `rgba(255, 82, 82, ${0.22 + (1 - depth) * 0.68})`);
        strokeGrad.addColorStop(0.55, `rgba(245, 158, 11, ${0.22 + (1 - depth) * 0.68})`);
        strokeGrad.addColorStop(0.92, `rgba(34, 211, 238, ${0.18 + (1 - depth) * 0.65})`);

        const fillGrad = ctx.createLinearGradient(0, baseY - amp, 0, h);
        fillGrad.addColorStop(0, `rgba(18, 14, 34, ${0.32 + depth * 0.25})`);
        fillGrad.addColorStop(1, "rgba(8, 9, 15, 0.92)");

        ctx.beginPath();
        ctx.moveTo(0, h);
        const steps = 110;
        for (let s = 0; s <= steps; s++) {
          const u = s / steps;
          const x = u * w;
          const bell = Math.pow(Math.sin(u * Math.PI), 1.7);
          const ridge =
            0.55 +
            0.3 * Math.sin(u * 9.5 + t * 0.55 + l * 0.72) +
            0.15 * Math.cos(u * 19 - t * 0.8 + l * 1.2);
          const peak = Math.exp(-Math.pow((u - 0.5) / 0.16, 2)) * 0.35;
          const y = baseY - (bell * ridge + peak * (1 - depth * 0.5)) * amp;
          ctx.lineTo(x, y);
        }
        ctx.lineTo(w, h);
        ctx.closePath();
        ctx.fillStyle = fillGrad;
        ctx.fill();

        ctx.lineWidth = l === 0 ? 2.2 : 1.35;
        ctx.strokeStyle = strokeGrad;
        ctx.stroke();
      }

      if (!reduced) {
        t += 0.014;
        requestAnimationFrame(drawFrame);
      }
    }

    resize();
    drawFrame();
    window.addEventListener("resize", () => {
      resize();
      if (reduced) drawFrame();
    });
  }

  initHeroCanvas();
  hydrateSiteMeta();
  renderPluginCategories();
  renderPlugins();
  renderSpotlight();
  renderRadarStats();
  renderArticleCategories();
  renderArticles();
  renderVideoFilters();
  renderVideos();
  renderPatreon();
  bindEvents();
})();
