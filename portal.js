/* ==========================================================================
   SPŠ Mechatronika – Studijní portál (Hub, SPS, Elektrotechnika, KaTeX, Feedback)
   Vanilla ES6+ bez závislostí. Napojeno na ./data/index.js, ./data/sps.js,
   ./data/elektrotechnika.js a ./app.js.
   ========================================================================== */
'use strict';

(function () {
  const SUBJECTS = Array.isArray(window.PORTAL_SUBJECTS) ? window.PORTAL_SUBJECTS : [];
  const GH_REPO = 'dbravenec/sps-mechatronika';

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const $ = (id) => document.getElementById(id);

  const els = {
    body: document.body,
    root: document.documentElement,
    topbar: $('topbar'),
    portalNav: $('portal-nav'),
    menuToggle: $('menu-toggle'),
    sidebar: $('sidebar'),
    sidebarTitle: $('sidebar-title'),
    litNavTree: $('nav-tree'),
    spsNavTree: $('sps-nav-tree'),
    eltNavTree: $('elt-nav-tree'),
    autNavTree: $('aut-nav-tree'),
    search: $('search'),
    searchWrap: $('search-wrap'),
    progressWrap: $('progress-wrap'),
    progressText: $('progress-text'),
    progressBar: $('progress-bar'),
    progressFill: $('progress-fill'),
    views: {
      home: $('view-home'),
      literatura: $('view-literatura'),
      sps: $('view-sps'),
      elektrotechnika: $('view-elektrotechnika'),
      automatizace: $('view-automatizace'),
      feedback: $('view-feedback')
    },
    hubSubjects: $('hub-subjects'),
    hubSummary: $('hub-summary'),
    spsModal: $('sps-modal'),
    spsModalKicker: $('sps-modal-kicker'),
    spsModalTitle: $('sps-modal-title'),
    spsModalBody: $('sps-modal-body'),
    spsModalClose: $('sps-modal-close'),
    spsNoteInput: $('sps-note-input'),
    spsNoteSaved: $('sps-note-saved'),
    fbForm: $('feedback-form'),
    fbCatGroup: $('fb-cat-group'),
    fbSubject: $('fb-subject'),
    fbBody: $('fb-body'),
    fbAuthor: $('fb-author'),
    fbError: $('fb-error'),
    fbSubmitBtn: $('fb-github-btn'),
    fbCopyBtn: $('fb-copy-btn'),
    fbCopyStatus: $('fb-copy-status'),
    fbPreviewText: $('fb-preview-text')
  };

  let fbCategory = 'Nápad';

  const HUB_ICONS = {
    literatura: '<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>',
    sps: '<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
    elektrotechnika: '<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
    automatizace: '<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/><line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/><line x1="20" y1="9" x2="23" y2="9"/><line x1="20" y1="14" x2="23" y2="14"/><line x1="1" y1="9" x2="4" y2="9"/><line x1="1" y1="14" x2="4" y2="14"/></svg>',
    stt: '<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>'
  };

  let currentRoute = 'home';
  let activeModalContext = null; // { controller, cardId }

  /* --- Pomocné funkce ---------------------------------------------------- */

  const storage = {
    get(key) {
      try { return window.localStorage.getItem(key); } catch (e) { return null; }
    },
    set(key, val) {
      try { window.localStorage.setItem(key, val); } catch (e) { /* ignorovat */ }
    }
  };

  function norm(str) {
    return String(str == null ? '' : str)
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase();
  }

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function hlPlain(src, tokens) {
    const text = String(src == null ? '' : src);
    if (!tokens || !tokens.length || !text) return esc(text);

    let normalized = '';
    const map = [];
    for (let i = 0; i < text.length; i++) {
      const n = norm(text[i]);
      for (let k = 0; k < n.length; k++) {
        normalized += n[k];
        map.push(i);
      }
    }

    const ranges = [];
    tokens.forEach((token) => {
      let from = 0;
      let idx;
      while ((idx = normalized.indexOf(token, from)) !== -1) {
        ranges.push([map[idx], map[idx + token.length - 1] + 1]);
        from = idx + token.length;
      }
    });
    if (!ranges.length) return esc(text);

    ranges.sort((a, b) => a[0] - b[0]);
    const merged = [ranges[0].slice()];
    for (let i = 1; i < ranges.length; i++) {
      const last = merged[merged.length - 1];
      if (ranges[i][0] <= last[1]) last[1] = Math.max(last[1], ranges[i][1]);
      else merged.push(ranges[i].slice());
    }

    let out = '';
    let pos = 0;
    merged.forEach(([start, end]) => {
      out += esc(text.slice(pos, start)) + '<mark>' + esc(text.slice(start, end)) + '</mark>';
      pos = end;
    });
    return out + esc(text.slice(pos));
  }

  function fmt(str, tokens) {
    const src = String(str == null ? '' : str);
    if (!src) return '';
    // Oddělí inline KaTeX ($...$), inline kód (`...`) a tučný text (**...**), aby <mark> nikdy nerozbilo KaTeX
    const re = /(\$[^$]+\$|`[^`]+`|\*\*[^*]+\*\*)/g;
    let out = '';
    let last = 0;
    let m;
    while ((m = re.exec(src)) !== null) {
      if (m.index > last) out += hlPlain(src.slice(last, m.index), tokens);
      const tok = m[0];
      if (tok.startsWith('$')) {
        out += esc(tok);
      } else if (tok.startsWith('**')) {
        out += '<strong>' + hlPlain(tok.slice(2, -2), tokens) + '</strong>';
      } else {
        out += '<code>' + hlPlain(tok.slice(1, -1), tokens) + '</code>';
      }
      last = m.index + tok.length;
    }
    if (last < src.length) out += hlPlain(src.slice(last), tokens);
    return out;
  }

  function isMobile() {
    return window.matchMedia('(max-width: 899px)').matches;
  }

  function showToast(msg, isError) {
    if (window.LIT_APP && typeof window.LIT_APP.showToast === 'function') {
      window.LIT_APP.showToast(msg, isError);
    }
  }

  /* --- KaTeX vykreslování ------------------------------------------------ */

  function renderMathIn(container) {
    if (!container) return;
    if (window.katex) {
      container.querySelectorAll('.sps-formula-math[data-latex]').forEach((el) => {
        if (el.dataset.katexDone === '1') return;
        try {
          window.katex.render(el.dataset.latex, el, {
            displayMode: true,
            throwOnError: false,
            strict: 'ignore'
          });
          el.dataset.katexDone = '1';
        } catch (e) {
          el.textContent = el.dataset.latex;
        }
      });
    }
    if (typeof window.renderMathInElement === 'function') {
      try {
        window.renderMathInElement(container, {
          delimiters: [
            { left: '$$', right: '$$', display: true },
            { left: '$', right: '$', display: false }
          ],
          throwOnError: false,
          strict: 'ignore'
        });
      } catch (e) { /* tichý fallback na text */ }
    }
  }

  /* --- Univerzální řadič pro technické předměty (SPS, ELT, ...) ---------- */

  function createTechSubject(cfg) {
    const data = Array.isArray(cfg.data) ? cfg.data : [];
    const chaptersAll = [];
    const maturitaMap = new Map();

    const state = {
      dil: 'vse',
      undoneOnly: false,
      query: '',
      tokens: []
    };

    let done = new Set();
    let notes = {};
    let observer = null;
    let activeId = null;
    const intersecting = new Set();

    function loadDone() {
      try {
        const arr = JSON.parse(storage.get(cfg.keyDone) || '[]');
        if (Array.isArray(arr)) return new Set(arr);
      } catch (e) { /* ignorovat */ }
      return new Set();
    }

    function loadNotes() {
      try {
        const obj = JSON.parse(storage.get(cfg.keyNotes) || '{}');
        if (obj && typeof obj === 'object') return obj;
      } catch (e) { /* ignorovat */ }
      return {};
    }

    function prepare() {
      data.forEach((dilObj) => {
        (dilObj.kapitoly || []).forEach((kap) => {
          kap.dil = dilObj.dil;
          kap.dilNazev = dilObj.nazev;
          const parts = [
            kap.nazev,
            kap.podnazev,
            kap.definice,
            ...(kap.body || []).map((b) => b.nazev + ' ' + b.popis),
            ...(kap.zasady || []),
            ...(kap.vyhody || []),
            ...(kap.nevyhody || []),
            ...(kap.vzorce || []).map((v) => v.nazev + ' ' + v.popis),
            ...(kap.maturita || []).map((m) => m.nazev + ' ' + m.shrnuti + ' ' + (m.osnova || []).join(' '))
          ];
          kap._search = norm(parts.join(' '));
          chaptersAll.push(kap);

          (kap.maturita || []).forEach((m) => {
            maturitaMap.set(m.id, { card: m, kap });
          });
        });
      });
    }

    function getStats() {
      return {
        done: done.size,
        total: chaptersAll.length,
        maturitaCards: maturitaMap.size
      };
    }

    function updateProgress() {
      const { done: count, total } = getStats();
      const pct = total ? Math.round((count / total) * 100) : 0;
      if (currentRoute === cfg.route) {
        els.progressText.textContent = `Probráno: ${count} / ${total}`;
        els.progressFill.style.width = pct + '%';
        els.progressBar.setAttribute('aria-valuenow', String(pct));
        els.progressBar.setAttribute('aria-valuetext', `${count} z ${total} kapitol ${cfg.shortName}`);
      }
      renderHub();
    }

    function toggleDone(id, checked) {
      if (checked) done.add(id);
      else done.delete(id);
      storage.set(cfg.keyDone, JSON.stringify(Array.from(done)));
      const link = cfg.navTree.querySelector(`.nav-link[data-tech-id="${CSS.escape(id)}"]`);
      if (link) link.classList.toggle('is-done', checked);
      updateProgress();
      if (state.undoneOnly) render();
    }

    function renderNav() {
      if (!cfg.navTree) return;
      cfg.navTree.innerHTML = data.map((dilObj) => {
        const listId = `${cfg.route}-nav-dil-${dilObj.dil}`;
        const items = dilObj.kapitoly.map((kap) => {
          const doneCls = done.has(kap.id) ? ' is-done' : '';
          return `<li data-tech-id="${esc(kap.id)}"><a href="#${esc(kap.id)}" class="nav-link${doneCls}" data-tech-id="${esc(kap.id)}">${esc(kap.nazev)}</a></li>`;
        }).join('');
        return `
          <div class="nav-year" data-tech-dil="${dilObj.dil}">
            <button type="button" class="nav-year-toggle" aria-expanded="true" aria-controls="${listId}">
              <span>${esc(dilObj.nazev)}</span>
              <span class="chev" aria-hidden="true">▾</span>
            </button>
            <ul class="nav-list" id="${listId}">${items}</ul>
          </div>`;
      }).join('');
    }

    function renderChapter(kap) {
      const isDone = done.has(kap.id);
      const t = state.tokens;
      const bodyHtml = (kap.body || []).map((b) => `
        <div class="sps-item">
          <div class="sps-item-title">${fmt(b.nazev, t)}</div>
          <p class="sps-item-desc">${fmt(b.popis, t)}</p>
        </div>`).join('');

      const zasadyHtml = (kap.zasady && kap.zasady.length) ? `
        <div class="sps-block">
          <h3 class="sps-block-title">Klíčové zásady a principy</h3>
          <ul class="sps-list">${kap.zasady.map((z) => `<li>${fmt(z, t)}</li>`).join('')}</ul>
        </div>` : '';

      const prosConsHtml = ((kap.vyhody && kap.vyhody.length) || (kap.nevyhody && kap.nevyhody.length)) ? `
        <div class="sps-proscons">
          ${kap.vyhody && kap.vyhody.length ? `
            <div class="sps-pc-col sps-pc-pros">
              <h4>Výhody</h4>
              <ul>${kap.vyhody.map((v) => `<li>${fmt(v, t)}</li>`).join('')}</ul>
            </div>` : ''}
          ${kap.nevyhody && kap.nevyhody.length ? `
            <div class="sps-pc-col sps-pc-cons">
              <h4>Nevýhody</h4>
              <ul>${kap.nevyhody.map((n) => `<li>${fmt(n, t)}</li>`).join('')}</ul>
            </div>` : ''}
        </div>` : '';

      const formulasHtml = (kap.vzorce && kap.vzorce.length) ? `
        <div class="sps-block">
          <h3 class="sps-block-title">Důležité vzorce</h3>
          <div class="sps-formulas">
            ${kap.vzorce.map((v) => `
              <div class="sps-formula-card">
                <div class="sps-formula-name">${fmt(v.nazev, t)}</div>
                <div class="sps-formula-math" data-latex="${esc(v.latex)}">${esc(v.latex)}</div>
                ${v.popis ? `<p class="sps-formula-desc">${fmt(v.popis, t)}</p>` : ''}
              </div>`).join('')}
          </div>
        </div>` : '';

      const maturitaHtml = (kap.maturita && kap.maturita.length) ? `
        <div class="sps-maturita-row">
          <span class="sps-maturita-label">K ústní maturitě:</span>
          <div class="sps-maturita-btns">
            ${kap.maturita.map((m) => {
              const hasNote = Boolean(notes[m.id] && notes[m.id].trim());
              return `<button type="button" class="sps-maturita-btn" data-tech-card="${esc(m.id)}">
                <span>${fmt(m.nazev, t)}</span>
                ${hasNote ? '<span class="note-dot" title="Obsahuje vlastní poznámku">●</span>' : ''}
              </button>`;
            }).join('')}
          </div>
        </div>` : '';

      const visualObj = window.PORTAL_VISUALS && window.PORTAL_VISUALS[kap.id];
      const visualHtml = visualObj ? `
        <div class="sps-block visual-block">
          <h3 class="sps-block-title">Vizualizace · ${fmt(visualObj.title, t)}</h3>
          <figure class="tech-visual">
            <div class="tech-visual-svg">${visualObj.svg}</div>
            ${visualObj.caption ? `<figcaption class="tech-visual-caption">${fmt(visualObj.caption, t)}</figcaption>` : ''}
          </figure>
        </div>` : '';

      return `
        <section class="chapter sps-chapter" id="${esc(kap.id)}">
          <header class="chapter-head">
            <div class="chapter-title-wrap">
              <h2>${fmt(kap.nazev, t)}</h2>
              <span class="period">${fmt(kap.podnazev, t)}</span>
            </div>
            <label class="done-toggle">
              <input type="checkbox" data-tech-done="${esc(kap.id)}"${isDone ? ' checked' : ''}>
              <span>Probráno</span>
            </label>
          </header>

          <div class="traits sps-def">
            <p>${fmt(kap.definice, t)}</p>
          </div>

          ${visualHtml}
          <div class="sps-items">${bodyHtml}</div>
          ${zasadyHtml}
          ${prosConsHtml}
          ${formulasHtml}
          ${maturitaHtml}
        </section>`;
    }

    function computeView() {
      return chaptersAll.filter((kap) => {
        if (state.dil !== 'vse' && String(kap.dil) !== state.dil) return false;
        if (state.undoneOnly && done.has(kap.id)) return false;
        if (state.tokens.length) {
          return state.tokens.every((t) => kap._search.includes(t));
        }
        return true;
      });
    }

    function render() {
      if (!cfg.chaptersEl) return;
      const list = computeView();
      cfg.chaptersEl.innerHTML = list.map(renderChapter).join('');

      const visibleIds = new Set(list.map((k) => k.id));
      cfg.navTree.querySelectorAll('li[data-tech-id]').forEach((li) => {
        li.hidden = !visibleIds.has(li.dataset.techId);
      });
      cfg.navTree.querySelectorAll('.nav-year').forEach((grp) => {
        grp.hidden = !grp.querySelector('li[data-tech-id]:not([hidden])');
      });

      cfg.emptyEl.hidden = list.length > 0;

      const filtered = state.dil !== 'vse' || state.undoneOnly || state.tokens.length > 0;
      if (filtered) {
        cfg.resultInfoEl.innerHTML = `<span>Zobrazeno <strong>${list.length}</strong> z ${chaptersAll.length} kapitol (${esc(cfg.shortName)}).</span> <button type="button" class="link-btn" data-tech-reset="1">Zrušit filtry</button>`;
        cfg.resultInfoEl.hidden = false;
      } else {
        cfg.resultInfoEl.hidden = true;
      }

      renderMathIn(cfg.chaptersEl);
      activeId = null;
      observe();
    }

    function setActive(id) {
      if (!id || id === activeId) return;
      activeId = id;
      cfg.navTree.querySelectorAll('.nav-link').forEach((a) => {
        const on = a.dataset.techId === id;
        a.classList.toggle('is-active', on);
        if (on) a.setAttribute('aria-current', 'location');
        else a.removeAttribute('aria-current');
      });
    }

    function observe() {
      if (observer) observer.disconnect();
      intersecting.clear();
      if (currentRoute !== cfg.route) return;
      const sections = Array.from(cfg.chaptersEl.querySelectorAll('.chapter'));
      if (!sections.length || !('IntersectionObserver' in window)) return;
      const top = els.topbar.offsetHeight + 12;
      observer = new IntersectionObserver((entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) intersecting.add(e.target.id);
          else intersecting.delete(e.target.id);
        });
        const first = sections.find((s) => intersecting.has(s.id));
        if (first) setActive(first.id);
      }, { rootMargin: `-${top}px 0px -60% 0px`, threshold: 0 });
      sections.forEach((s) => observer.observe(s));
    }

    function resetFilters() {
      state.dil = 'vse';
      state.undoneOnly = false;
      state.query = '';
      state.tokens = [];
      if (currentRoute === cfg.route) els.search.value = '';
      cfg.filtersEl.querySelectorAll(`.pill-group[${cfg.filterAttr}="dil"] .pill`).forEach((p) => {
        p.setAttribute('aria-pressed', String(p.dataset.value === 'vse'));
      });
      cfg.undoneBtn.setAttribute('aria-pressed', 'false');
      render();
    }

    function scrollToChapter(id, smooth) {
      let target = document.getElementById(id);
      if (!target) {
        resetFilters();
        target = document.getElementById(id);
      }
      if (!target) return;
      target.scrollIntoView({ behavior: smooth && !reducedMotion.matches ? 'smooth' : 'auto', block: 'start' });
      if (history.replaceState) history.replaceState(null, '', '#' + id);
      setActive(id);
    }

    function bind() {
      let searchTimer = null;
      els.search.addEventListener('input', () => {
        if (currentRoute !== cfg.route) return;
        clearTimeout(searchTimer);
        searchTimer = setTimeout(() => {
          state.query = els.search.value;
          state.tokens = norm(state.query).split(/\s+/).filter(Boolean);
          render();
        }, 90);
      });

      cfg.filtersEl.addEventListener('click', (e) => {
        const pill = e.target.closest('.pill');
        if (!pill) return;
        if (pill === cfg.undoneBtn) {
          state.undoneOnly = !state.undoneOnly;
          cfg.undoneBtn.setAttribute('aria-pressed', String(state.undoneOnly));
          render();
          return;
        }
        const grp = pill.closest(`.pill-group[${cfg.filterAttr}="dil"]`);
        if (!grp) return;
        state.dil = pill.dataset.value;
        grp.querySelectorAll('.pill').forEach((p) => {
          p.setAttribute('aria-pressed', String(p.dataset.value === state.dil));
        });
        render();
      });

      cfg.resultInfoEl.addEventListener('click', (e) => {
        if (e.target.closest('[data-tech-reset]')) resetFilters();
      });

      cfg.chaptersEl.addEventListener('change', (e) => {
        const chk = e.target.closest('input[data-tech-done]');
        if (chk) toggleDone(chk.dataset.techDone, chk.checked);
      });

      cfg.chaptersEl.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-tech-card]');
        if (btn) openTechModal(api, btn.dataset.techCard);
      });

      cfg.navTree.addEventListener('click', (e) => {
        const toggle = e.target.closest('.nav-year-toggle');
        if (toggle) {
          const expanded = toggle.getAttribute('aria-expanded') === 'true';
          toggle.setAttribute('aria-expanded', String(!expanded));
          const list = document.getElementById(toggle.getAttribute('aria-controls'));
          if (list) list.hidden = expanded;
          return;
        }
        const link = e.target.closest('.nav-link[data-tech-id]');
        if (link) {
          e.preventDefault();
          if (isMobile() && window.LIT_APP) window.LIT_APP.closeMenu();
          scrollToChapter(link.dataset.techId, true);
        }
      });
    }

    const api = {
      route: cfg.route,
      shortName: cfg.shortName,
      searchPlaceholder: cfg.searchPlaceholder,
      navTree: cfg.navTree,
      chaptersEl: cfg.chaptersEl,
      getStats,
      updateProgress,
      observe,
      render,
      scrollToChapter,
      hasChapter: (id) => chaptersAll.some((k) => k.id === id),
      getCard: (id) => maturitaMap.get(id),
      getNote: (id) => notes[id] || '',
      setNote: (id, val) => {
        const had = Boolean(notes[id] && notes[id].trim());
        const has = Boolean(val.trim());
        if (has) notes[id] = val;
        else delete notes[id];
        storage.set(cfg.keyNotes, JSON.stringify(notes));
        if (had !== has) render();
        return has;
      },
      onActivate: () => {
        els.search.placeholder = cfg.searchPlaceholder;
        els.search.value = state.query;
        updateProgress();
        renderMathIn(cfg.chaptersEl);
        observe();
      }
    };

    prepare();
    done = loadDone();
    notes = loadNotes();
    renderNav();
    render();
    bind();

    return api;
  }

  let spsCtrl = null;
  let eltCtrl = null;
  let autCtrl = null;

  /* --- Sdílený modál pro maturitní karty technických předmětů ------------ */

  function openTechModal(controller, cardId) {
    const info = controller.getCard(cardId);
    if (!info) return;
    activeModalContext = { controller, cardId };
    const { card, kap } = info;

    els.spsModalKicker.textContent = `${card.okruh} · ${kap.podnazev}`;
    els.spsModalTitle.textContent = card.nazev;

    const formulasMini = (kap.vzorce && kap.vzorce.length) ? `
      <div class="rozbor-row">
        <dt>Klíčové vzorce kapitoly</dt>
        <dd>
          <div class="sps-modal-formulas">
            ${kap.vzorce.map((v) => `
              <div class="sps-formula-card sps-formula-card-compact">
                <div class="sps-formula-name">${esc(v.nazev)}</div>
                <div class="sps-formula-math" data-latex="${esc(v.latex)}">${esc(v.latex)}</div>
              </div>`).join('')}
          </div>
        </dd>
      </div>` : '';

    els.spsModalBody.innerHTML = `
      <dl class="rozbor">
        <div class="rozbor-row">
          <dt>Shrnutí tématu</dt>
          <dd>${esc(card.shrnuti)}</dd>
        </div>
        <div class="rozbor-row">
          <dt>Osnova k ústní maturitě</dt>
          <dd><ol class="sps-osnova">${(card.osnova || []).map((o) => `<li>${fmt(o)}</li>`).join('')}</ol></dd>
        </div>
        ${card.tip ? `
        <div class="rozbor-row">
          <dt>Tip ke zkoušce</dt>
          <dd class="sps-tip-box">${fmt(card.tip)}</dd>
        </div>` : ''}
        ${formulasMini}
      </dl>`;

    renderMathIn(els.spsModalBody);

    els.spsNoteInput.value = controller.getNote(cardId);
    els.spsNoteSaved.textContent = '';

    if (typeof els.spsModal.showModal === 'function') els.spsModal.showModal();
    else els.spsModal.setAttribute('open', '');
    els.spsModal.scrollTop = 0;
    els.root.classList.add('modal-open');
  }

  function closeTechModal() {
    activeModalContext = null;
    if (typeof els.spsModal.close === 'function') els.spsModal.close();
    else els.spsModal.removeAttribute('open');
    els.root.classList.remove('modal-open');
  }

  /* --- Hub (Rozcestník předmětů) ----------------------------------------- */

  function renderHub() {
    if (!els.hubSubjects) return;
    const litStats = window.LIT_APP ? window.LIT_APP.getStats() : { done: 0, total: 0, listCount: 0, listValid: false };
    const spsStats = spsCtrl ? spsCtrl.getStats() : { done: 0, total: 0, maturitaCards: 0 };
    const eltStats = eltCtrl ? eltCtrl.getStats() : { done: 0, total: 0, maturitaCards: 0 };
    const autStats = autCtrl ? autCtrl.getStats() : { done: 0, total: 0, maturitaCards: 0 };

    const readySubjects = SUBJECTS.filter((s) => s.stav === 'ready' || s.stav === 'external');
    const secondarySubjects = SUBJECTS.filter((s) => s.stav === 'planned');

    if (els.hubSummary) {
      const internalCount = readySubjects.filter((s) => s.stav === 'ready').length;
      const extCount = readySubjects.filter((s) => s.stav === 'external').length;
      const parts = [`${internalCount} aktivní předměty`];
      if (extCount) parts.push(`${extCount} externí`);
      if (secondarySubjects.length) parts.push(`${secondarySubjects.length} připravujeme`);
      els.hubSummary.textContent = parts.join(' · ');
    }

    const renderCard = (subj) => {
      const isReady = subj.stav === 'ready';
      const isExternal = subj.stav === 'external' && subj.url;
      let statsHtml = '';

      if (subj.id === 'literatura') {
        const pct = litStats.total ? Math.round((litStats.done / litStats.total) * 100) : 0;
        statsHtml = `
          <div class="hub-card-stats">
            <div class="hub-stat-row">
              <span>Probrané kapitoly</span>
              <strong>${litStats.done} / ${litStats.total} (${pct} %)</strong>
            </div>
            <div class="hub-mini-bar"><div class="hub-mini-fill" style="width:${pct}%"></div></div>
            <div class="hub-stat-row hub-stat-secondary">
              <span>Maturitní seznam</span>
              <strong class="${litStats.listValid ? 'is-ok' : ''}">${litStats.listCount} / 20 knih${litStats.listValid ? ' ✓' : ''}</strong>
            </div>
          </div>`;
      } else if (subj.id === 'sps' || subj.id === 'elektrotechnika' || subj.id === 'automatizace') {
        const st = subj.id === 'sps' ? spsStats : (subj.id === 'elektrotechnika' ? eltStats : autStats);
        const pct = st.total ? Math.round((st.done / st.total) * 100) : 0;
        statsHtml = `
          <div class="hub-card-stats">
            <div class="hub-stat-row">
              <span>Probrané kapitoly</span>
              <strong>${st.done} / ${st.total} (${pct} %)</strong>
            </div>
            <div class="hub-mini-bar"><div class="hub-mini-fill" style="width:${pct}%"></div></div>
            <div class="hub-stat-row hub-stat-secondary">
              <span>Maturitní shrnutí a vzorce</span>
              <strong>${st.maturitaCards} karet · KaTeX</strong>
            </div>
          </div>`;
      }

      const iconHtml = `<div class="hub-card-icon" aria-hidden="true">${HUB_ICONS[subj.id] || ''}</div>`;

      if (isReady) {
        return `
          <article class="hub-card hub-card-ready" data-subject-id="${esc(subj.id)}" data-open-subject="${esc(subj.id)}" tabindex="0" role="button" aria-label="Otevřít předmět ${esc(subj.nazev)}">
            <div class="hub-card-head">
              ${iconHtml}
              <div class="hub-card-badges">
                <span class="hub-code">${esc(subj.zkratka)}</span>
                <span class="hub-badge hub-badge-ready">Aktivní</span>
              </div>
            </div>
            <h3 class="hub-card-title">${esc(subj.nazev)}</h3>
            <p class="hub-card-sub">${esc(subj.podnazev)}</p>
            <p class="hub-card-desc">${esc(subj.popis)}</p>
            ${statsHtml}
            <div class="hub-card-foot">
              <span class="hub-source">${esc(subj.zdroj)}</span>
              <span class="hub-cta">Otevřít →</span>
            </div>
          </article>`;
      }

      if (isExternal) {
        return `
          <a class="hub-card hub-card-ready hub-card-external" data-subject-id="${esc(subj.id)}" href="${esc(subj.url)}" target="_blank" rel="noopener noreferrer" aria-label="Otevřít externí web ${esc(subj.nazev)}">
            <div class="hub-card-head">
              ${iconHtml}
              <div class="hub-card-badges">
                <span class="hub-code">${esc(subj.zkratka)}</span>
                <span class="hub-badge hub-badge-ready">Externí web ↗</span>
              </div>
            </div>
            <h3 class="hub-card-title">${esc(subj.nazev)}</h3>
            <p class="hub-card-sub">${esc(subj.podnazev)}</p>
            <p class="hub-card-desc">${esc(subj.popis)}</p>
            <div class="hub-card-foot">
              <span class="hub-source">${esc(subj.zdroj)}</span>
              <span class="hub-cta">Přejít na web ↗</span>
            </div>
          </a>`;
      }

      return `
        <article class="hub-card hub-card-planned" data-subject-id="${esc(subj.id)}" aria-disabled="true">
          <div class="hub-card-head">
            <span class="hub-code">${esc(subj.zkratka)}</span>
            <span class="hub-badge hub-badge-planned">Připravuje se</span>
          </div>
          <h3 class="hub-card-title">${esc(subj.nazev)}</h3>
          <p class="hub-card-sub">${esc(subj.podnazev)}</p>
          <p class="hub-card-desc">${esc(subj.popis)}</p>
        </article>`;
    };

    els.hubSubjects.innerHTML = `
      <div class="hub-grid-ready" data-count="${readySubjects.length}">${readySubjects.map(renderCard).join('')}</div>
      ${secondarySubjects.length ? `<div class="hub-grid-planned" data-count="${secondarySubjects.length}">${secondarySubjects.map(renderCard).join('')}</div>` : ''}
    `;
  }

  /* --- Zpětná vazba (Feedback) ------------------------------------------- */

  function buildFeedbackPayload() {
    const subject = els.fbSubject.value;
    const type = fbCategory;
    const body = els.fbBody.value.trim();
    const author = els.fbAuthor.value.trim();

    const shortDesc = body.split(/\r?\n/)[0].slice(0, 64);
    const title = `[${subject}] ${type}${shortDesc ? ': ' + shortDesc : ''}`;

    const lines = [
      `**Předmět:** ${subject}`,
      `**Typ podnětu:** ${type}`,
      author ? `**Autor:** ${author}` : null,
      '',
      '**Popis:**',
      body || '(doplňte popis podnětu)',
      '',
      '---',
      `Odesláno z portálu SPŠ Mechatronika (${window.location.origin + window.location.pathname})`
    ].filter((l) => l !== null);

    const markdownBody = lines.join('\n');
    const issueUrl = `https://github.com/${GH_REPO}/issues/new?title=${encodeURIComponent(title)}&body=${encodeURIComponent(markdownBody)}`;

    const discordText = [
      '**Zpětná vazba – SPŠ Mechatronika**',
      `• **Předmět:** ${subject}`,
      `• **Typ:** ${type}`,
      author ? `• **Od:** ${author}` : null,
      `• **Popis:** ${body || '(doplňte popis)'}`
    ].filter(Boolean).join('\n');

    return { title, markdownBody, issueUrl, discordText };
  }

  function updateFeedbackPreview() {
    if (!els.fbPreviewText) return;
    els.fbPreviewText.textContent = buildFeedbackPayload().discordText;
  }

  async function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (e) { /* fallback */ }
    }
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    document.body.removeChild(ta);
    return ok;
  }

  /* --- Routing a přepínání pohledů --------------------------------------- */

  const ROUTE_HASH = {
    home: '#domu',
    literatura: '#cestina',
    sps: '#sps',
    elektrotechnika: '#elektrotechnika',
    automatizace: '#automatizace',
    feedback: '#zpetna-vazba'
  };

  function syncTopbarHeight() {
    if (!els.topbar) return;
    requestAnimationFrame(() => {
      const h = Math.ceil(els.topbar.getBoundingClientRect().height);
      if (h > 0) els.root.style.setProperty('--topbar-actual-h', h + 'px');
    });
  }

  function setRoute(route, opts = {}) {
    const valid = ['home', 'literatura', 'sps', 'elektrotechnika', 'automatizace', 'feedback'];
    const next = valid.includes(route) ? route : 'home';
    currentRoute = next;
    els.body.dataset.route = next;

    Object.entries(els.views).forEach(([key, sec]) => {
      if (sec) sec.hidden = key !== next;
    });

    els.portalNav.querySelectorAll('[data-nav-route]').forEach((btn) => {
      const active = btn.dataset.navRoute === next;
      btn.classList.toggle('is-active', active);
      if (active) btn.setAttribute('aria-current', 'page');
      else btn.removeAttribute('aria-current');
    });

    const hasSidebar = next === 'literatura' || next === 'sps' || next === 'elektrotechnika' || next === 'automatizace';
    els.searchWrap.hidden = !hasSidebar;
    els.progressWrap.hidden = !hasSidebar;
    els.menuToggle.hidden = !hasSidebar;
    els.litNavTree.hidden = next !== 'literatura';
    els.spsNavTree.hidden = next !== 'sps';
    els.eltNavTree.hidden = next !== 'elektrotechnika';
    els.autNavTree.hidden = next !== 'automatizace';

    if (els.sidebarTitle) {
      const titles = {
        literatura: 'Obsah · Čeština',
        sps: 'Obsah · SPS',
        elektrotechnika: 'Obsah · Elektrotechnika',
        automatizace: 'Obsah · Automatizace'
      };
      els.sidebarTitle.textContent = titles[next] || 'Obsah';
    }

    if (window.LIT_APP && typeof window.LIT_APP.closeMenu === 'function') {
      window.LIT_APP.closeMenu();
    }

    if (next === 'literatura') {
      els.search.placeholder = 'Hledat autora, dílo, směr…';
      if (window.LIT_APP) window.LIT_APP.onActivate();
    } else if (next === 'sps' && spsCtrl) {
      spsCtrl.onActivate();
    } else if (next === 'elektrotechnika' && eltCtrl) {
      eltCtrl.onActivate();
    } else if (next === 'automatizace' && autCtrl) {
      autCtrl.onActivate();
    } else if (next === 'home') {
      renderHub();
    } else if (next === 'feedback') {
      updateFeedbackPreview();
    }

    if (!opts.keepHash && history.replaceState) {
      history.replaceState(null, '', ROUTE_HASH[next]);
    }
    syncTopbarHeight();
    if (!opts.keepScroll) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }

  function resolveInitialRoute() {
    const params = new URLSearchParams(window.location.search);
    if (params.has('seznam')) {
      setRoute('literatura', { keepHash: true });
      return;
    }

    const rawHash = decodeURIComponent(window.location.hash.slice(1));
    if (!rawHash || rawHash === 'domu' || rawHash === 'obsah') {
      setRoute('home', { keepHash: !rawHash });
      return;
    }
    if (rawHash === 'cestina' || rawHash === 'literatura') {
      setRoute('literatura', { keepHash: true });
      return;
    }
    if (rawHash === 'sps') {
      setRoute('sps', { keepHash: true });
      return;
    }
    if (rawHash === 'elektrotechnika' || rawHash === 'elt') {
      setRoute('elektrotechnika', { keepHash: true });
      return;
    }
    if (rawHash === 'automatizace' || rawHash === 'aut') {
      setRoute('automatizace', { keepHash: true });
      return;
    }
    if (rawHash === 'zpetna-vazba' || rawHash === 'feedback') {
      setRoute('feedback', { keepHash: true });
      return;
    }
    if (spsCtrl && spsCtrl.hasChapter(rawHash)) {
      setRoute('sps', { keepHash: true, keepScroll: true });
      requestAnimationFrame(() => spsCtrl.scrollToChapter(rawHash, false));
      return;
    }
    if (eltCtrl && eltCtrl.hasChapter(rawHash)) {
      setRoute('elektrotechnika', { keepHash: true, keepScroll: true });
      requestAnimationFrame(() => eltCtrl.scrollToChapter(rawHash, false));
      return;
    }
    if (autCtrl && autCtrl.hasChapter(rawHash)) {
      setRoute('automatizace', { keepHash: true, keepScroll: true });
      requestAnimationFrame(() => autCtrl.scrollToChapter(rawHash, false));
      return;
    }
    if (window.LIT_APP && window.LIT_APP.hasChapter(rawHash)) {
      setRoute('literatura', { keepHash: true, keepScroll: true });
      window.LIT_APP.scrollToChapter(rawHash, false);
      return;
    }
    setRoute('home', { keepHash: true });
  }

  /* --- Globální události ------------------------------------------------- */

  function bindGlobalEvents() {
    document.addEventListener('click', (e) => {
      const navTrigger = e.target.closest('[data-nav-route]');
      if (navTrigger) {
        e.preventDefault();
        setRoute(navTrigger.dataset.navRoute);
        return;
      }
      const subjectCard = e.target.closest('[data-open-subject]');
      if (subjectCard) {
        setRoute(subjectCard.dataset.openSubject);
      }
    });

    els.hubSubjects.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        const card = e.target.closest('[data-open-subject]');
        if (card) {
          e.preventDefault();
          setRoute(card.dataset.openSubject);
        }
      }
    });

    window.addEventListener('hashchange', resolveInitialRoute);
    window.addEventListener('portal:stats-changed', () => {
      if (currentRoute === 'home') renderHub();
    });

    // Sdílený modál maturitních karet
    els.spsModalClose.addEventListener('click', closeTechModal);
    els.spsModal.addEventListener('click', (e) => {
      if (e.target === els.spsModal) closeTechModal();
    });
    els.spsModal.addEventListener('close', () => {
      activeModalContext = null;
      els.root.classList.remove('modal-open');
    });

    let noteTimer = null;
    els.spsNoteInput.addEventListener('input', () => {
      if (!activeModalContext) return;
      const { controller, cardId } = activeModalContext;
      const val = els.spsNoteInput.value;
      clearTimeout(noteTimer);
      noteTimer = setTimeout(() => {
        const has = controller.setNote(cardId, val);
        els.spsNoteSaved.textContent = has ? 'Uloženo' : 'Poznámka smazána';
      }, 220);
    });

    // Zpětná vazba (přepínač kategorií Bug / Nápad / Pochvala ve stylu STT)
    if (els.fbCatGroup) {
      els.fbCatGroup.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-fb-cat]');
        if (!btn) return;
        fbCategory = btn.dataset.fbCat;
        els.fbCatGroup.querySelectorAll('[data-fb-cat]').forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', String(active));
        });
        updateFeedbackPreview();
      });
    }

    ['change', 'input'].forEach((ev) => {
      els.fbForm.addEventListener(ev, () => {
        els.fbError.hidden = true;
        updateFeedbackPreview();
      });
    });

    let fbSentTimer = null;
    els.fbForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!els.fbBody.value.trim()) {
        els.fbError.textContent = 'Popiš prosím chybu, nápad nebo pochvalu.';
        els.fbError.hidden = false;
        els.fbBody.focus();
        return;
      }
      const { issueUrl } = buildFeedbackPayload();
      window.open(issueUrl, '_blank', 'noopener,noreferrer');
      els.fbBody.value = '';
      updateFeedbackPreview();
      if (els.fbSubmitBtn) {
        els.fbSubmitBtn.textContent = 'Odesláno, díky!';
        els.fbSubmitBtn.classList.add('is-sent');
        clearTimeout(fbSentTimer);
        fbSentTimer = setTimeout(() => {
          els.fbSubmitBtn.textContent = 'Odeslat';
          els.fbSubmitBtn.classList.remove('is-sent');
        }, 3000);
      }
      showToast('Otevírám předvyplněný GitHub Issue…');
    });

    els.fbCopyBtn.addEventListener('click', async () => {
      if (!els.fbBody.value.trim()) {
        els.fbError.textContent = 'Vyplňte prosím popis podnětu před zkopírováním.';
        els.fbError.hidden = false;
        els.fbBody.focus();
        return;
      }
      const ok = await copyText(buildFeedbackPayload().discordText);
      els.fbCopyStatus.textContent = ok
        ? '✓ Zpráva zkopírována do schránky!'
        : 'Nepodařilo se zkopírovat automaticky – použijte náhled níže.';
      showToast(ok ? 'Zpráva pro Discord zkopírována.' : 'Kopírování selhalo.', !ok);
      setTimeout(() => { els.fbCopyStatus.textContent = ''; }, 3500);
    });

    window.addEventListener('load', () => {
      syncTopbarHeight();
      if (spsCtrl) renderMathIn(spsCtrl.chaptersEl);
      if (eltCtrl) renderMathIn(eltCtrl.chaptersEl);
      if (autCtrl) renderMathIn(autCtrl.chaptersEl);
      if (els.spsModal.open) renderMathIn(els.spsModalBody);
    });

    window.addEventListener('resize', syncTopbarHeight, { passive: true });
    if (typeof ResizeObserver === 'function' && els.topbar) {
      new ResizeObserver(syncTopbarHeight).observe(els.topbar);
    }
  }

  /* --- Start ------------------------------------------------------------- */

  function init() {
    spsCtrl = createTechSubject({
      route: 'sps',
      shortName: 'SPS',
      data: window.SPS_DATA,
      keyDone: 'sps-mechatronika:sps-probrano',
      keyNotes: 'sps-mechatronika:sps-poznamky',
      navTree: els.spsNavTree,
      filtersEl: $('sps-filters'),
      filterAttr: 'data-sps-filter',
      undoneBtn: $('sps-undone-filter'),
      resultInfoEl: $('sps-result-info'),
      chaptersEl: $('sps-chapters'),
      emptyEl: $('sps-empty-state'),
      searchPlaceholder: 'Hledat v SPS (spoje, ložiska, vzorce…)'
    });

    eltCtrl = createTechSubject({
      route: 'elektrotechnika',
      shortName: 'ELT',
      data: window.ELEKTROTECHNIKA_DATA,
      keyDone: 'sps-mechatronika:elt-probrano',
      keyNotes: 'sps-mechatronika:elt-poznamky',
      navTree: els.eltNavTree,
      filtersEl: $('elt-filters'),
      filterAttr: 'data-elt-filter',
      undoneBtn: $('elt-undone-filter'),
      resultInfoEl: $('elt-result-info'),
      chaptersEl: $('elt-chapters'),
      emptyEl: $('elt-empty-state'),
      searchPlaceholder: 'Hledat v ELT (Ohm, RLC, transformátor…)'
    });

    autCtrl = createTechSubject({
      route: 'automatizace',
      shortName: 'AUT',
      data: window.AUTOMATIZACE_DATA,
      keyDone: 'sps-mechatronika:aut-probrano',
      keyNotes: 'sps-mechatronika:aut-poznamky',
      navTree: els.autNavTree,
      filtersEl: $('aut-filters'),
      filterAttr: 'data-aut-filter',
      undoneBtn: $('aut-undone-filter'),
      resultInfoEl: $('aut-result-info'),
      chaptersEl: $('aut-chapters'),
      emptyEl: $('aut-empty-state'),
      searchPlaceholder: 'Hledat v AUT (K-mapa, PLC, TON, S7-1200…)'
    });

    renderHub();
    updateFeedbackPreview();
    bindGlobalEvents();
    resolveInitialRoute();
  }

  init();
})();
