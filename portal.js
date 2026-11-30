/* ==========================================================================
   SPŠ Mechatronika – Studijní portál (Hub, SPS, KaTeX, Zpětná vazba)
   Vanilla ES6+ bez závislostí. Napojeno na ./data/index.js, ./data/sps.js a ./app.js.
   ========================================================================== */
'use strict';

(function () {
  const SUBJECTS = Array.isArray(window.PORTAL_SUBJECTS) ? window.PORTAL_SUBJECTS : [];
  const SPS_DATA = Array.isArray(window.SPS_DATA) ? window.SPS_DATA : [];

  const KEY_SPS_DONE = 'sps-mechatronika:sps-probrano';
  const KEY_SPS_NOTES = 'sps-mechatronika:sps-poznamky';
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
      feedback: $('view-feedback')
    },
    hubSubjects: $('hub-subjects'),
    hubSummary: $('hub-summary'),
    spsFilters: $('sps-filters'),
    spsUndoneFilter: $('sps-undone-filter'),
    spsResultInfo: $('sps-result-info'),
    spsChapters: $('sps-chapters'),
    spsEmptyState: $('sps-empty-state'),
    spsModal: $('sps-modal'),
    spsModalKicker: $('sps-modal-kicker'),
    spsModalTitle: $('sps-modal-title'),
    spsModalBody: $('sps-modal-body'),
    spsModalClose: $('sps-modal-close'),
    spsNoteInput: $('sps-note-input'),
    spsNoteSaved: $('sps-note-saved'),
    fbForm: $('feedback-form'),
    fbSubject: $('fb-subject'),
    fbType: $('fb-type'),
    fbBody: $('fb-body'),
    fbAuthor: $('fb-author'),
    fbError: $('fb-error'),
    fbCopyBtn: $('fb-copy-btn'),
    fbCopyStatus: $('fb-copy-status'),
    fbPreviewText: $('fb-preview-text')
  };

  const spsChaptersAll = [];
  const spsMaturitaMap = new Map();

  let currentRoute = 'home';
  let spsDone = new Set();
  let spsNotes = {};
  let currentSpsModalId = null;
  let spsObserver = null;
  let spsActiveId = null;
  const spsIntersecting = new Set();

  const spsState = {
    dil: 'vse',
    undoneOnly: false,
    query: '',
    tokens: []
  };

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

  /* --- Příprava dat SPS -------------------------------------------------- */

  function loadSpsDone() {
    try {
      const arr = JSON.parse(storage.get(KEY_SPS_DONE) || '[]');
      if (Array.isArray(arr)) return new Set(arr);
    } catch (e) { /* ignorovat */ }
    return new Set();
  }

  function loadSpsNotes() {
    try {
      const obj = JSON.parse(storage.get(KEY_SPS_NOTES) || '{}');
      if (obj && typeof obj === 'object') return obj;
    } catch (e) { /* ignorovat */ }
    return {};
  }

  function prepareSpsData() {
    SPS_DATA.forEach((dilObj) => {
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
        spsChaptersAll.push(kap);

        (kap.maturita || []).forEach((m) => {
          spsMaturitaMap.set(m.id, { card: m, kap });
        });
      });
    });
  }

  /* --- Pokrok SPS -------------------------------------------------------- */

  function getSpsStats() {
    return {
      done: spsDone.size,
      total: spsChaptersAll.length,
      maturitaCards: spsMaturitaMap.size
    };
  }

  function updateSpsProgress() {
    const { done, total } = getSpsStats();
    const pct = total ? Math.round((done / total) * 100) : 0;
    if (currentRoute === 'sps') {
      els.progressText.textContent = `Probráno: ${done} / ${total}`;
      els.progressFill.style.width = pct + '%';
      els.progressBar.setAttribute('aria-valuenow', String(pct));
      els.progressBar.setAttribute('aria-valuetext', `${done} z ${total} kapitol SPS`);
    }
    renderHub();
  }

  function toggleSpsDone(id, checked) {
    if (checked) spsDone.add(id);
    else spsDone.delete(id);
    storage.set(KEY_SPS_DONE, JSON.stringify(Array.from(spsDone)));
    const link = els.spsNavTree.querySelector(`.nav-link[data-sps-id="${CSS.escape(id)}"]`);
    if (link) link.classList.toggle('is-done', checked);
    updateSpsProgress();
    if (spsState.undoneOnly) renderSps();
  }

  /* --- Hub (Rozcestník předmětů) ----------------------------------------- */

  function renderHub() {
    if (!els.hubSubjects) return;
    const litStats = window.LIT_APP ? window.LIT_APP.getStats() : { done: 0, total: 0, listCount: 0, listValid: false, maturitaWorks: 0 };
    const spsStats = getSpsStats();
    const readySubjects = SUBJECTS.filter((s) => s.stav === 'ready');
    const plannedSubjects = SUBJECTS.filter((s) => s.stav !== 'ready');

    if (els.hubSummary) {
      els.hubSummary.textContent = `${readySubjects.length} aktivní předměty · ${plannedSubjects.length} připravujeme`;
    }

    const renderCard = (subj) => {
      const isReady = subj.stav === 'ready';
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
      } else if (subj.id === 'sps') {
        const pct = spsStats.total ? Math.round((spsStats.done / spsStats.total) * 100) : 0;
        statsHtml = `
          <div class="hub-card-stats">
            <div class="hub-stat-row">
              <span>Probrané kapitoly</span>
              <strong>${spsStats.done} / ${spsStats.total} (${pct} %)</strong>
            </div>
            <div class="hub-mini-bar"><div class="hub-mini-fill" style="width:${pct}%"></div></div>
            <div class="hub-stat-row hub-stat-secondary">
              <span>Maturitní shrnutí a vzorce</span>
              <strong>${spsStats.maturitaCards} karet · KaTeX</strong>
            </div>
          </div>`;
      }

      if (isReady) {
        return `
          <article class="hub-card hub-card-ready" data-open-subject="${esc(subj.id)}" tabindex="0" role="button" aria-label="Otevřít předmět ${esc(subj.nazev)}">
            <div class="hub-card-head">
              <span class="hub-code">${esc(subj.zkratka)}</span>
              <span class="hub-badge hub-badge-ready">Aktivní</span>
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

      return `
        <article class="hub-card hub-card-planned" aria-disabled="true">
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
      <div class="hub-grid-ready">${readySubjects.map(renderCard).join('')}</div>
      ${plannedSubjects.length ? `<div class="hub-grid-planned">${plannedSubjects.map(renderCard).join('')}</div>` : ''}
    `;
  }

  /* --- SPS: Navigace a vykreslování -------------------------------------- */

  function renderSpsNav() {
    if (!els.spsNavTree) return;
    els.spsNavTree.innerHTML = SPS_DATA.map((dilObj) => {
      const listId = `sps-nav-dil-${dilObj.dil}`;
      const items = dilObj.kapitoly.map((kap) => {
        const doneCls = spsDone.has(kap.id) ? ' is-done' : '';
        return `<li data-sps-id="${esc(kap.id)}"><a href="#${esc(kap.id)}" class="nav-link${doneCls}" data-sps-id="${esc(kap.id)}">${esc(kap.nazev)}</a></li>`;
      }).join('');
      return `
        <div class="nav-year" data-sps-dil="${dilObj.dil}">
          <button type="button" class="nav-year-toggle" aria-expanded="true" aria-controls="${listId}">
            <span>${esc(dilObj.nazev)}</span>
            <span class="chev" aria-hidden="true">▾</span>
          </button>
          <ul class="nav-list" id="${listId}">${items}</ul>
        </div>`;
    }).join('');
  }

  function renderSpsChapter(kap) {
    const isDone = spsDone.has(kap.id);
    const bodyHtml = (kap.body || []).map((b) => `
      <div class="sps-item">
        <div class="sps-item-title">${esc(b.nazev)}</div>
        <p class="sps-item-desc">${esc(b.popis)}</p>
      </div>`).join('');

    const zasadyHtml = (kap.zasady && kap.zasady.length) ? `
      <div class="sps-block">
        <h3 class="sps-block-title">Konstrukční zásady</h3>
        <ul class="sps-list">${kap.zasady.map((z) => `<li>${esc(z)}</li>`).join('')}</ul>
      </div>` : '';

    const prosConsHtml = ((kap.vyhody && kap.vyhody.length) || (kap.nevyhody && kap.nevyhody.length)) ? `
      <div class="sps-proscons">
        ${kap.vyhody && kap.vyhody.length ? `
          <div class="sps-pc-col sps-pc-pros">
            <h4>Výhody</h4>
            <ul>${kap.vyhody.map((v) => `<li>${esc(v)}</li>`).join('')}</ul>
          </div>` : ''}
        ${kap.nevyhody && kap.nevyhody.length ? `
          <div class="sps-pc-col sps-pc-cons">
            <h4>Nevýhody</h4>
            <ul>${kap.nevyhody.map((n) => `<li>${esc(n)}</li>`).join('')}</ul>
          </div>` : ''}
      </div>` : '';

    const formulasHtml = (kap.vzorce && kap.vzorce.length) ? `
      <div class="sps-block">
        <h3 class="sps-block-title">Důležité vzorce</h3>
        <div class="sps-formulas">
          ${kap.vzorce.map((v) => `
            <div class="sps-formula-card">
              <div class="sps-formula-name">${esc(v.nazev)}</div>
              <div class="sps-formula-math" data-latex="${esc(v.latex)}">${esc(v.latex)}</div>
              ${v.popis ? `<p class="sps-formula-desc">${esc(v.popis)}</p>` : ''}
            </div>`).join('')}
        </div>
      </div>` : '';

    const maturitaHtml = (kap.maturita && kap.maturita.length) ? `
      <div class="sps-maturita-row">
        <span class="sps-maturita-label">K ústní maturitě:</span>
        <div class="sps-maturita-btns">
          ${kap.maturita.map((m) => {
            const hasNote = Boolean(spsNotes[m.id] && spsNotes[m.id].trim());
            return `<button type="button" class="sps-maturita-btn" data-sps-card="${esc(m.id)}">
              <span>${esc(m.nazev)}</span>
              ${hasNote ? '<span class="note-dot" title="Obsahuje vlastní poznámku">●</span>' : ''}
            </button>`;
          }).join('')}
        </div>
      </div>` : '';

    return `
      <section class="chapter sps-chapter" id="${esc(kap.id)}">
        <header class="chapter-head">
          <div class="chapter-title-wrap">
            <h2>${esc(kap.nazev)}</h2>
            <span class="period">${esc(kap.podnazev)}</span>
          </div>
          <label class="done-toggle">
            <input type="checkbox" data-sps-done="${esc(kap.id)}"${isDone ? ' checked' : ''}>
            <span>Probráno</span>
          </label>
        </header>

        <div class="traits sps-def">
          <p>${esc(kap.definice)}</p>
        </div>

        <div class="sps-items">${bodyHtml}</div>
        ${zasadyHtml}
        ${prosConsHtml}
        ${formulasHtml}
        ${maturitaHtml}
      </section>`;
  }

  function computeSpsView() {
    return spsChaptersAll.filter((kap) => {
      if (spsState.dil !== 'vse' && String(kap.dil) !== spsState.dil) return false;
      if (spsState.undoneOnly && spsDone.has(kap.id)) return false;
      if (spsState.tokens.length) {
        return spsState.tokens.every((t) => kap._search.includes(t));
      }
      return true;
    });
  }

  function renderSps() {
    if (!els.spsChapters) return;
    const list = computeSpsView();
    els.spsChapters.innerHTML = list.map(renderSpsChapter).join('');

    const visibleIds = new Set(list.map((k) => k.id));
    els.spsNavTree.querySelectorAll('li[data-sps-id]').forEach((li) => {
      li.hidden = !visibleIds.has(li.dataset.spsId);
    });
    els.spsNavTree.querySelectorAll('.nav-year').forEach((grp) => {
      grp.hidden = !grp.querySelector('li[data-sps-id]:not([hidden])');
    });

    els.spsEmptyState.hidden = list.length > 0;

    const filtered = spsState.dil !== 'vse' || spsState.undoneOnly || spsState.tokens.length > 0;
    if (filtered) {
      els.spsResultInfo.innerHTML = `<span>Zobrazeno <strong>${list.length}</strong> z ${spsChaptersAll.length} kapitol SPS.</span> <button type="button" class="link-btn" data-sps-action="reset">Zrušit filtry</button>`;
      els.spsResultInfo.hidden = false;
    } else {
      els.spsResultInfo.hidden = true;
    }

    renderMathIn(els.spsChapters);
    spsActiveId = null;
    observeSpsChapters();
  }

  function setSpsActive(id) {
    if (!id || id === spsActiveId) return;
    spsActiveId = id;
    els.spsNavTree.querySelectorAll('.nav-link').forEach((a) => {
      const on = a.dataset.spsId === id;
      a.classList.toggle('is-active', on);
      if (on) a.setAttribute('aria-current', 'location');
      else a.removeAttribute('aria-current');
    });
  }

  function observeSpsChapters() {
    if (spsObserver) spsObserver.disconnect();
    spsIntersecting.clear();
    if (currentRoute !== 'sps') return;
    const sections = Array.from(els.spsChapters.querySelectorAll('.chapter'));
    if (!sections.length || !('IntersectionObserver' in window)) return;
    const top = els.topbar.offsetHeight + 12;
    spsObserver = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) spsIntersecting.add(e.target.id);
        else spsIntersecting.delete(e.target.id);
      });
      const first = sections.find((s) => spsIntersecting.has(s.id));
      if (first) setSpsActive(first.id);
    }, { rootMargin: `-${top}px 0px -60% 0px`, threshold: 0 });
    sections.forEach((s) => spsObserver.observe(s));
  }

  function scrollToSpsChapter(id, smooth) {
    let target = document.getElementById(id);
    if (!target) {
      resetSpsFilters();
      target = document.getElementById(id);
    }
    if (!target) return;
    target.scrollIntoView({ behavior: smooth && !reducedMotion.matches ? 'smooth' : 'auto', block: 'start' });
    if (history.replaceState) history.replaceState(null, '', '#' + id);
    setSpsActive(id);
  }

  function resetSpsFilters() {
    spsState.dil = 'vse';
    spsState.undoneOnly = false;
    spsState.query = '';
    spsState.tokens = [];
    if (currentRoute === 'sps') els.search.value = '';
    els.spsFilters.querySelectorAll('.pill-group[data-sps-filter="dil"] .pill').forEach((p) => {
      p.setAttribute('aria-pressed', String(p.dataset.value === 'vse'));
    });
    els.spsUndoneFilter.setAttribute('aria-pressed', 'false');
    renderSps();
  }

  /* --- Modální okno maturitní karty SPS ---------------------------------- */

  function openSpsModal(cardId) {
    const info = spsMaturitaMap.get(cardId);
    if (!info) return;
    currentSpsModalId = cardId;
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
          <dd><ol class="sps-osnova">${(card.osnova || []).map((o) => `<li>${esc(o)}</li>`).join('')}</ol></dd>
        </div>
        ${card.tip ? `
        <div class="rozbor-row">
          <dt>Tip ke zkoušce</dt>
          <dd class="sps-tip-box">${esc(card.tip)}</dd>
        </div>` : ''}
        ${formulasMini}
      </dl>`;

    renderMathIn(els.spsModalBody);

    els.spsNoteInput.value = spsNotes[cardId] || '';
    els.spsNoteSaved.textContent = '';

    if (typeof els.spsModal.showModal === 'function') els.spsModal.showModal();
    else els.spsModal.setAttribute('open', '');
    els.spsModal.scrollTop = 0;
    els.root.classList.add('modal-open');
  }

  function closeSpsModal() {
    currentSpsModalId = null;
    if (typeof els.spsModal.close === 'function') els.spsModal.close();
    else els.spsModal.removeAttribute('open');
    els.root.classList.remove('modal-open');
  }

  /* --- Zpětná vazba (Feedback) ------------------------------------------- */

  function buildFeedbackPayload() {
    const subject = els.fbSubject.value;
    const type = els.fbType.value;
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
      `---`,
      `Odesláno z portálu SPŠ Mechatronika (${window.location.origin + window.location.pathname})`
    ].filter((l) => l !== null);

    const markdownBody = lines.join('\n');
    const issueUrl = `https://github.com/${GH_REPO}/issues/new?title=${encodeURIComponent(title)}&body=${encodeURIComponent(markdownBody)}`;

    const discordText = [
      `**Zpětná vazba – SPŠ Mechatronika**`,
      `• **Předmět:** ${subject}`,
      `• **Typ:** ${type}`,
      author ? `• **Od:** ${author}` : null,
      `• **Popis:** ${body || '(doplňte popis)'}`
    ].filter(Boolean).join('\n');

    return { title, markdownBody, issueUrl, discordText };
  }

  function updateFeedbackPreview() {
    if (!els.fbPreviewText) return;
    const { discordText } = buildFeedbackPayload();
    els.fbPreviewText.textContent = discordText;
  }

  async function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (e) { /* fallback níže */ }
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
    feedback: '#zpetna-vazba'
  };

  function setRoute(route, opts = {}) {
    const valid = ['home', 'literatura', 'sps', 'feedback'];
    const next = valid.includes(route) ? route : 'home';
    currentRoute = next;
    els.body.dataset.route = next;

    Object.entries(els.views).forEach(([key, sec]) => {
      if (sec) sec.hidden = key !== next;
    });

    // Horní navigace
    els.portalNav.querySelectorAll('[data-nav-route]').forEach((btn) => {
      const active = btn.dataset.navRoute === next;
      btn.classList.toggle('is-active', active);
      if (active) btn.setAttribute('aria-current', 'page');
      else btn.removeAttribute('aria-current');
    });

    // Sidebar + search + progress podle aktivní sekce
    const hasSidebar = next === 'literatura' || next === 'sps';
    els.searchWrap.hidden = !hasSidebar;
    els.progressWrap.hidden = !hasSidebar;
    els.menuToggle.hidden = !hasSidebar;
    els.litNavTree.hidden = next !== 'literatura';
    els.spsNavTree.hidden = next !== 'sps';

    if (els.sidebarTitle) {
      els.sidebarTitle.textContent = next === 'sps' ? 'Obsah · SPS' : 'Obsah · Čeština';
    }

    if (window.LIT_APP && typeof window.LIT_APP.closeMenu === 'function') {
      window.LIT_APP.closeMenu();
    }

    if (next === 'literatura') {
      els.search.placeholder = 'Hledat autora, dílo, směr…';
      if (window.LIT_APP) window.LIT_APP.onActivate();
    } else if (next === 'sps') {
      els.search.placeholder = 'Hledat v SPS (spoje, ložiska, vzorce…)';
      els.search.value = spsState.query;
      updateSpsProgress();
      renderMathIn(els.spsChapters);
      observeSpsChapters();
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

  function syncTopbarHeight() {
    if (!els.topbar) return;
    requestAnimationFrame(() => {
      const h = Math.ceil(els.topbar.getBoundingClientRect().height);
      if (h > 0) els.root.style.setProperty('--topbar-actual-h', h + 'px');
    });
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
    if (rawHash === 'zpetna-vazba' || rawHash === 'feedback') {
      setRoute('feedback', { keepHash: true });
      return;
    }
    if (spsChaptersAll.some((k) => k.id === rawHash)) {
      setRoute('sps', { keepHash: true, keepScroll: true });
      requestAnimationFrame(() => scrollToSpsChapter(rawHash, false));
      return;
    }
    if (window.LIT_APP && window.LIT_APP.hasChapter(rawHash)) {
      setRoute('literatura', { keepHash: true, keepScroll: true });
      window.LIT_APP.scrollToChapter(rawHash, false);
      return;
    }
    setRoute('home', { keepHash: true });
  }

  /* --- Události ---------------------------------------------------------- */

  function bindEvents() {
    // Přepínání sekcí (topbar + tlačítka s data-nav-route)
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

    // Klávesnice pro karty v Hubu
    els.hubSubjects.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        const card = e.target.closest('[data-open-subject]');
        if (card) {
          e.preventDefault();
          setRoute(card.dataset.openSubject);
        }
      }
    });

    // Hashchange (zpět/vpřed v prohlížeči)
    window.addEventListener('hashchange', resolveInitialRoute);

    // Živá aktualizace statistik Hubu z Češtiny
    window.addEventListener('portal:stats-changed', () => {
      if (currentRoute === 'home') renderHub();
    });

    // Vyhledávání v SPS
    let spsSearchTimer = null;
    els.search.addEventListener('input', () => {
      if (currentRoute !== 'sps') return;
      clearTimeout(spsSearchTimer);
      spsSearchTimer = setTimeout(() => {
        spsState.query = els.search.value;
        spsState.tokens = norm(spsState.query).split(/\s+/).filter(Boolean);
        renderSps();
      }, 90);
    });

    // Filtry SPS
    els.spsFilters.addEventListener('click', (e) => {
      const pill = e.target.closest('.pill');
      if (!pill) return;
      if (pill === els.spsUndoneFilter) {
        spsState.undoneOnly = !spsState.undoneOnly;
        els.spsUndoneFilter.setAttribute('aria-pressed', String(spsState.undoneOnly));
        renderSps();
        return;
      }
      const grp = pill.closest('.pill-group[data-sps-filter="dil"]');
      if (!grp) return;
      spsState.dil = pill.dataset.value;
      grp.querySelectorAll('.pill').forEach((p) => {
        p.setAttribute('aria-pressed', String(p.dataset.value === spsState.dil));
      });
      renderSps();
    });

    els.spsResultInfo.addEventListener('click', (e) => {
      if (e.target.closest('[data-sps-action="reset"]')) resetSpsFilters();
    });

    // SPS kapitoly: checkbox probráno + maturitní karty
    els.spsChapters.addEventListener('change', (e) => {
      const chk = e.target.closest('input[data-sps-done]');
      if (chk) toggleSpsDone(chk.dataset.spsDone, chk.checked);
    });

    els.spsChapters.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-sps-card]');
      if (btn) openSpsModal(btn.dataset.spsCard);
    });

    // SPS sidebar
    els.spsNavTree.addEventListener('click', (e) => {
      const toggle = e.target.closest('.nav-year-toggle');
      if (toggle) {
        const expanded = toggle.getAttribute('aria-expanded') === 'true';
        toggle.setAttribute('aria-expanded', String(!expanded));
        const list = document.getElementById(toggle.getAttribute('aria-controls'));
        if (list) list.hidden = expanded;
        return;
      }
      const link = e.target.closest('.nav-link[data-sps-id]');
      if (link) {
        e.preventDefault();
        if (isMobile() && window.LIT_APP) window.LIT_APP.closeMenu();
        scrollToSpsChapter(link.dataset.spsId, true);
      }
    });

    // SPS modál
    els.spsModalClose.addEventListener('click', closeSpsModal);
    els.spsModal.addEventListener('click', (e) => {
      if (e.target === els.spsModal) closeSpsModal();
    });
    els.spsModal.addEventListener('close', () => {
      currentSpsModalId = null;
      els.root.classList.remove('modal-open');
    });

    let spsNoteTimer = null;
    els.spsNoteInput.addEventListener('input', () => {
      if (!currentSpsModalId) return;
      const id = currentSpsModalId;
      const val = els.spsNoteInput.value;
      clearTimeout(spsNoteTimer);
      spsNoteTimer = setTimeout(() => {
        const had = Boolean(spsNotes[id] && spsNotes[id].trim());
        const has = Boolean(val.trim());
        if (has) spsNotes[id] = val;
        else delete spsNotes[id];
        storage.set(KEY_SPS_NOTES, JSON.stringify(spsNotes));
        els.spsNoteSaved.textContent = has ? 'Uloženo' : 'Poznámka smazána';
        if (had !== has) renderSps();
      }, 220);
    });

    // Zpětná vazba
    ['change', 'input'].forEach((ev) => {
      els.fbForm.addEventListener(ev, () => {
        els.fbError.hidden = true;
        updateFeedbackPreview();
      });
    });

    els.fbForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!els.fbBody.value.trim()) {
        els.fbError.textContent = 'Vyplňte prosím popis podnětu.';
        els.fbError.hidden = false;
        els.fbBody.focus();
        return;
      }
      const { issueUrl } = buildFeedbackPayload();
      window.open(issueUrl, '_blank', 'noopener,noreferrer');
      showToast('Otevírám předvyplněný GitHub Issue…');
    });

    els.fbCopyBtn.addEventListener('click', async () => {
      if (!els.fbBody.value.trim()) {
        els.fbError.textContent = 'Vyplňte prosím popis podnětu před zkopírováním.';
        els.fbError.hidden = false;
        els.fbBody.focus();
        return;
      }
      const { discordText } = buildFeedbackPayload();
      const ok = await copyText(discordText);
      els.fbCopyStatus.textContent = ok
        ? '✓ Zpráva zkopírována do schránky!'
        : 'Nepodařilo se zkopírovat automaticky – použijte náhled níže.';
      showToast(ok ? 'Zpráva pro Discord zkopírována.' : 'Kopírování selhalo.', !ok);
      setTimeout(() => { els.fbCopyStatus.textContent = ''; }, 3500);
    });

    // Jakmile se dočte deferred KaTeX, přerenderujeme vzorce
    window.addEventListener('load', () => {
      syncTopbarHeight();
      renderMathIn(els.spsChapters);
      if (els.spsModal.open) renderMathIn(els.spsModalBody);
    });

    window.addEventListener('resize', syncTopbarHeight, { passive: true });
    if (typeof ResizeObserver === 'function' && els.topbar) {
      new ResizeObserver(syncTopbarHeight).observe(els.topbar);
    }
  }

  /* --- Start ------------------------------------------------------------- */

  function init() {
    prepareSpsData();
    spsDone = loadSpsDone();
    spsNotes = loadSpsNotes();
    renderSpsNav();
    renderSps();
    renderHub();
    updateFeedbackPreview();
    bindEvents();
    resolveInitialRoute();
  }

  init();
})();
