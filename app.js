import { SITE_DATA } from "./data.js?v=6";
import { INLINE_ASSETS } from "./inline-assets.js?v=4";

const assetSrc = (path) => INLINE_ASSETS[path] || path;

const state = {
  lang: document.documentElement.getAttribute("lang") === "zh-CN" ? "zh-CN" : "en",
  themeSetting: document.documentElement.getAttribute("data-theme-setting") || "system",
  emailRevealed: false,
  selectedEdu: null,
  selectedExp: null,
  openDrawers: {}, // { [pubId]: "abs" | "bibtex" | null }
  ossEcosystem: "all",
};

const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => Array.from(document.querySelectorAll(sel));

const THEME_ICONS = {
  system: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg>`,
  light: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>`,
  dark: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`,
};

const COPY_ICON = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`;
const CARET_ICON = `<svg class="card-caret" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>`;
const ZOOM_ICON = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.35-4.35M11 8v6M8 11h6"/></svg>`;
const PIN_ICON = `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>`;
const LOCK_ICON = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`;

function t(obj) {
  if (obj == null) return "";
  if (typeof obj === "string") return obj;
  return obj[state.lang] ?? obj.en ?? "";
}

function formatStars(n) {
  if (n >= 1000) return `${(n / 1000).toFixed(n >= 100000 ? 0 : 1)}k`;
  return String(n);
}

let toastTimer = null;
function showToast(msg) {
  const el = $("#toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 1800);
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    ta.remove();
  }
  showToast(SITE_DATA.ui[state.lang].hero.copied);
}

/* ==========================================================================
   Theme Management (system -> light -> dark)
   ========================================================================== */
function applyTheme(setting) {
  state.themeSetting = setting;
  localStorage.setItem("ys-theme", setting);
  const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  const effective = setting === "system" ? (prefersDark ? "dark" : "light") : setting;
  document.documentElement.setAttribute("data-theme-setting", setting);
  document.documentElement.setAttribute("data-theme", effective);
  const btn = $("#theme-toggle");
  if (btn) {
    btn.innerHTML = THEME_ICONS[setting] || THEME_ICONS.system;
    btn.title = SITE_DATA.ui[state.lang].themeNames[setting];
  }
}

function cycleTheme() {
  const order = ["system", "light", "dark"];
  const next = order[(order.indexOf(state.themeSetting) + 1) % order.length];
  applyTheme(next);
}

/* ==========================================================================
   Render Functions
   ========================================================================== */
function renderStaticI18n() {
  const copy = SITE_DATA.ui[state.lang];
  document.documentElement.setAttribute("lang", state.lang);
  $$("[data-i18n]").forEach((el) => {
    const path = el.getAttribute("data-i18n").split(".");
    let val = copy;
    for (const k of path) val = val?.[k];
    if (typeof val === "string") el.textContent = val;
  });

  const langBtn = $("#lang-toggle");
  if (langBtn) langBtn.textContent = copy.langSwitch;

  const themeBtn = $("#theme-toggle");
  if (themeBtn) themeBtn.title = copy.themeNames[state.themeSetting];

  $("#hero-bio").innerHTML = copy.hero.bioHtml;
  const inlineLangBtn = $("[data-inline-lang]");
  if (inlineLangBtn) inlineLangBtn.addEventListener("click", toggleLang);

  const contactNote = $("#hero-contact-note");
  if (contactNote) {
    contactNote.innerHTML = copy.hero.contactNoteHtml;
    const inlineCopy = contactNote.querySelector("[data-copy-email-inline]");
    if (inlineCopy) {
      inlineCopy.innerHTML = COPY_ICON;
      inlineCopy.addEventListener("click", () => copyText(SITE_DATA.email));
    }
  }
  $("#avatar-location").innerHTML = `${PIN_ICON}<span>${copy.hero.location}</span>`;
  $("#footer-copy").textContent = copy.footer.copy;
  $("#footer-updated").textContent = copy.footer.updated;
}

function renderEmailSlot() {
  const copy = SITE_DATA.ui[state.lang].hero;
  const slot = $("#email-reveal-slot");
  const emailBtn = $("#hero-email-btn");
  if (emailBtn) emailBtn.classList.toggle("active", state.emailRevealed);
  if (!state.emailRevealed) {
    slot.innerHTML = "";
    return;
  }
  slot.innerHTML = `
    <span class="contact-revealed">
      <a href="mailto:${SITE_DATA.email}">${SITE_DATA.email}</a>
      <button type="button" class="copy-mini-btn" id="copy-email-btn" title="${copy.copy}" aria-label="${copy.copy}">${COPY_ICON}</button>
    </span>
  `;
  $("#copy-email-btn").addEventListener("click", () => copyText(SITE_DATA.email));
}

function renderNews() {
  const list = $("#news-list");
  list.innerHTML = SITE_DATA.news
    .map(
      (item) => `
      <li class="news-item">
        <span class="news-date">${item.date}</span>
        <span class="news-tag" data-kind="${item.kind}">${t(item.tag)}</span>
        <span class="news-text">${t(item.text)}</span>
      </li>`
    )
    .join("");
}

function renderInteractiveGrid(items, gridEl, detailEl, selectedKey) {
  const selectedId = state[selectedKey];
  gridEl.innerHTML = items
    .map((item) => {
      const active = item.id === selectedId ? "active" : "";
      return `
        <button type="button" class="logo-card ${active}" data-card-id="${item.id}" aria-expanded="${active ? "true" : "false"}">
          <div class="logo-card-top">
            <span class="org-logo-wrap ${item.logoPad ? "padded" : ""}">
              <img src="${assetSrc(item.logo)}" alt="${item.logoAlt || t(item.org)}" decoding="sync" />
            </span>
            <div class="logo-card-titles">
              <div class="logo-card-org">${t(item.org)}</div>
              <div class="logo-card-role">${t(item.role)}</div>
            </div>
          </div>
          <div class="logo-card-foot">
            <span class="date-pill">${item.period}</span>
            <span class="loc-chip">${t(item.location)} ${CARET_ICON}</span>
          </div>
        </button>
      `;
    })
    .join("");

  gridEl.querySelectorAll(".logo-card").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-card-id");
      state[selectedKey] = state[selectedKey] === id ? null : id;
      renderInteractiveGrid(items, gridEl, detailEl, selectedKey);
    });
  });

  const activeItem = items.find((i) => i.id === state[selectedKey]);
  if (!activeItem) {
    detailEl.innerHTML = "";
    return;
  }

  const closeLabel = SITE_DATA.ui[state.lang].hints.close;
  const bullets = t(activeItem.bullets)
    .map((b) => `<li>${b}</li>`)
    .join("");
  const tags = t(activeItem.tags)
    .map((tag) => `<span class="detail-tag">${tag}</span>`)
    .join("");
  const linkHtml = activeItem.link
    ? `<a class="detail-link" href="${activeItem.link.href}" target="_blank" rel="noopener noreferrer">${t(activeItem.link.label)}</a>`
    : "";

  detailEl.innerHTML = `
    <div class="detail-panel">
      <div class="detail-panel-header">
        <div>
          <h3 class="detail-panel-title">${t(activeItem.org)}</h3>
          <div class="detail-panel-sub">${t(activeItem.sub)} · ${activeItem.period}</div>
        </div>
        <button type="button" class="detail-panel-close" data-close-detail>${closeLabel} ×</button>
      </div>
      <ul class="detail-bullets">${bullets}</ul>
      <div class="detail-tags">${tags}${linkHtml}</div>
    </div>
  `;
  detailEl.querySelector("[data-close-detail]").addEventListener("click", () => {
    state[selectedKey] = null;
    renderInteractiveGrid(items, gridEl, detailEl, selectedKey);
  });
}

function renderPublications() {
  const pubCopy = SITE_DATA.ui[state.lang].pub;
  const container = $("#pub-container");
  const blind = pubCopy.blindStrip;
  const blindHtml = `
    <div class="pub-blind-strip">
      <div class="pub-blind-left">
        <span class="pub-blind-icon" aria-hidden="true">${LOCK_ICON}</span>
        <strong>${blind.title}</strong>
        <span class="pub-venue-name">${blind.venue}</span>
        <span class="badge badge-ccfa">CCF-A</span>
        <span class="badge badge-primary">${blind.role}</span>
      </div>
      <span class="pub-blind-note">${blind.note}</span>
    </div>
  `;
  container.innerHTML =
    SITE_DATA.publications.map((p) => renderPubCard(p, pubCopy)).join("") + blindHtml;

  container.querySelectorAll(".pub-thumb-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const pub = SITE_DATA.publications.find((p) => p.id === btn.dataset.pubId);
      if (pub) openLightbox(pub.thumb, t(pub.thumbCaption));
    });
  });

  container.querySelectorAll("[data-drawer-toggle]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const pubId = btn.dataset.pubId;
      const kind = btn.dataset.drawerToggle;
      state.openDrawers[pubId] = state.openDrawers[pubId] === kind ? null : kind;
      renderPublications();
    });
  });

  container.querySelectorAll("[data-copy-bib]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const pub = SITE_DATA.publications.find((p) => p.id === btn.dataset.copyBib);
      if (pub) copyText(pub.bibtex);
    });
  });
}

function renderPubCard(p, pubCopy) {
  const activeDrawer = state.openDrawers[p.id] || null;
  const authorsHtml = p.authors
    .map((a) => (a.self ? `<span class="author-self">${a.name}</span>` : a.name))
    .join(", ");
  const badgesHtml = p.badges
    .map((b) => `<span class="badge ${b.cls}">${t(b.text)}</span>`)
    .join("");

  const actionParts = [];
  if (p.abstract) {
    actionParts.push(
      `<button type="button" class="pub-action-btn ${activeDrawer === "abs" ? "active" : ""}" data-pub-id="${p.id}" data-drawer-toggle="abs">${pubCopy.actions.abs}</button>`
    );
  }
  if (p.bibtex) {
    actionParts.push(
      `<button type="button" class="pub-action-btn ${activeDrawer === "bibtex" ? "active" : ""}" data-pub-id="${p.id}" data-drawer-toggle="bibtex">${pubCopy.actions.bibtex}</button>`
    );
  }
  if (p.links?.pdf) {
    actionParts.push(
      `<a class="pub-action-link" href="${p.links.pdf}" target="_blank" rel="noopener noreferrer">${pubCopy.actions.pdf}</a>`
    );
  }
  if (p.links?.openreview) {
    actionParts.push(
      `<a class="pub-action-link" href="${p.links.openreview}" target="_blank" rel="noopener noreferrer">${pubCopy.actions.openreview}</a>`
    );
  }
  if (p.links?.neurips) {
    actionParts.push(
      `<a class="pub-action-link" href="${p.links.neurips}" target="_blank" rel="noopener noreferrer">${pubCopy.actions.neurips}</a>`
    );
  }
  if (p.links?.code) {
    actionParts.push(
      `<a class="pub-action-link" href="${p.links.code}" target="_blank" rel="noopener noreferrer">${pubCopy.actions.code}</a>`
    );
  }

  let drawerHtml = "";
  if (activeDrawer === "abs" && p.abstract) {
    drawerHtml = `
      <div class="pub-drawer">
        <div class="pub-drawer-head">
          <span class="pub-drawer-label">${pubCopy.drawerLabels.abs}</span>
        </div>
        <div>${t(p.abstract)}</div>
      </div>`;
  } else if (activeDrawer === "bibtex" && p.bibtex) {
    drawerHtml = `
      <div class="pub-drawer">
        <div class="pub-drawer-head">
          <span class="pub-drawer-label">${pubCopy.drawerLabels.bibtex}</span>
          <button type="button" class="pill-btn" style="padding:3px 10px;font-size:11.8px;" data-copy-bib="${p.id}">
            ${COPY_ICON}<span>${pubCopy.actions.copyBib}</span>
          </button>
        </div>
        <pre class="bibtex-pre">${p.bibtex}</pre>
      </div>`;
  }

  const titleText =
    state.lang === "zh-CN" && p.titleZh
      ? `${p.title}<div class="pub-title-zh">${p.titleZh}</div>`
      : p.title;

  const thumbHtml = p.thumb
    ? `
      <button type="button" class="pub-thumb-btn" data-pub-id="${p.id}" aria-label="Zoom framework figure">
        <img src="${assetSrc(p.thumb)}" alt="${p.title}" decoding="sync" />
        <span class="thumb-zoom-hint">${ZOOM_ICON}</span>
      </button>`
    : "";

  const noteHtml = p.note ? `<p class="pub-note">${t(p.note)}</p>` : "";
  const actionsHtml =
    actionParts.length > 0
      ? `<div class="pub-actions">${actionParts.join('<span class="action-dot">·</span>')}</div>`
      : "";

  return `
    <article class="pub-card ${p.thumb ? "" : "no-thumb"}">
      ${thumbHtml}
      <div class="pub-body">
        <h3 class="pub-title">${titleText}</h3>
        <p class="pub-authors">${authorsHtml}</p>
        <div class="pub-venue-line">
          <span class="pub-venue-name">${t(p.venueDetail)}</span>
          ${badgesHtml}
        </div>
        ${noteHtml}
        ${actionsHtml}
      </div>
      ${drawerHtml}
    </article>
  `;
}

function renderOSS() {
  const ossCopy = SITE_DATA.ui[state.lang].oss;
  const ecosystems = SITE_DATA.ossEcosystems;
  const allItems = ecosystems.flatMap((e) => e.items);

  const tabsHtml = [
    `<button type="button" class="filter-tab ${state.ossEcosystem === "all" ? "active" : ""}" data-eco-id="all">${ossCopy.allLabel} (${ecosystems.length})</button>`,
    ...ecosystems.map(
      (eco) =>
        `<button type="button" class="filter-tab ${state.ossEcosystem === eco.id ? "active" : ""}" data-eco-id="${eco.id}">${t(eco.shortTab)} (${eco.items.length})</button>`
    ),
  ].join("");

  $("#oss-filter-tabs").innerHTML = tabsHtml;
  $("#oss-filter-tabs")
    .querySelectorAll(".filter-tab")
    .forEach((btn) => {
      btn.addEventListener("click", () => {
        state.ossEcosystem = btn.dataset.ecoId;
        renderOSS();
      });
    });

  const mergedCount = allItems.reduce(
    (acc, x) => acc + (x.mergedCount ?? (x.status === "merged" ? 1 : 0)),
    0
  );
  const activeCount = allItems.reduce(
    (acc, x) => acc + (x.activeCount ?? (x.status !== "merged" ? 1 : 0)),
    0
  );
  const totalStars = allItems.reduce((acc, x) => acc + x.stars, 0);
  $("#oss-stats").innerHTML = ossCopy.statsHtml(mergedCount, activeCount, formatStars(totalStars));

  const visibleEcos =
    state.ossEcosystem === "all"
      ? ecosystems
      : ecosystems.filter((e) => e.id === state.ossEcosystem);

  const statusText = (s) => {
    if (s === "merged") return ossCopy.mergedBadge;
    if (s === "approved") return ossCopy.approvedBadge;
    return ossCopy.openBadge;
  };

  const grid = $("#oss-grid");
  grid.classList.toggle("single-col", visibleEcos.length === 1);
  const showDetailDesc = visibleEcos.length === 1;

  grid.innerHTML = visibleEcos
    .map((eco) => {
      const ecoStars = eco.items.reduce((a, b) => a + b.stars, 0);
      const limit = showDetailDesc ? eco.items.length : eco.previewLimit || 4;
      const shownItems = eco.items.slice(0, limit);
      const hiddenItems = eco.items.slice(limit);

      const itemsHtml = shownItems
        .map(
          (item) => `
          <li class="eco-item">
            <div class="eco-item-top">
              <div class="eco-item-left">
                <img class="comm-logo" src="${assetSrc(item.logo)}" alt="${item.shortName}" decoding="sync" />
                <a class="oss-repo" href="${item.repoUrl}" target="_blank" rel="noopener noreferrer" title="${item.name}">${item.shortName}</a>
              </div>
              <div class="eco-item-right">
                <span class="oss-stars">★ ${formatStars(item.stars)}</span>
                <a class="pr-pill" data-status="${item.status}" href="${item.prUrl}" target="_blank" rel="noopener noreferrer">${item.pr} · ${statusText(item.status)}</a>
              </div>
            </div>
            ${showDetailDesc ? `<p class="oss-desc">${t(item.desc)}</p>` : ""}
          </li>`
        )
        .join("");

      const moreHtml =
        hiddenItems.length > 0
          ? `<button type="button" class="eco-more-btn" data-open-eco="${eco.id}">${ossCopy.moreProjects(
              hiddenItems.length,
              hiddenItems.map((h) => h.shortName).join(", ")
            )}</button>`
          : "";

      const focusBadgeHtml = eco.featured
        ? `<span class="eco-focus-badge">${ossCopy.featuredBadge}</span>`
        : "";

      return `
        <article class="eco-card ${eco.featured ? "eco-featured" : "eco-secondary"}">
          <div class="eco-head">
            <span class="eco-logo">
              <img src="${assetSrc(eco.logo)}" alt="${t(eco.title)}" decoding="sync" />
            </span>
            <div class="eco-titles">
              <div class="eco-title-row">
                <h3 class="eco-title">${t(eco.title)}</h3>
                ${focusBadgeHtml}
              </div>
              <div class="eco-meta">
                <span>${eco.items.length} projects</span>
                <span>·</span>
                <span>★ ${formatStars(ecoStars)}</span>
              </div>
            </div>
          </div>
          <p class="eco-summary">${t(eco.summary)}</p>
          <ul class="eco-list">${itemsHtml}</ul>
          ${moreHtml}
        </article>
      `;
    })
    .join("");

  grid.querySelectorAll("[data-open-eco]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.ossEcosystem = btn.dataset.openEco;
      renderOSS();
    });
  });
}

function renderHonors() {
  const disc = $("#honors-disclosure");
  const pill = $("#honors-pill");
  const honorsCopy = SITE_DATA.ui[state.lang].honors;
  const syncPill = () => {
    pill.textContent = disc.open ? honorsCopy.collapse : honorsCopy.expand(SITE_DATA.honors.length);
  };
  syncPill();
  disc.ontoggle = syncPill;

  $("#honors-grid").innerHTML = SITE_DATA.honors
    .map(
      (h) => `
      <details class="compact-card">
        <summary>
          <div>
            <div class="compact-card-title">${t(h.title)}</div>
            <div class="compact-card-sub">${t(h.sub)}</div>
          </div>
          <span class="plus-icon" aria-hidden="true"></span>
        </summary>
        <p class="compact-card-body">${t(h.detail)}</p>
      </details>`
    )
    .join("");
}

/* ==========================================================================
   Lightbox
   ========================================================================== */
function openLightbox(src, caption) {
  const lb = $("#lightbox");
  const img = $("#lightbox-img");
  img.alt = caption;
  $("#lightbox-caption").textContent = caption;
  const inlinePreview = INLINE_ASSETS[src];
  if (inlinePreview) {
    img.src = inlinePreview;
    const hiRes = new Image();
    hiRes.onload = () => {
      if (lb.classList.contains("open") && img.alt === caption) {
        img.src = src;
      }
    };
    hiRes.src = src;
  } else {
    img.src = src;
  }
  lb.classList.add("open");
  lb.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  const lb = $("#lightbox");
  lb.classList.remove("open");
  lb.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

/* ==========================================================================
   Language Switch & Full Render
   ========================================================================== */
function toggleLang() {
  state.lang = state.lang === "en" ? "zh-CN" : "en";
  localStorage.setItem("ys-lang", state.lang);
  renderAll();
}

function renderAll() {
  renderStaticI18n();
  renderEmailSlot();
  renderNews();
  renderInteractiveGrid(SITE_DATA.education, $("#education-grid"), $("#education-detail"), "selectedEdu");
  renderInteractiveGrid(SITE_DATA.experience, $("#experience-grid"), $("#experience-detail"), "selectedExp");
  renderPublications();
  renderOSS();
  renderHonors();
}

/* ==========================================================================
   Scroll Progress, Brand Reveal, Active Nav Spy & Back-to-Top
   ========================================================================== */
function initScrollBehaviors() {
  const progress = $("#scroll-progress");
  const brand = $("#nav-brand");
  const backBtn = $("#back-to-top");
  const sections = $$("main section[id]");
  const navMap = new Map($$("[data-nav]").map((a) => [a.getAttribute("data-nav"), a]));

  const onScroll = () => {
    const scrollTop = window.scrollY;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const pct = Math.min(100, (scrollTop / maxScroll) * 100);
    progress.style.width = `${pct}%`;

    brand.classList.toggle("visible", scrollTop > 120);
    backBtn.classList.toggle("visible", scrollTop > 320);

    let current = sections[0]?.id;
    const atBottom = window.innerHeight + scrollTop >= document.documentElement.scrollHeight - 24;
    if (atBottom && sections.length > 0) {
      current = sections[sections.length - 1].id;
    } else {
      for (const sec of sections) {
        if (sec.getBoundingClientRect().top <= 220) {
          current = sec.id;
        }
      }
    }
    navMap.forEach((link, id) => link.classList.toggle("active", id === current));
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  backBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
}

/* ==========================================================================
   Boot
   ========================================================================== */
function init() {
  applyTheme(state.themeSetting);
  renderAll();
  initScrollBehaviors();

  $("#lang-toggle").addEventListener("click", toggleLang);
  $("#theme-toggle").addEventListener("click", cycleTheme);
  $("#hero-email-btn").addEventListener("click", () => {
    state.emailRevealed = !state.emailRevealed;
    renderEmailSlot();
  });

  // Mobile menu toggle
  const menuBtn = $("#menu-toggle");
  const navLinks = $("#nav-links");
  menuBtn.addEventListener("click", () => navLinks.classList.toggle("open"));
  navLinks.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => navLinks.classList.remove("open"))
  );

  // Lightbox dismissal
  $("#lightbox-close").addEventListener("click", closeLightbox);
  $("#lightbox").addEventListener("click", (e) => {
    if (e.target.id === "lightbox") closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeLightbox();
  });

  if (window.matchMedia) {
    window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", () => {
      if (state.themeSetting === "system") applyTheme("system");
    });
  }
}

init();
