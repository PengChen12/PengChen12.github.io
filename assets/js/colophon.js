// ============================================================================
// Colophon Editorial UI Controller — Pure English + Architecture Figure Plates
// ============================================================================

(function () {
  "use strict";

  const DATA = window.SITE_DATA;
  if (!DATA) return;

  const VALID_VIEWS = ["about", "publications", "service", "cv"];

  const state = {
    view: "about",
    style: localStorage.getItem("colophon_style") || DATA.meta.defaultStyle || "margin",
    theme: getInitialTheme(),
    showFigures:
      localStorage.getItem("colophon_figures") !== null
        ? localStorage.getItem("colophon_figures") === "true"
        : DATA.meta.defaultShowFigures !== false,
    newsExpanded: false,
    pubCategory: "all",
    pubSearch: "",
    openBibtexIds: new Set(),
    lightboxPubId: null
  };

  function getInitialTheme() {
    const saved = localStorage.getItem("colophon_theme");
    if (saved === "light" || saved === "dark") return saved;
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  }

  // --------------------------------------------------------------------------
  // SVG Icons (Crisp Editorial Stroke Icons)
  // --------------------------------------------------------------------------
  const ICONS = {
    mail: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="4.5" width="19" height="15" rx="2"/><path d="m3 6 9 6.5L21 6"/></svg>`,
    scholar: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 2 8.5 12 14l10-5.5L12 3Z"/><path d="M6 11v5.2c0 1.8 2.7 3.3 6 3.3s6-1.5 6-3.3V11"/><path d="M22 8.5v6"/></svg>`,
    github: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>`,
    cv: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M8 13h8"/><path d="M8 17h5"/></svg>`,
    search: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>`,
    contrast: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 1 0 18Z" fill="currentColor"/></svg>`,
    print: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" width="15" height="15"><path d="M6 9V2h12v7"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>`
  };

  // --------------------------------------------------------------------------
  // Helpers
  // --------------------------------------------------------------------------
  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatAuthors(authors) {
    return authors
      .map((a) => {
        const marks = `${a.equal ? "*" : ""}${a.corr ? "✉" : ""}`;
        const sup = marks ? `<sup>${marks}</sup>` : "";
        const nameSpan = a.me
          ? `<span class="author-me">${escapeHtml(a.name)}</span>`
          : escapeHtml(a.name);
        return `${nameSpan}${sup}`;
      })
      .join(", ");
  }

  function showToast(msg) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("is-visible");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => {
      toast.classList.remove("is-visible");
    }, 2000);
  }

  function copyText(text, successMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => showToast(successMsg));
    } else {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      showToast(successMsg);
    }
  }

  function applyThemeAndStyle() {
    document.documentElement.setAttribute("data-theme", state.theme);
    document.body.setAttribute("data-style", state.style);
    document.body.classList.toggle("hide-figures", !state.showFigures);

    const favicon = document.getElementById("site-favicon");
    if (favicon) {
      favicon.href =
        state.theme === "dark" ? "./assets/img/favicon-dark.png" : "./assets/img/favicon.png";
    }

    const styleBtn = document.getElementById("style-toggle");
    if (styleBtn) {
      styleBtn.textContent = state.style === "margin" ? "Margin" : "Catalog";
      styleBtn.title =
        state.style === "margin"
          ? "Layout: Margin (click to switch to Catalog index cards)"
          : "Layout: Catalog (click to switch to Margin layout)";
    }
  }

  // --------------------------------------------------------------------------
  // Publication Filtering & Rendering
  // --------------------------------------------------------------------------
  function matchesCategory(pub, categoryId) {
    if (categoryId === "all") return true;
    if (categoryId === "selected") return Boolean(pub.selected);
    if (categoryId === "first") return Boolean(pub.firstAuthor);
    return Array.isArray(pub.tags) && pub.tags.includes(categoryId);
  }

  function matchesSearch(pub, query) {
    if (!query) return true;
    const q = query.toLowerCase().trim();
    const authorStr = pub.authors.map((a) => a.name).join(" ").toLowerCase();
    const tagStr = (pub.tags || []).join(" ").toLowerCase();
    return (
      pub.title.toLowerCase().includes(q) ||
      authorStr.includes(q) ||
      pub.venueShort.toLowerCase().includes(q) ||
      pub.venue.toLowerCase().includes(q) ||
      tagStr.includes(q)
    );
  }

  function renderPublicationItem(pub, indexNum) {
    const isBibOpen = state.openBibtexIds.has(pub.id);
    const hasFigure = Boolean(pub.image);
    const titleInner = pub.pdf
      ? `<a href="${escapeHtml(pub.pdf)}" target="_blank" rel="noopener">${escapeHtml(pub.title)}</a>`
      : escapeHtml(pub.title);

    const cardNo =
      state.style === "catalog"
        ? `<span class="catalog-card-no">NO. ${String(indexNum).padStart(2, "0")} · ${escapeHtml(pub.venueShort)}</span>`
        : `<span class="pub-venue-badge">${escapeHtml(pub.venueShort)}</span>`;

    const roleStamp = pub.firstAuthor
      ? `<span class="pub-role-stamp">${
          pub.authors.some((a) => a.me && a.equal) ? "Co-First" : "First Author"
        }</span>`
      : "";

    const actions = [];
    if (pub.pdf) {
      actions.push(
        `<a class="pub-action-link" href="${escapeHtml(pub.pdf)}" target="_blank" rel="noopener">PDF</a>`
      );
    }
    if (pub.code) {
      actions.push(
        `<a class="pub-action-link" href="${escapeHtml(pub.code)}" target="_blank" rel="noopener">Code</a>`
      );
    }
    if (pub.blog) {
      actions.push(
        `<a class="pub-action-link" href="${escapeHtml(pub.blog)}" target="_blank" rel="noopener">Blog</a>`
      );
    }
    if (hasFigure) {
      actions.push(
        `<button type="button" class="pub-action-link" data-lightbox-open="${escapeHtml(pub.id)}">Figure</button>`
      );
    }
    if (pub.bibtex) {
      actions.push(
        `<button type="button" class="pub-action-link ${isBibOpen ? "is-open" : ""}" data-bibtex-toggle="${escapeHtml(pub.id)}">BibTeX</button>`
      );
    }

    const figurePlate = hasFigure
      ? `<div class="pub-figure-plate" data-lightbox-open="${escapeHtml(pub.id)}" role="button" tabindex="0" aria-label="View architecture diagram for ${escapeHtml(pub.title)}">
           <img src="${escapeHtml(pub.image)}" alt="Architecture diagram of ${escapeHtml(pub.title)}" loading="lazy" />
           <span class="plate-zoom-hint">Zoom ⤢</span>
         </div>`
      : "";

    const bibDrawer =
      pub.bibtex && isBibOpen
        ? `<div class="pub-bibtex-drawer">
             <button type="button" class="bibtex-copy-btn" data-bibtex-copy="${escapeHtml(pub.id)}">Copy</button>
             <pre>${escapeHtml(pub.bibtex)}</pre>
           </div>`
        : "";

    return `
      <article class="pub-item" data-pub-id="${escapeHtml(pub.id)}">
        <div class="pub-margin">
          ${cardNo}
          ${roleStamp}
        </div>
        <div class="pub-content-wrap ${hasFigure ? "" : "no-figure"}">
          <div class="pub-text-col">
            <h3 class="pub-title">${titleInner}</h3>
            <p class="pub-authors">${formatAuthors(pub.authors)}</p>
            <p class="pub-venue-full">${escapeHtml(pub.venue)}</p>
            <div class="pub-actions">${actions.join("")}</div>
          </div>
          ${figurePlate}
          ${bibDrawer}
        </div>
      </article>
    `;
  }

  // --------------------------------------------------------------------------
  // Views: About, Publications, Service, CV
  // --------------------------------------------------------------------------
  function renderAboutView() {
    const p = DATA.profile;
    const visibleNews = state.newsExpanded
      ? DATA.news
      : DATA.news.slice(0, DATA.newsInitialCount || 6);
    const selectedPubs = DATA.publications.filter((item) => item.selected);

    const subtitleHtml =
      p.showSubtitle === false
        ? ""
        : `<p class="hero-role">${escapeHtml(p.position)}, <a href="${escapeHtml(p.affiliationUrl)}" target="_blank" rel="noopener">${escapeHtml(p.affiliation)}</a></p>`;

    const eduSidebarBlock =
      Array.isArray(p.sidebarEducation) && p.sidebarEducation.length > 0
        ? `<div>
             <p class="micro-label">Education</p>
             <div class="sidebar-list">${p.sidebarEducation
               .map((item) => `<span>${escapeHtml(item)}</span>`)
               .join("")}</div>
           </div>`
        : "";

    const internSidebarBlock =
      Array.isArray(p.sidebarInternships) && p.sidebarInternships.length > 0
        ? `<div>
             <p class="micro-label">Experience</p>
             <div class="sidebar-list">${p.sidebarInternships
               .map((item) => `<span>${escapeHtml(item)}</span>`)
               .join("")}</div>
           </div>`
        : "";

    const interestsBlock =
      Array.isArray(p.interests) && p.interests.length > 0
        ? `<div>
             <p class="micro-label">${state.style === "catalog" ? "Subjects" : "Interests"}</p>
             <div class="interests-inline">${p.interests
               .map((item) => `<span>${escapeHtml(item)}</span>`)
               .join(`<span class="dot">·</span>`)}</div>
           </div>`
        : "";

    const heroHeader =
      state.style === "catalog"
        ? `
        <div class="catalog-author-card">
          <div class="catalog-card-header">
            <span>AUTHOR CARD · ${escapeHtml(p.initials)} · ECNU</span>
            <span class="catalog-hole"></span>
          </div>
          <div class="profile-row">
            <div class="profile-main">
              <h1 class="hero-name ${p.showSubtitle === false ? "" : "has-subtitle"}">${escapeHtml(p.name)}</h1>
              ${subtitleHtml}
              <div class="bio-prose prose">
                ${p.bioHtml.map((para) => (para.trim().startsWith("<ul") ? para : `<p>${para}</p>`)).join("")}
              </div>
              ${p.calloutHtml ? `<blockquote class="editorial-callout">${p.calloutHtml}</blockquote>` : ""}
            </div>
            <aside class="profile-aside">
              <div class="avatar-frame">
                <img src="${escapeHtml(p.avatar)}" alt="${escapeHtml(p.name)}" />
              </div>
              <div class="profile-meta-grid">
                <div>
                  <p class="micro-label">Contact</p>
                  <div class="contact-icons">
                    <a class="contact-icon-link" href="${escapeHtml(p.links.email)}" title="Email: ${escapeHtml(p.email)}" data-copy-email="${escapeHtml(p.email)}">${ICONS.mail}</a>
                    <a class="contact-icon-link" href="${escapeHtml(p.links.scholar)}" target="_blank" rel="noopener" title="Google Scholar">${ICONS.scholar}</a>
                    <a class="contact-icon-link" href="${escapeHtml(p.links.github)}" target="_blank" rel="noopener" title="GitHub">${ICONS.github}</a>
                    <a class="contact-icon-link" href="#cv" title="Curriculum Vitae">${ICONS.cv}</a>
                  </div>
                </div>
                ${eduSidebarBlock}
                ${internSidebarBlock}
                ${interestsBlock}
              </div>
            </aside>
          </div>
        </div>`
        : `
        <div class="profile-row">
          <div class="profile-main">
            <h1 class="hero-name ${p.showSubtitle === false ? "" : "has-subtitle"}">${escapeHtml(p.name)}</h1>
            ${subtitleHtml}

            <div class="bio-prose prose">
              ${p.bioHtml.map((para) => (para.trim().startsWith("<ul") ? para : `<p>${para}</p>`)).join("")}
            </div>
            ${p.calloutHtml ? `<blockquote class="editorial-callout">${p.calloutHtml}</blockquote>` : ""}
          </div>

          <aside class="profile-aside">
            <div class="avatar-frame">
              <img src="${escapeHtml(p.avatar)}" alt="${escapeHtml(p.name)}" />
            </div>
            <div class="profile-meta-grid">
              <div>
                <p class="micro-label">Contact</p>
                <div class="contact-icons">
                  <a class="contact-icon-link" href="${escapeHtml(p.links.email)}" title="Email: ${escapeHtml(p.email)}" data-copy-email="${escapeHtml(p.email)}">${ICONS.mail}</a>
                  <a class="contact-icon-link" href="${escapeHtml(p.links.scholar)}" target="_blank" rel="noopener" title="Google Scholar">${ICONS.scholar}</a>
                  <a class="contact-icon-link" href="${escapeHtml(p.links.github)}" target="_blank" rel="noopener" title="GitHub">${ICONS.github}</a>
                  <a class="contact-icon-link" href="#cv" title="Curriculum Vitae">${ICONS.cv}</a>
                </div>
              </div>
              ${eduSidebarBlock}
              ${internSidebarBlock}
              ${interestsBlock}
            </div>
          </aside>
        </div>
      `;

    const newsToggleHtml =
      DATA.news.length > (DATA.newsInitialCount || 6)
        ? `<div class="section-footer-action">
             <button type="button" class="text-action-btn" id="toggle-news-btn">
               ${
                 state.newsExpanded
                   ? "Show fewer ↑"
                   : `Show all (${DATA.news.length}) ↓`
               }
             </button>
           </div>`
        : "";

    return `
      <section class="view-panel">
        ${heroHeader}

        <div class="section-block">
          <div class="section-header">
            <h2 class="section-title">News</h2>
            <span class="section-meta">${DATA.news.length} updates</span>
          </div>
          <div class="news-list">
            ${visibleNews
              .map(
                (n) => `
              <div class="news-row">
                <div class="news-date">${escapeHtml(n.date)}</div>
                <div class="news-body prose">
                  ${n.isNew ? `<span class="news-badge-new">NEW</span>` : ""}${n.html}
                </div>
              </div>`
              )
              .join("")}
          </div>
          ${newsToggleHtml}
        </div>

        <div class="section-block">
          <div class="section-header">
            <h2 class="section-title">Selected Publications</h2>
            <span class="section-meta">* Equal contribution · ✉ Corresponding</span>
          </div>
          <div class="pub-list">
            ${selectedPubs.map((pub, idx) => renderPublicationItem(pub, idx + 1)).join("")}
          </div>
          <div class="section-footer-action" style="margin-top: 20px;">
            <a href="#publications" class="text-action-btn">
              All publications (${DATA.publications.length}) →
            </a>
          </div>
        </div>
      </section>
    `;
  }

  function renderPublicationsView() {
    const filtered = DATA.publications.filter(
      (pub) => matchesCategory(pub, state.pubCategory) && matchesSearch(pub, state.pubSearch)
    );

    const pillsHtml = DATA.publicationCategories
      .map((cat) => {
        const count = DATA.publications.filter(
          (p) => matchesCategory(p, cat.id) && matchesSearch(p, state.pubSearch)
        ).length;
        const isActive = state.pubCategory === cat.id;
        return `
          <button type="button" class="filter-pill ${isActive ? "is-active" : ""}" data-pub-cat="${escapeHtml(cat.id)}">
            <span>${escapeHtml(cat.label)}</span>
            <span class="pill-count">${count}</span>
          </button>`;
      })
      .join("");

    let bodyHtml = "";
    if (filtered.length === 0) {
      bodyHtml = `<p style="color: var(--fg-muted); padding: 28px 0;">No publications match your current search or filter.</p>`;
    } else if (state.style === "catalog") {
      bodyHtml = `<div class="pub-list">${filtered
        .map((pub, i) => renderPublicationItem(pub, i + 1))
        .join("")}</div>`;
    } else {
      const years = Array.from(new Set(filtered.map((p) => p.year))).sort((a, b) => b - a);
      let runningIdx = 1;
      bodyHtml = years
        .map((yr) => {
          const items = filtered.filter((p) => p.year === yr);
          const rendered = items
            .map((pub) => renderPublicationItem(pub, runningIdx++))
            .join("");
          return `
            <div class="pub-year-group">
              <h2 class="pub-year-heading">${yr}</h2>
              <div class="pub-list">${rendered}</div>
            </div>`;
        })
        .join("");
    }

    return `
      <section class="view-panel">
        <div class="page-heading-block">
          <h1 class="page-title">Publications &amp; Preprints</h1>
          <p class="page-subtitle">
            ${DATA.publications.length} papers across TPAMI, NeurIPS, ICML, ICLR, KDD, ICDE, VLDB, AAAI &amp; ACM MM · * Equal contribution · ✉ Corresponding author
          </p>
        </div>

        <div class="pub-toolbar">
          <div class="pub-search-row">
            <div class="search-box">
              ${ICONS.search}
              <input
                type="search"
                id="pub-search-input"
                class="search-input"
                placeholder="Search title, author, venue..."
                value="${escapeHtml(state.pubSearch)}"
                aria-label="Search publications"
              />
              <span class="search-kbd">/</span>
            </div>
            <div class="toolbar-toggles">
              <button type="button" id="toggle-figures-btn" class="toggle-chip ${state.showFigures ? "is-on" : ""}">
                Figures: ${state.showFigures ? "On" : "Off"}
              </button>
            </div>
          </div>
          <div class="filter-pills" id="pub-filter-pills">
            ${pillsHtml}
          </div>
        </div>

        <div id="pub-results-container">
          ${bodyHtml}
        </div>
      </section>
    `;
  }

  function renderServiceView() {
    const { conferences, journals } = DATA.services;
    return `
      <section class="view-panel">
        <div class="page-heading-block">
          <h1 class="page-title">Academic Service</h1>
          <p class="page-subtitle">Peer review service for international machine learning and data management venues.</p>
        </div>

        <div class="service-group">
          <div class="section-header">
            <h2 class="section-title">Conference Reviewer</h2>
            <span class="section-meta">${conferences.length} venues</span>
          </div>
          <div class="service-list">
            ${conferences
              .map(
                (c) => `
              <div class="service-row">
                <div class="service-short">${escapeHtml(c.short)}</div>
                <div class="service-detail">
                  <a class="service-name editorial-link" href="${escapeHtml(c.url)}" target="_blank" rel="noopener">${escapeHtml(c.name)}</a>
                  <span class="service-years">${escapeHtml(c.years)}</span>
                </div>
              </div>`
              )
              .join("")}
          </div>
        </div>

        <div class="service-group">
          <div class="section-header">
            <h2 class="section-title">Journal Reviewer</h2>
            <span class="section-meta">${journals.length} journals</span>
          </div>
          <div class="service-list">
            ${journals
              .map(
                (j) => `
              <div class="service-row">
                <div class="service-short">${escapeHtml(j.short)}</div>
                <div class="service-detail">
                  <a class="service-name editorial-link" href="${escapeHtml(j.url)}" target="_blank" rel="noopener">${escapeHtml(j.name)}</a>
                </div>
              </div>`
              )
              .join("")}
          </div>
        </div>
      </section>
    `;
  }

  function renderCvView() {
    const p = DATA.profile;
    const pdfButton = DATA.meta.externalCvPdf
      ? `<a class="cv-print-btn" href="${escapeHtml(DATA.meta.externalCvPdf)}" target="_blank" rel="noopener">${ICONS.cv} Download PDF</a>`
      : `<button type="button" class="cv-print-btn" id="print-cv-btn">${ICONS.print} Print / Save PDF</button>`;

    return `
      <section class="view-panel">
        <div class="cv-header-bar">
          <div>
            <h1 class="page-title" style="margin-bottom: 4px;">${escapeHtml(p.name)}</h1>
            <p class="page-subtitle" style="color: var(--fg-secondary);">
              ${escapeHtml(p.position)} · ${escapeHtml(p.affiliation)} · <a class="editorial-link" href="mailto:${escapeHtml(p.email)}">${escapeHtml(p.email)}</a>
            </p>
          </div>
          <div style="display: flex; gap: 8px;">
            ${pdfButton}
          </div>
        </div>

        <div class="section-block" style="margin-top: 24px;">
          <div class="section-header">
            <h2 class="section-title">Education</h2>
          </div>
          ${DATA.education
            .map(
              (ed) => `
            <div class="cv-entry">
              <div class="cv-period">${escapeHtml(ed.period)}</div>
              <div>
                <div style="font-weight: 600; color: var(--fg);">${escapeHtml(ed.degree)}</div>
                <div style="font-family: var(--font-serif); font-style: italic; color: var(--fg-secondary); margin-bottom: 4px;">
                  <a class="editorial-link" href="${escapeHtml(ed.institutionUrl)}" target="_blank" rel="noopener">${escapeHtml(ed.institution)}</a>
                </div>
                <div style="font-size: 0.88rem; color: var(--fg-secondary);">${escapeHtml(ed.detail)}</div>
              </div>
            </div>`
            )
            .join("")}
        </div>

        <div class="section-block">
          <div class="section-header">
            <h2 class="section-title">Research Interests</h2>
          </div>
          <div class="cv-entry">
            <div class="cv-period">Focus</div>
            <div style="font-size: 0.92rem; color: var(--fg);">${(p.cvInterests || p.interests || []).map(escapeHtml).join(" · ")}</div>
          </div>
        </div>

        ${
          Array.isArray(p.sidebarInternships) && p.sidebarInternships.length > 0
            ? `<div class="section-block">
                 <div class="section-header">
                   <h2 class="section-title">Industry Experience</h2>
                 </div>
                 <div class="cv-entry">
                   <div class="cv-period">Internships</div>
                   <div style="font-size: 0.92rem; color: var(--fg);">${p.sidebarInternships.map(escapeHtml).join(" · ")}</div>
                 </div>
               </div>`
            : ""
        }

        <div class="section-block">
          <div class="section-header">
            <h2 class="section-title">Publications (${DATA.publications.length})</h2>
            <span class="section-meta">* Equal · ✉ Corresponding</span>
          </div>
          <div class="service-list">
            ${DATA.publications
              .map(
                (pub) => `
              <div class="cv-entry" style="border-bottom: 1px solid var(--rule);">
                <div class="service-short">${escapeHtml(pub.venueShort)}</div>
                <div>
                  <div style="font-family: var(--font-serif); font-weight: 500; color: var(--fg);">
                    ${
                      pub.pdf
                        ? `<a class="editorial-link" href="${escapeHtml(pub.pdf)}" target="_blank" rel="noopener">${escapeHtml(pub.title)}</a>`
                        : escapeHtml(pub.title)
                    }
                  </div>
                  <div style="font-size: 0.84rem; color: var(--fg-secondary); margin-top: 2px;">${formatAuthors(pub.authors)}</div>
                </div>
              </div>`
              )
              .join("")}
          </div>
        </div>

        <div class="section-block">
          <div class="section-header">
            <h2 class="section-title">Academic Service</h2>
          </div>
          <div class="cv-entry">
            <div class="cv-period">Conferences</div>
            <div style="font-size: 0.9rem; color: var(--fg-secondary);">
              ${DATA.services.conferences.map((c) => `${escapeHtml(c.short)} (${escapeHtml(c.years)})`).join(" · ")}
            </div>
          </div>
          <div class="cv-entry">
            <div class="cv-period">Journals</div>
            <div style="font-size: 0.9rem; color: var(--fg-secondary);">
              ${DATA.services.journals.map((j) => escapeHtml(j.short)).join(" · ")}
            </div>
          </div>
        </div>
      </section>
    `;
  }

  // --------------------------------------------------------------------------
  // Render Coordinator
  // --------------------------------------------------------------------------
  function renderApp(preserveSearchFocus) {
    applyThemeAndStyle();

    document.querySelectorAll(".nav-link[data-nav]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.getAttribute("data-nav") === state.view);
    });

    const main = document.getElementById("app-main");
    if (!main) return;

    let selectionStart = null;
    if (preserveSearchFocus) {
      const prevInput = document.getElementById("pub-search-input");
      if (prevInput) selectionStart = prevInput.selectionStart;
    }

    if (state.view === "about") main.innerHTML = renderAboutView();
    else if (state.view === "publications") main.innerHTML = renderPublicationsView();
    else if (state.view === "service") main.innerHTML = renderServiceView();
    else if (state.view === "cv") main.innerHTML = renderCvView();

    if (preserveSearchFocus) {
      const nextInput = document.getElementById("pub-search-input");
      if (nextInput) {
        nextInput.focus();
        if (selectionStart !== null) {
          nextInput.setSelectionRange(selectionStart, selectionStart);
        }
      }
    }
  }

  // --------------------------------------------------------------------------
  // Lightbox Modal for Paper Architecture Figures
  // --------------------------------------------------------------------------
  function getFigurePubsInCurrentContext() {
    if (state.view === "about") {
      return DATA.publications.filter((p) => p.selected && p.image);
    }
    return DATA.publications.filter(
      (p) =>
        p.image && matchesCategory(p, state.pubCategory) && matchesSearch(p, state.pubSearch)
    );
  }

  function openLightbox(pubId) {
    const pub = DATA.publications.find((p) => p.id === pubId);
    if (!pub || !pub.image) return;
    state.lightboxPubId = pubId;

    const backdrop = document.getElementById("figure-lightbox");
    const img = document.getElementById("lightbox-img");
    const venue = document.getElementById("lightbox-venue");
    const title = document.getElementById("lightbox-title");
    const links = document.getElementById("lightbox-links");

    img.src = pub.image;
    img.alt = `Architecture diagram of ${pub.title}`;
    venue.textContent = pub.venueShort;
    title.textContent = pub.title;

    const actionHtml = [];
    if (pub.pdf) {
      actionHtml.push(
        `<a class="pub-action-link" href="${escapeHtml(pub.pdf)}" target="_blank" rel="noopener">PDF ↗</a>`
      );
    }
    if (pub.code) {
      actionHtml.push(
        `<a class="pub-action-link" href="${escapeHtml(pub.code)}" target="_blank" rel="noopener">Code ↗</a>`
      );
    }
    links.innerHTML = actionHtml.join("");

    backdrop.classList.add("is-open");
    backdrop.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    state.lightboxPubId = null;
    const backdrop = document.getElementById("figure-lightbox");
    if (backdrop) {
      backdrop.classList.remove("is-open");
      backdrop.setAttribute("aria-hidden", "true");
    }
    document.body.style.overflow = "";
  }

  function stepLightbox(delta) {
    if (!state.lightboxPubId) return;
    const list = getFigurePubsInCurrentContext();
    if (list.length <= 1) return;
    const idx = list.findIndex((p) => p.id === state.lightboxPubId);
    if (idx === -1) return;
    const next = list[(idx + delta + list.length) % list.length];
    openLightbox(next.id);
  }

  // --------------------------------------------------------------------------
  // Routing & Event Listeners
  // --------------------------------------------------------------------------
  function syncViewFromHash() {
    const raw = (window.location.hash || "#about").replace(/^#/, "").toLowerCase();
    const target = VALID_VIEWS.includes(raw) ? raw : "about";
    const changed = target !== state.view;
    state.view = target;
    renderApp(false);
    if (changed) {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }

  function initEvents() {
    window.addEventListener("hashchange", syncViewFromHash);

    window.addEventListener(
      "scroll",
      () => {
        const header = document.getElementById("site-header");
        if (header) header.classList.toggle("is-scrolled", window.scrollY > 10);
      },
      { passive: true }
    );

    // Theme & Style Controls
    document.getElementById("theme-toggle")?.addEventListener("click", () => {
      state.theme = state.theme === "dark" ? "light" : "dark";
      localStorage.setItem("colophon_theme", state.theme);
      applyThemeAndStyle();
    });

    document.getElementById("style-toggle")?.addEventListener("click", () => {
      state.style = state.style === "margin" ? "catalog" : "margin";
      localStorage.setItem("colophon_style", state.style);
      renderApp(false);
      showToast(`Switched to ${state.style === "margin" ? "Margin" : "Catalog"} layout`);
    });

    // Delegated Clicks inside Main & Lightbox
    document.addEventListener("click", (e) => {
      const target = e.target;
      if (!(target instanceof Element)) return;

      // News Show All / Fewer
      if (target.closest("#toggle-news-btn")) {
        state.newsExpanded = !state.newsExpanded;
        renderApp(false);
        return;
      }

      // Publication Category Pill
      const catBtn = target.closest("[data-pub-cat]");
      if (catBtn) {
        state.pubCategory = catBtn.getAttribute("data-pub-cat") || "all";
        renderApp(false);
        return;
      }

      // Toggle Figures On/Off
      if (target.closest("#toggle-figures-btn")) {
        state.showFigures = !state.showFigures;
        localStorage.setItem("colophon_figures", String(state.showFigures));
        renderApp(false);
        return;
      }

      // Toggle Inline BibTeX
      const bibToggle = target.closest("[data-bibtex-toggle]");
      if (bibToggle) {
        const id = bibToggle.getAttribute("data-bibtex-toggle");
        if (state.openBibtexIds.has(id)) state.openBibtexIds.delete(id);
        else state.openBibtexIds.add(id);
        renderApp(false);
        return;
      }

      // Copy BibTeX
      const bibCopy = target.closest("[data-bibtex-copy]");
      if (bibCopy) {
        const id = bibCopy.getAttribute("data-bibtex-copy");
        const pub = DATA.publications.find((p) => p.id === id);
        if (pub && pub.bibtex) {
          copyText(pub.bibtex, "BibTeX copied to clipboard");
        }
        return;
      }

      // Open Figure Lightbox
      const lbOpen = target.closest("[data-lightbox-open]");
      if (lbOpen) {
        openLightbox(lbOpen.getAttribute("data-lightbox-open"));
        return;
      }

      // Lightbox controls
      if (target.id === "figure-lightbox" || target.closest("#lightbox-close")) {
        closeLightbox();
        return;
      }
      if (target.closest("#lightbox-prev")) {
        stepLightbox(-1);
        return;
      }
      if (target.closest("#lightbox-next")) {
        stepLightbox(1);
        return;
      }

      // Print CV
      if (target.closest("#print-cv-btn")) {
        window.print();
        return;
      }
    });

    // Live Search Input
    document.addEventListener("input", (e) => {
      const target = e.target;
      if (target && target.id === "pub-search-input") {
        state.pubSearch = target.value;
        renderApp(true);
      }
    });

    // Keyboard Shortcuts: '/' focuses search, Esc/Arrows control Lightbox
    document.addEventListener("keydown", (e) => {
      if (state.lightboxPubId) {
        if (e.key === "Escape") closeLightbox();
        else if (e.key === "ArrowLeft") stepLightbox(-1);
        else if (e.key === "ArrowRight") stepLightbox(1);
        return;
      }

      if (
        e.key === "/" &&
        state.view === "publications" &&
        document.activeElement?.tagName !== "INPUT"
      ) {
        e.preventDefault();
        document.getElementById("pub-search-input")?.focus();
      }

      if (e.key === "Enter") {
        const focusedPlate = document.activeElement?.closest?.("[data-lightbox-open]");
        if (focusedPlate) {
          openLightbox(focusedPlate.getAttribute("data-lightbox-open"));
        }
      }
    });
  }

  // Initialize Theme Icon & Boot
  document.addEventListener("DOMContentLoaded", () => {
    const themeBtn = document.getElementById("theme-toggle");
    if (themeBtn) themeBtn.innerHTML = ICONS.contrast;
    initEvents();
    syncViewFromHash();
  });
})();
