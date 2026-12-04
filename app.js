/* ==========================================================================
   Literatura SŠ – Přehled učiva
   Vanilla ES6+ bez závislostí. Data se načítají z ./data.js (window.LITERATURA_DATA).
   ========================================================================== */
'use strict';

(function () {
  const DATA = Array.isArray(window.LITERATURA_DATA) ? window.LITERATURA_DATA : [];
  const KEY_THEME = 'literatura-ss:tema';
  const KEY_VIEW = 'literatura-ss:vzhled';
  const KEY_DONE = 'literatura-ss:probrano';
  const KEY_LIST = 'literatura-ss:maturitni-seznam';
  const KEY_NOTES = 'literatura-ss:poznamky';
  const KEY_STUDENT = 'literatura-ss:student';

  const THEMES = ['dark', 'light', 'sepia'];
  const THEME_LABELS = { dark: 'Tmavý', light: 'Světlý', sepia: 'Sépie' };
  const THEME_COLORS = { dark: '#13110e', light: '#fbf8f3', sepia: '#f4efe6' };

  const VIEWS = ['default', 'compact', 'reading'];
  const VIEW_LABELS = { default: 'Výchozí', compact: 'Kompaktní', reading: 'Čtecí' };

  const OBLASTI = { ceska: 'Česká literatura', svetova: 'Světová literatura', teorie: 'Teorie' };
  const OKRUHY = {
    1: 'Okruh 1: Světová a česká literatura do konce 18. století',
    2: 'Okruh 2: Světová a česká literatura 19. století',
    3: 'Okruh 3: Světová literatura 20. a 21. století',
    4: 'Okruh 4: Česká literatura 20. a 21. století'
  };
  const FORMY = {
    proza: { label: 'Próza', tag: '' },
    poezie: { label: 'Poezie [P]', tag: '[P]' },
    drama: { label: 'Drama [D]', tag: '[D]' }
  };

  // Předvolby 20 knih (100 % splňují všech 7 kritérií SPŠ Sokolská 2026/2027)
  const PRESETS = {
    ctive: [
      ['Ezop', 'Bajky'],
      ['Molière', 'Lakomec'],
      ['William Shakespeare', 'Romeo a Julie'],
      ['Guy de Maupassant', 'Kulička'],
      ['Edgar Allan Poe', 'Havran'],
      ['Karel Havlíček Borovský', 'Král Lávra'],
      ['Karel Jaromír Erben', 'Kytice z pověstí národních'],
      ['Antoine de Saint-Exupéry', 'Malý princ'],
      ['George Orwell', 'Farma zvířat'],
      ['John Steinbeck', 'O myších a lidech'],
      ['Jean Giono', 'Muž, který sázel stromy'],
      ['Ernest Hemingway', 'Stařec a moře'],
      ['Franz Kafka', 'Proměna'],
      ['Viktor Dyk', 'Krysař'],
      ['Karel Čapek', 'R.U.R. (Rossum\'s Universal Robots)'],
      ['Václav Havel', 'Audience'],
      ['Bohumil Hrabal', 'Ostře sledované vlaky'],
      ['Ota Pavel', 'Smrt krásných srnců'],
      ['Ladislav Fuks', 'Spalovač mrtvol'],
      ['Karel Kryl', 'Kníška Karla Kryla']
    ],
    klasika: [
      ['Homér', 'Odyssea'],
      ['Sofoklés', 'Král Oidipus'],
      ['William Shakespeare', 'Hamlet'],
      ['Fjodor Michajlovič Dostojevskij', 'Zločin a trest'],
      ['Nikolaj Vasiljevič Gogol', 'Revizor'],
      ['Karel Hynek Mácha', 'Máj'],
      ['Jan Neruda', 'Povídky malostranské'],
      ['Erich Maria Remarque', 'Na západní frontě klid'],
      ['George Orwell', '1984'],
      ['Ray Bradbury', '451 stupňů Fahrenheita'],
      ['Francis Scott Fitzgerald', 'Velký Gatsby'],
      ['Romain Rolland', 'Petr a Lucie'],
      ['John Ronald Reuel Tolkien', 'Hobit aneb Cesta tam a zase zpátky'],
      ['Karel Čapek', 'Bílá nemoc'],
      ['Karel Čapek', 'Válka s mloky'],
      ['Jaroslav Hašek', 'Osudy dobrého vojáka Švejka za světové války'],
      ['Vladislav Vančura', 'Rozmarné léto'],
      ['Milan Kundera', 'Žert'],
      ['Jiří Wolker', 'Těžká hodina'],
      ['Kateřina Tučková', 'Žítkovské bohyně']
    ]
  };

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const $ = (id) => document.getElementById(id);

  const els = {
    root: document.documentElement,
    topbar: $('topbar'),
    sidebar: $('sidebar'),
    navTree: $('nav-tree'),
    backdrop: $('backdrop'),
    menuToggle: $('menu-toggle'),
    menuClose: $('menu-close'),
    search: $('search'),
    appearanceBtn: $('appearance-btn'),
    appearanceMenu: $('appearance-menu'),
    toolsBtn: $('tools-btn'),
    toolsMenu: $('tools-menu'),
    filterOblast: $('filter-oblast'),
    filterForma: $('filter-forma'),
    progressText: $('progress-text'),
    progressBar: $('progress-bar'),
    progressFill: $('progress-fill'),
    filters: $('filters'),
    maturitaFilter: $('maturita-filter'),
    undoneFilter: $('undone-filter'),
    openListBtn: $('open-list-btn'),
    openQuizBtn: $('open-quiz-btn'),
    openTimelineBtn: $('open-timeline-btn'),
    myListCount: $('my-list-count'),
    resultInfo: $('result-info'),
    chapters: $('chapters'),
    emptyState: $('empty-state'),
    modal: $('detail-modal'),
    modalKicker: $('modal-kicker'),
    modalTitle: $('modal-title'),
    modalGenre: $('modal-genre'),
    modalMaturitaMeta: $('modal-maturita-meta'),
    modalBody: $('modal-body'),
    modalNoteInput: $('modal-note-input'),
    noteSaved: $('note-saved'),
    modalClose: $('modal-close'),
    modalListToggle: $('modal-list-toggle'),
    modalLimitMsg: $('modal-limit-msg'),
    backToTop: $('back-to-top'),
    toast: $('toast'),
    listModal: $('list-modal'),
    listModalCount: $('list-modal-count'),
    listModalClose: $('list-modal-close'),
    listCopyBtn: $('list-copy-btn'),
    listShareBtn: $('list-share-btn'),
    listPrintBtn: $('list-print-btn'),
    listClearBtn: $('list-clear-btn'),
    studentName: $('student-name'),
    studentClass: $('student-class'),
    copyFeedback: $('copy-feedback'),
    criteriaList: $('criteria-list'),
    selectedWorks: $('selected-works'),
    quizModal: $('quiz-modal'),
    quizModalClose: $('quiz-modal-close'),
    quizSource: $('quiz-source'),
    quizMode: $('quiz-mode'),
    quizRestartBtn: $('quiz-restart-btn'),
    quizStatus: $('quiz-status'),
    quizStage: $('quiz-stage'),
    timelineModal: $('timeline-modal'),
    timelineModalClose: $('timeline-modal-close'),
    timelineBody: $('timeline-body'),
    printSheet: $('print-sheet'),
    themeMeta: document.querySelector('meta[name="theme-color"]')
  };

  const state = {
    rocnik: 'vse',
    oblast: 'vse',
    forma: 'vse',
    maturitaOnly: false,
    undoneOnly: false,
    query: '',
    tokens: []
  };

  const details = new Map();
  const maturitaOrder = [];
  const allChapters = [];
  const collapsedGroups = new Set();

  let done = new Set();
  let myList = [];
  let notes = {};
  let currentModalId = null;
  let observer = null;
  let activeId = null;
  const intersecting = new Set();

  // Stav kvízu / kartiček
  const quiz = {
    deck: [],
    index: 0,
    flipped: false,
    known: 0,
    retryIds: []
  };

  /* --- Pomocné funkce ---------------------------------------------------- */

  const storage = {
    get(key) {
      try { return window.localStorage.getItem(key); } catch (e) { return null; }
    },
    set(key, value) {
      try { window.localStorage.setItem(key, value); } catch (e) { /* ignorovat */ }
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

  function hl(text) {
    const src = String(text == null ? '' : text);
    if (!state.tokens.length || !src) return esc(src);

    let normalized = '';
    const map = [];
    for (let i = 0; i < src.length; i++) {
      const n = norm(src[i]);
      for (let k = 0; k < n.length; k++) {
        normalized += n[k];
        map.push(i);
      }
    }

    const ranges = [];
    state.tokens.forEach((token) => {
      let from = 0;
      let idx;
      while ((idx = normalized.indexOf(token, from)) !== -1) {
        ranges.push([map[idx], map[idx + token.length - 1] + 1]);
        from = idx + token.length;
      }
    });
    if (!ranges.length) return esc(src);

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
      out += esc(src.slice(pos, start)) + '<mark>' + esc(src.slice(start, end)) + '</mark>';
      pos = end;
    });
    return out + esc(src.slice(pos));
  }

  const itemsOf = (group) => group.autori || group.pojmy || [];

  function workText(d) {
    return norm([d.nazev, d.zanr, d.poznamka, d.maturita && d.maturita.preklad].filter(Boolean).join(' '));
  }

  function authorOwnText(item) {
    return norm([item.jmeno, item.nazev, item.zivot, item.popis, item.priklad].filter(Boolean).join(' '));
  }

  function slugKey(autor, dilo) {
    return norm(autor) + '::' + norm(dilo);
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = a[i];
      a[i] = a[j];
      a[j] = tmp;
    }
    return a;
  }

  /* --- Příprava dat ------------------------------------------------------ */

  function prepareData() {
    DATA.forEach((rocnik) => {
      rocnik.kapitoly.forEach((kap) => {
        kap.rocnik = rocnik.rocnik;
        allChapters.push(kap);
        kap._head = norm([kap.nazev, kap.obdobi].concat(kap.znaky || []).join(' '));
        kap.skupiny.forEach((sk, si) => {
          sk._key = kap.id + '::' + si;
          sk._text = norm([sk.nazev, sk.poznamka].filter(Boolean).join(' '));
          itemsOf(sk).forEach((item) => {
            item._ownText = authorOwnText(item);
            const worksParts = [];
            (item.dila || []).forEach((dilo) => {
              dilo._text = workText(dilo);
              worksParts.push(dilo._text);
              if (dilo.detail && dilo.maturita) {
                dilo._id = slugKey(item.jmeno, dilo.nazev);
                details.set(dilo._id, { dilo, autor: item, kapitola: kap });
                maturitaOrder.push(dilo._id);
              }
            });
            item._text = item._ownText + ' ' + worksParts.join(' ');
          });
        });
      });
    });

    if (els.maturitaFilter) {
      els.maturitaFilter.textContent = `Jen maturita (${details.size})`;
    }
  }

  function loadDone() {
    try {
      const parsed = JSON.parse(storage.get(KEY_DONE) || '[]');
      const ids = new Set(allChapters.map((k) => k.id));
      return new Set(Array.isArray(parsed) ? parsed.filter((id) => ids.has(id)) : []);
    } catch (e) {
      return new Set();
    }
  }

  function loadMyList() {
    try {
      const parsed = JSON.parse(storage.get(KEY_LIST) || '[]');
      if (!Array.isArray(parsed)) return [];
      const seen = new Set();
      return parsed.filter((id) => details.has(id) && !seen.has(id) && (seen.add(id), true)).slice(0, 20);
    } catch (e) {
      return [];
    }
  }

  function saveMyList() {
    storage.set(KEY_LIST, JSON.stringify(myList));
  }

  function loadNotes() {
    try {
      const parsed = JSON.parse(storage.get(KEY_NOTES) || '{}');
      return parsed && typeof parsed === 'object' ? parsed : {};
    } catch (e) {
      return {};
    }
  }

  function saveNotes() {
    storage.set(KEY_NOTES, JSON.stringify(notes));
  }

  function loadStudent() {
    try {
      const parsed = JSON.parse(storage.get(KEY_STUDENT) || '{}');
      if (parsed && typeof parsed === 'object') {
        if (parsed.name) els.studentName.value = parsed.name;
        if (parsed.cls) els.studentClass.value = parsed.cls;
      }
    } catch (e) { /* ignorovat */ }
  }

  function saveStudent() {
    storage.set(KEY_STUDENT, JSON.stringify({
      name: els.studentName.value.trim(),
      cls: els.studentClass.value.trim()
    }));
  }

  /* --- Filtrování -------------------------------------------------------- */

  function computeView() {
    const tokens = state.tokens;
    const chapters = [];
    let itemCount = 0;

    DATA.forEach((rocnik) => {
      if (state.rocnik !== 'vse' && String(rocnik.rocnik) !== state.rocnik) return;

      rocnik.kapitoly.forEach((kap) => {
        if (state.undoneOnly && done.has(kap.id)) return;

        const groups = kap.skupiny.filter((sk) => state.oblast === 'vse' || sk.oblast === state.oblast);
        if (!groups.length) return;

        const visibleGroups = [];
        groups.forEach((sk) => {
          if ((state.maturitaOnly || state.forma !== 'vse') && sk.pojmy) return;

          const items = itemsOf(sk);
          const filtered = [];

          items.forEach((item) => {
            if (sk.pojmy) {
              const hay = kap._head + ' ' + sk._text + ' ' + item._text;
              if (!tokens.length || tokens.every((t) => hay.includes(t))) {
                filtered.push({ item, dila: null });
              }
              return;
            }

            let dila = item.dila || [];
            if (state.maturitaOnly) {
              dila = dila.filter((d) => Boolean(d.maturita));
              if (!dila.length) return;
            }
            if (state.forma !== 'vse') {
              dila = dila.filter((d) => d.maturita && d.maturita.forma === state.forma);
              if (!dila.length) return;
            }

            if (tokens.length) {
              const nonWorkHay = kap._head + ' ' + sk._text + ' ' + item._ownText;
              const matchesAuthorOrContext = tokens.every((t) => nonWorkHay.includes(t));
              if (!matchesAuthorOrContext) {
                const matchedDila = dila.filter((d) => {
                  const hay = nonWorkHay + ' ' + d._text;
                  return tokens.every((t) => hay.includes(t));
                });
                if (!matchedDila.length) return;
                dila = matchedDila;
              }
            }

            filtered.push({ item, dila });
          });

          if (filtered.length) visibleGroups.push({ sk, entries: filtered });
          itemCount += filtered.length;
        });

        if (visibleGroups.length) chapters.push({ kap, groups: visibleGroups });
      });
    });

    return { chapters, itemCount };
  }

  /* --- Vykreslení -------------------------------------------------------- */

  function renderNav() {
    els.navTree.innerHTML = DATA.map((r) => `
      <div class="nav-year" data-rocnik="${r.rocnik}">
        <button type="button" class="nav-year-toggle" aria-expanded="true" aria-controls="nav-list-${r.rocnik}">
          <span class="nav-year-title">${r.rocnik}. ročník</span>
          <span class="nav-year-sub">${esc(r.nazev)}</span>
        </button>
        <ul class="nav-list" id="nav-list-${r.rocnik}">
          ${r.kapitoly.map((k) => `
            <li data-id="${esc(k.id)}">
              <a class="nav-link${done.has(k.id) ? ' is-done' : ''}" href="#${esc(k.id)}" data-id="${esc(k.id)}">${esc(k.nazev)}</a>
            </li>`).join('')}
        </ul>
      </div>`).join('');
  }

  function renderWork(d) {
    const isMat = Boolean(d._id && d.maturita);
    const inList = isMat && myList.includes(d._id);
    const hasNote = isMat && Boolean(notes[d._id] && notes[d._id].trim());
    const title = isMat
      ? `<button type="button" class="work-link" data-detail="${esc(d._id)}" aria-haspopup="dialog" title="Otevřít maturitní rozbor"><cite>${hl(d.nazev)}</cite></button>`
      : `<cite>${hl(d.nazev)}</cite>`;
    const formaTag = isMat && FORMY[d.maturita.forma] && FORMY[d.maturita.forma].tag
      ? ` <span class="work-form-tag" title="${esc(FORMY[d.maturita.forma].label)}">${esc(FORMY[d.maturita.forma].tag)}</span>`
      : '';
    const noteDot = hasNote ? ' <span class="work-note-dot" title="Obsahuje vlastní poznámku">✎</span>' : '';
    const genre = d.zanr ? ` <span class="work-genre">– ${hl(d.zanr)}</span>` : '';
    const note = d.poznamka ? ` <span class="work-note">(${hl(d.poznamka)})</span>` : '';
    const addBtn = isMat
      ? ` <button type="button" class="work-add${inList ? ' is-selected' : ''}" data-toggle-list="${esc(d._id)}" aria-pressed="${inList}">${inList ? '✓ V seznamu' : '+ Do seznamu'}</button>`
      : '';
    return `<li>${title}${formaTag}${noteDot}${genre}${note}${addBtn}</li>`;
  }

  function renderAuthor({ item, dila }) {
    const life = item.zivot ? `<span class="author-life">(${hl(item.zivot)})</span>` : '';
    const desc = item.popis ? `<p class="author-desc">${hl(item.popis)}</p>` : '';
    const works = dila && dila.length ? `<ul class="works">${dila.map(renderWork).join('')}</ul>` : '';
    return `<li class="author"><div class="author-head"><span class="author-name">${hl(item.jmeno)}</span>${life}</div>${desc}${works}</li>`;
  }

  function renderTerm({ item }) {
    const ex = item.priklad ? `<span class="term-example">Příklad: ${hl(item.priklad)}</span>` : '';
    return `<div class="term"><dt>${hl(item.nazev)}</dt><dd>${hl(item.popis)}${ex}</dd></div>`;
  }

  function renderGroup({ sk, entries }) {
    const collapsed = collapsedGroups.has(sk._key) && !state.tokens.length;
    const body = sk.pojmy
      ? `<dl class="terms">${entries.map(renderTerm).join('')}</dl>`
      : `<ul class="authors">${entries.map(renderAuthor).join('')}</ul>`;
    const note = sk.poznamka ? `<p class="group-note">${hl(sk.poznamka)}</p>` : '';
    return `
      <section class="group">
        <h3>
          <button type="button" class="group-toggle" data-group-key="${esc(sk._key)}" aria-expanded="${!collapsed}">
            <span class="group-toggle-left"><span class="group-caret" aria-hidden="true"></span><span class="group-toggle-name">${hl(sk.nazev)}</span></span>
            <span class="tag tag-${esc(sk.oblast)}">${esc(OBLASTI[sk.oblast] || '')}</span>
          </button>
        </h3>
        <div class="group-body"${collapsed ? ' hidden' : ''}>
          ${note}
          ${body}
        </div>
      </section>`;
  }

  function renderChapter({ kap, groups }) {
    const checked = done.has(kap.id) ? ' checked' : '';
    return `
      <section class="chapter" id="${esc(kap.id)}" aria-labelledby="${esc(kap.id)}-title">
        <header class="chapter-head">
          <div class="chapter-heading">
            <div class="chapter-meta">
              <span class="chapter-year">${kap.rocnik}. ročník</span>
              <span class="badge">${hl(kap.obdobi)}</span>
            </div>
            <h2 id="${esc(kap.id)}-title">${hl(kap.nazev)}</h2>
          </div>
          <label class="done-toggle">
            <input type="checkbox" data-done="${esc(kap.id)}"${checked}>
            <span>Probráno / Umím</span>
          </label>
        </header>
        <div class="traits">
          <h3 class="box-title">Charakteristika a znaky období</h3>
          <ul>${(kap.znaky || []).map((z) => `<li>${hl(z)}</li>`).join('')}</ul>
        </div>
        ${groups.map(renderGroup).join('')}
      </section>`;
  }

  function renderResultInfo(view) {
    const filtersActive = state.rocnik !== 'vse' || state.oblast !== 'vse' || state.forma !== 'vse' || state.maturitaOnly || state.undoneOnly;
    if (!state.tokens.length && !filtersActive) {
      els.resultInfo.hidden = true;
      els.resultInfo.innerHTML = '';
      return;
    }
    const parts = [];
    if (state.tokens.length) {
      parts.push(`<span>Hledání „${esc(state.query.trim())}“ – nalezené položky: <strong>${view.itemCount}</strong>, kapitoly: <strong>${view.chapters.length}</strong></span>`);
    } else if (state.maturitaOnly || state.forma !== 'vse') {
      const workCount = view.chapters.reduce((sum, ch) =>
        sum + ch.groups.reduce((gs, g) => gs + g.entries.reduce((es, e) => es + (e.dila ? e.dila.length : 0), 0), 0), 0);
      parts.push(`<span>Zobrazeno <strong>${workCount}</strong> děl v <strong>${view.chapters.length}</strong> kapitolách</span>`);
    } else {
      parts.push(`<span>Zobrazené kapitoly: <strong>${view.chapters.length}</strong> z ${allChapters.length}</span>`);
    }
    parts.push('<button type="button" class="link-btn" data-action="reset">Zrušit hledání a filtry</button>');
    els.resultInfo.innerHTML = parts.join('');
    els.resultInfo.hidden = false;
  }

  function render() {
    const view = computeView();
    els.chapters.innerHTML = view.chapters.map(renderChapter).join('');

    const visible = new Set(view.chapters.map((v) => v.kap.id));
    els.navTree.querySelectorAll('li[data-id]').forEach((li) => {
      li.hidden = !visible.has(li.dataset.id);
    });
    els.navTree.querySelectorAll('.nav-year').forEach((year) => {
      year.hidden = !year.querySelector('li[data-id]:not([hidden])');
    });

    els.emptyState.hidden = view.chapters.length > 0;
    renderResultInfo(view);
    activeId = null;
    observeChapters();
  }

  /* --- Pokrok ------------------------------------------------------------ */

  function updateProgress() {
    const total = allChapters.length;
    const count = done.size;
    const pct = total ? Math.round((count / total) * 100) : 0;
    if (document.body.dataset.route === 'literatura') {
      els.progressText.textContent = `Probráno: ${count} / ${total}`;
      els.progressFill.style.width = pct + '%';
      els.progressBar.setAttribute('aria-valuenow', String(pct));
      els.progressBar.setAttribute('aria-valuetext', `${count} z ${total} kapitol`);
    }
    window.dispatchEvent(new CustomEvent('portal:stats-changed'));
  }

  function toggleDone(id, value) {
    if (value) done.add(id);
    else done.delete(id);
    storage.set(KEY_DONE, JSON.stringify(Array.from(done)));
    const link = els.navTree.querySelector(`.nav-link[data-id="${CSS.escape(id)}"]`);
    if (link) link.classList.toggle('is-done', value);
    updateProgress();
    if (state.undoneOnly) render();
  }

  /* --- Sestavovač 20 maturitních knih ------------------------------------ */

  function evaluateList() {
    const entries = myList.map((id) => details.get(id)).filter(Boolean);
    const total = entries.length;
    const okruh = { 1: 0, 2: 0, 3: 0, 4: 0 };
    let o2Svet = 0;
    let o2Cesk = 0;
    const forma = { proza: 0, poezie: 0, drama: 0 };
    const byAuthor = new Map();

    entries.forEach(({ dilo, autor }) => {
      const m = dilo.maturita;
      okruh[m.okruh] = (okruh[m.okruh] || 0) + 1;
      if (m.okruh === 2) {
        if (m.oblast === 'svetova') o2Svet++;
        else if (m.oblast === 'ceska') o2Cesk++;
      }
      forma[m.forma] = (forma[m.forma] || 0) + 1;
      byAuthor.set(autor.jmeno, (byAuthor.get(autor.jmeno) || 0) + 1);
    });

    const overTwoAuthors = [];
    let authorsWithTwo = 0;
    byAuthor.forEach((cnt, name) => {
      if (cnt > 2) overTwoAuthors.push(`${name} (${cnt}×)`);
      if (cnt === 2) authorsWithTwo++;
    });

    const criteria = [
      {
        label: 'Celkem přesně 20 děl',
        value: `${total} / 20`,
        status: total === 20 ? 'ok' : (total > 20 ? 'err' : 'pending')
      },
      {
        label: 'Do konce 18. stol. (min. 2 díla)',
        value: `${okruh[1]} / 2`,
        status: okruh[1] >= 2 ? 'ok' : 'pending'
      },
      {
        label: '19. století (min. 3 díla, alespoň 1 světové a 1 české)',
        value: `${okruh[2]} / 3 (svět. ${o2Svet}, čes. ${o2Cesk})`,
        status: (okruh[2] >= 3 && o2Svet >= 1 && o2Cesk >= 1) ? 'ok' : 'pending'
      },
      {
        label: 'Světová 20. a 21. stol. (min. 4 díla)',
        value: `${okruh[3]} / 4`,
        status: okruh[3] >= 4 ? 'ok' : 'pending'
      },
      {
        label: 'Česká 20. a 21. stol. (min. 5 děl)',
        value: `${okruh[4]} / 5`,
        status: okruh[4] >= 5 ? 'ok' : 'pending'
      },
      {
        label: 'Formy: min. 2× próza, 2× poezie [P], 2× drama [D]',
        value: `Próza ${forma.proza}, [P] ${forma.poezie}, [D] ${forma.drama}`,
        status: (forma.proza >= 2 && forma.poezie >= 2 && forma.drama >= 2) ? 'ok' : 'pending'
      },
      {
        label: 'Max. 2 díla od jednoho autora a nejvýše 3 autoři se 2 díly',
        value: overTwoAuthors.length
          ? `Překročeno: ${overTwoAuthors.join(', ')}`
          : `Autoři se 2 díly: ${authorsWithTwo} / 3`,
        status: (overTwoAuthors.length > 0 || authorsWithTwo > 3) ? 'err' : 'ok'
      }
    ];

    const allValid = criteria.every((c) => c.status === 'ok');
    return { entries, criteria, allValid };
  }

  function updateListCounters() {
    const count = myList.length;
    els.myListCount.textContent = String(count);
    els.listModalCount.textContent = String(count);
    const { allValid } = evaluateList();
    els.openListBtn.classList.toggle('is-complete', allValid);
    els.openListBtn.classList.toggle('is-over', count > 20);
    window.dispatchEvent(new CustomEvent('portal:stats-changed'));
  }

  function syncWorkButtons(id) {
    const inList = myList.includes(id);
    els.chapters.querySelectorAll(`.work-add[data-toggle-list="${CSS.escape(id)}"]`).forEach((btn) => {
      btn.classList.toggle('is-selected', inList);
      btn.setAttribute('aria-pressed', String(inList));
      btn.textContent = inList ? '✓ V seznamu' : '+ Do seznamu';
    });
    if (currentModalId === id) {
      updateModalListButton(id);
      els.modalListToggle.classList.remove('is-limit-error');
      if (els.modalLimitMsg) {
        els.modalLimitMsg.hidden = true;
        els.modalLimitMsg.textContent = '';
      }
    }
  }

  function updateModalListButton(id) {
    const inList = myList.includes(id);
    els.modalListToggle.classList.toggle('is-selected', inList);
    els.modalListToggle.setAttribute('aria-pressed', String(inList));
    els.modalListToggle.textContent = inList ? '✓ V maturitním seznamu (odebrat)' : '+ Přidat do maturitního seznamu';
  }

  let toastTimer = null;
  let modalLimitTimer = null;

  function showToast(msg, isError) {
    if (!els.toast) return;
    els.toast.textContent = msg;
    els.toast.style.borderColor = isError ? 'var(--err)' : 'var(--accent)';
    els.toast.style.borderLeftColor = isError ? 'var(--err)' : 'var(--accent)';
    els.toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { els.toast.hidden = true; }, 3000);
  }

  function showLimitWarning(btn, msg) {
    if (btn) {
      btn.classList.add('is-limit-error');
      clearTimeout(btn._errTimer);
      btn._errTimer = setTimeout(() => btn.classList.remove('is-limit-error'), 3000);
    }

    if (els.modal.open && els.modalLimitMsg) {
      els.modalLimitMsg.textContent = msg;
      els.modalLimitMsg.hidden = false;
      clearTimeout(modalLimitTimer);
      modalLimitTimer = setTimeout(() => {
        els.modalLimitMsg.hidden = true;
        els.modalLimitMsg.textContent = '';
      }, 3000);
    } else {
      showToast(msg, true);
    }
  }

  function checkAddLimit(id) {
    if (myList.length >= 20) {
      return 'Už máte vybrané maximum (20 / 20 knih). Nejdřív nějakou knihu ze seznamu odeberte.';
    }
    const target = details.get(id);
    if (!target) return null;

    const targetAuthor = target.autor.jmeno;
    const byAuthor = new Map();
    const okruh = { 1: 0, 2: 0, 3: 0, 4: 0 };
    let o2Svet = 0;
    let o2Cesk = 0;
    const forma = { proza: 0, poezie: 0, drama: 0 };

    myList.forEach((existingId) => {
      const info = details.get(existingId);
      if (!info) return;
      const m = info.dilo.maturita;
      byAuthor.set(info.autor.jmeno, (byAuthor.get(info.autor.jmeno) || 0) + 1);
      okruh[m.okruh]++;
      if (m.okruh === 2) {
        if (m.oblast === 'svetova') o2Svet++;
        else if (m.oblast === 'ceska') o2Cesk++;
      }
      forma[m.forma]++;
    });

    const currentAuthorCount = byAuthor.get(targetAuthor) || 0;
    if (currentAuthorCount >= 2) {
      return `Od jednoho autora můžete vybrat maximálně 2 díla (${targetAuthor}: 2 / 2).`;
    }

    if (currentAuthorCount === 1) {
      let authorsWithTwo = 0;
      byAuthor.forEach((cnt) => { if (cnt >= 2) authorsWithTwo++; });
      if (authorsWithTwo >= 3) {
        return 'Nejvýše 3 autoři mohou mít v seznamu po 2 dílech (limit 3 / 3 je naplněn).';
      }
    }

    const tm = target.dilo.maturita;
    okruh[tm.okruh]++;
    if (tm.okruh === 2) {
      if (tm.oblast === 'svetova') o2Svet++;
      else if (tm.oblast === 'ceska') o2Cesk++;
    }
    forma[tm.forma]++;
    const remainingSlots = 20 - (myList.length + 1);

    const need1 = Math.max(0, 2 - okruh[1]);
    const need2 = Math.max(0, 3 - okruh[2], (o2Svet < 1 ? 1 : 0) + (o2Cesk < 1 ? 1 : 0));
    const need3 = Math.max(0, 4 - okruh[3]);
    const need4 = Math.max(0, 5 - okruh[4]);
    const totalOkruhNeed = need1 + need2 + need3 + need4;

    if (totalOkruhNeed > remainingSlots) {
      const missing = [];
      if (need1) missing.push(`do 18. stol. (${need1})`);
      if (need2) {
        const sub = [];
        if (o2Svet < 1) sub.push('svět.');
        if (o2Cesk < 1) sub.push('čes.');
        missing.push(`19. stol. (${need2}${sub.length ? ' – ' + sub.join(', ') : ''})`);
      }
      if (need3) missing.push(`svět. 20.–21. stol. (${need3})`);
      if (need4) missing.push(`čes. 20.–21. stol. (${need4})`);
      return `Nelze přidat – zbývající místa do 20 knih musíte nechat pro chybějící okruhy: ${missing.join(', ')}.`;
    }

    const needProza = Math.max(0, 2 - forma.proza);
    const needPoezie = Math.max(0, 2 - forma.poezie);
    const needDrama = Math.max(0, 2 - forma.drama);
    const totalFormNeed = needProza + needPoezie + needDrama;

    if (totalFormNeed > remainingSlots) {
      const missingF = [];
      if (needProza) missingF.push(`próza (${needProza})`);
      if (needPoezie) missingF.push(`poezie [P] (${needPoezie})`);
      if (needDrama) missingF.push(`drama [D] (${needDrama})`);
      return `Nelze přidat – zbývající místa do 20 knih musíte nechat pro chybějící formy: ${missingF.join(', ')}.`;
    }

    return null;
  }

  function toggleInMyList(id, triggerBtn) {
    if (!details.has(id)) return;
    const idx = myList.indexOf(id);
    if (idx === -1) {
      const limitErr = checkAddLimit(id);
      if (limitErr) {
        showLimitWarning(triggerBtn, limitErr);
        return;
      }
      myList.push(id);
    } else {
      myList.splice(idx, 1);
    }
    saveMyList();
    updateListCounters();
    syncWorkButtons(id);
    if (els.listModal.open) renderListModal();
  }

  function applyPreset(name) {
    const pairs = PRESETS[name];
    if (!pairs) return;
    const oldIds = myList.slice();
    const nextIds = pairs.map(([a, d]) => slugKey(a, d)).filter((id) => details.has(id));
    myList = nextIds;
    saveMyList();
    updateListCounters();
    new Set(oldIds.concat(nextIds)).forEach(syncWorkButtons);
    renderListModal();
    showCopyMsg(`Načtena šablona (${myList.length} / 20 knih).`);
  }

  function showCopyMsg(msg) {
    els.copyFeedback.textContent = msg;
    setTimeout(() => { if (els.copyFeedback.textContent === msg) els.copyFeedback.textContent = ''; }, 3000);
  }

  function renderListModal() {
    const { entries, criteria } = evaluateList();
    els.listModalCount.textContent = String(entries.length);

    els.criteriaList.innerHTML = criteria.map((c) => {
      const icon = c.status === 'ok' ? '✓' : (c.status === 'err' ? '!' : '–');
      return `<li class="crit crit-${c.status}"><span class="crit-icon" aria-hidden="true">${icon}</span><span class="crit-label">${esc(c.label)}</span><span class="crit-val">${esc(c.value)}</span></li>`;
    }).join('');

    if (!entries.length) {
      els.selectedWorks.innerHTML = '<p class="empty-list">Zatím jste nevybrali žádnou knihu. U děl ze seznamu SPŠ Sokolská klikněte na <code>+ Do seznamu</code>, nebo zkuste některou z předvoleb výše.</p>';
      return;
    }

    const byOkruh = { 1: [], 2: [], 3: [], 4: [] };
    entries.forEach((e) => byOkruh[e.dilo.maturita.okruh].push(e));

    els.selectedWorks.innerHTML = [1, 2, 3, 4]
      .filter((o) => byOkruh[o].length)
      .map((o) => `
        <div class="list-okruh">
          <h4 class="list-okruh-title">${esc(OKRUHY[o])} (${byOkruh[o].length})</h4>
          <ol class="list-items">
            ${byOkruh[o].map(({ dilo, autor }) => {
              const f = FORMY[dilo.maturita.forma];
              const preklad = dilo.maturita.preklad ? ` · překlad ${esc(dilo.maturita.preklad)}` : '';
              return `
                <li class="list-item">
                  <div class="list-item-info">
                    <span class="list-item-author">${esc(autor.jmeno)}:</span>
                    <button type="button" class="work-link" data-open-from-list="${esc(dilo._id)}"><cite>${esc(dilo.nazev)}</cite></button>
                    <span class="list-item-meta">${esc(f.label)}${preklad}</span>
                  </div>
                  <button type="button" class="list-remove" data-remove-list="${esc(dilo._id)}" aria-label="Odebrat ${esc(dilo.nazev)}">Odebrat</button>
                </li>`;
            }).join('')}
          </ol>
        </div>`).join('');
  }

  function buildPlainTextList() {
    const { entries } = evaluateList();
    const sName = els.studentName.value.trim();
    const sClass = els.studentClass.value.trim();
    const lines = [
      'Maturitní seznam literárních děl (SPŠ a VOŠ Brno, Sokolská, p. o. – 2026/2027)'
    ];
    if (sName || sClass) {
      lines.push(`Žák: ${sName || '—'} · Třída: ${sClass || '—'}`);
    }
    lines.push(`Počet děl: ${entries.length} / 20`, '');
    let n = 1;
    [1, 2, 3, 4].forEach((o) => {
      const group = entries.filter((e) => e.dilo.maturita.okruh === o);
      if (!group.length) return;
      lines.push(OKRUHY[o]);
      group.forEach(({ dilo, autor }) => {
        const f = FORMY[dilo.maturita.forma];
        const tag = f.tag ? ` ${f.tag}` : '';
        const preklad = dilo.maturita.preklad ? ` (překlad ${dilo.maturita.preklad})` : '';
        lines.push(`${n++}. ${autor.jmeno}: ${dilo.nazev}${tag}${preklad}`);
      });
      lines.push('');
    });
    return lines.join('\n').trim();
  }

  function copyToClipboard(text, successMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => showCopyMsg(successMsg)).catch(() => fallbackCopy(text, successMsg));
    } else {
      fallbackCopy(text, successMsg);
    }
  }

  function fallbackCopy(text, successMsg) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      showCopyMsg(successMsg);
    } catch (e) {
      showCopyMsg('Kopírování se nezdařilo.');
    }
    document.body.removeChild(ta);
  }

  function shareListUrl() {
    if (!myList.length) {
      showCopyMsg('Seznam je prázdný – nejdřív vyberte knihy.');
      return;
    }
    const indices = myList.map((id) => maturitaOrder.indexOf(id)).filter((i) => i >= 0);
    const code = indices.map((i) => i.toString(36)).join('.');
    const url = `${location.origin}${location.pathname}?seznam=${code}`;
    copyToClipboard(url, 'Odkaz na váš seznam zkopírován do schránky.');
  }

  function importListFromUrl() {
    const params = new URLSearchParams(location.search);
    const code = params.get('seznam');
    if (!code) return;
    const ids = [];
    const seen = new Set();
    code.split('.').forEach((part) => {
      const idx = parseInt(part, 36);
      if (!Number.isNaN(idx) && idx >= 0 && idx < maturitaOrder.length) {
        const id = maturitaOrder[idx];
        if (!seen.has(id)) {
          seen.add(id);
          ids.push(id);
        }
      }
    });
    if (!ids.length) return;
    myList = ids.slice(0, 20);
    saveMyList();
    if (history.replaceState) {
      history.replaceState(null, '', location.pathname + location.hash);
    }
    showToast(`Načten sdílený maturitní seznam (${myList.length} / 20 knih).`, false);
    requestAnimationFrame(() => openListModal());
  }

  function printMyList() {
    const { entries } = evaluateList();
    const sName = els.studentName.value.trim() || '__________________________';
    const sClass = els.studentClass.value.trim() || '________';
    const today = new Date().toLocaleDateString('cs-CZ');

    let n = 1;
    const tables = [1, 2, 3, 4].map((o) => {
      const group = entries.filter((e) => e.dilo.maturita.okruh === o);
      if (!group.length) return '';
      return `
        <h2>${esc(OKRUHY[o])}</h2>
        <table>
          <thead>
            <tr>
              <th style="width:36px">Č.</th>
              <th style="width:28%">Autor</th>
              <th>Název literárního díla</th>
              <th style="width:92px">Forma</th>
              <th style="width:18%">Překlad</th>
            </tr>
          </thead>
          <tbody>
            ${group.map(({ dilo, autor }) => {
              const f = FORMY[dilo.maturita.forma];
              return `
                <tr>
                  <td>${n++}.</td>
                  <td>${esc(autor.jmeno)}</td>
                  <td><em>${esc(dilo.nazev)}</em></td>
                  <td>${esc(f.label)}</td>
                  <td>${esc(dilo.maturita.preklad || '—')}</td>
                </tr>`;
            }).join('')}
          </tbody>
        </table>`;
    }).join('');

    els.printSheet.innerHTML = `
      <h1>Seznam literárních děl k maturitní zkoušce (2026/2027)</h1>
      <p class="ps-school">Střední průmyslová škola a Vyšší odborná škola Brno, Sokolská, příspěvková organizace</p>
      <div class="ps-student">
        <span><strong>Jméno a příjmení:</strong> ${esc(sName)}</span>
        <span><strong>Třída:</strong> ${esc(sClass)}</span>
        <span><strong>Vybráno děl:</strong> ${entries.length} / 20</span>
      </div>
      ${tables || '<p>Seznam je prázdný.</p>'}
      <div class="ps-sign">
        <span>Datum: ${esc(today)}</span>
        <span>Podpis žáka: ________________________</span>
      </div>`;

    document.body.classList.add('print-maturita-list');
    const cleanup = () => document.body.classList.remove('print-maturita-list');
    window.addEventListener('afterprint', cleanup, { once: true });
    window.print();
    setTimeout(cleanup, 1000);
  }

  /* --- Kartičky / Kvíz --------------------------------------------------- */

  function getQuizPool(source) {
    if (source === 'mylist') return myList.slice();
    if (source === 'all') return maturitaOrder.slice();
    const yr = Number(source);
    return maturitaOrder.filter((id) => {
      const info = details.get(id);
      return info && info.kapitola.rocnik === yr;
    });
  }

  function startQuiz(customIds) {
    const source = els.quizSource.value;
    const pool = Array.isArray(customIds) ? customIds : getQuizPool(source);
    quiz.deck = shuffle(pool);
    quiz.index = 0;
    quiz.flipped = false;
    quiz.known = 0;
    quiz.retryIds = [];
    renderQuiz();
  }

  function renderQuiz() {
    if (!quiz.deck.length) {
      els.quizStatus.innerHTML = '';
      els.quizStage.innerHTML = '<p class="empty-list">Pro zvolený okruh nejsou vybrány žádné knihy. Vyberte si díla do vlastního seznamu nebo přepněte zdroj na „Všech 114 děl SPŠ Sokolská“.</p>';
      return;
    }

    const total = quiz.deck.length;
    if (quiz.index >= total) {
      els.quizStatus.innerHTML = `<span>Dokončeno: ${total} / ${total}</span><span>Umím: ${quiz.known} · K opakování: ${quiz.retryIds.length}</span>`;
      const retryBtn = quiz.retryIds.length
        ? `<button type="button" class="btn quiz-btn-know" data-quiz-action="retry-missed">Procvičit jen neznámé (${quiz.retryIds.length})</button>`
        : '';
      els.quizStage.innerHTML = `
        <div class="quiz-summary">
          <h3>Opakování dokončeno</h3>
          <p>Správně jste znali <strong>${quiz.known}</strong> z <strong>${total}</strong> kartiček${quiz.retryIds.length ? `, k zopakování zbývá ${quiz.retryIds.length}` : ' – skvělá práce!'}.</p>
          <div class="quiz-summary-actions">
            ${retryBtn}
            <button type="button" class="btn" data-quiz-action="restart">Spustit znovu</button>
          </div>
        </div>`;
      return;
    }

    const id = quiz.deck[quiz.index];
    const info = details.get(id);
    const { dilo, autor, kapitola } = info;
    const mode = els.quizMode.value;
    const f = FORMY[dilo.maturita.forma];

    els.quizStatus.innerHTML = `<span>Karta <strong>${quiz.index + 1}</strong> / ${total}</span><span>Umím: ${quiz.known} · K opakování: ${quiz.retryIds.length}</span>`;

    const frontKicker = mode === 'title' ? 'Dílo ze seznamu SPŠ Sokolská' : 'Poznejte autora a název díla podle tématu';
    const frontText = mode === 'title' ? dilo.nazev : dilo.detail.tema;
    const answerHtml = quiz.flipped
      ? `
        <div class="quiz-answer">
          <div class="quiz-answer-main">${esc(autor.jmeno)} – <em>${esc(dilo.nazev)}</em></div>
          <div><strong>Období:</strong> ${kapitola.rocnik}. ročník · ${esc(kapitola.nazev)} (${esc(kapitola.obdobi)})</div>
          <div><strong>Druh a žánr:</strong> ${esc(f.label)} · ${esc(dilo.detail.druh)}</div>
          ${mode === 'title' ? `<div><strong>Téma a motivy:</strong> ${esc(dilo.detail.tema)}</div>` : ''}
          ${dilo.maturita.preklad ? `<div><strong>Překlad:</strong> ${esc(dilo.maturita.preklad)}</div>` : ''}
        </div>`
      : '<div class="quiz-card-hint">Klikněte na kartu nebo stiskněte <kbd>Mezerník</kbd> pro zobrazení odpovědi.</div>';

    els.quizStage.innerHTML = `
      <div class="quiz-card" data-quiz-action="flip" tabindex="0" role="button" aria-pressed="${quiz.flipped}">
        <div>
          <div class="quiz-card-kicker">${esc(frontKicker)}</div>
          <div class="quiz-card-prompt${mode === 'tema' ? ' is-quote' : ''}">${esc(frontText)}</div>
        </div>
        ${answerHtml}
      </div>
      <div class="quiz-actions">
        ${quiz.flipped
          ? `<button type="button" class="btn quiz-btn-know" data-quiz-action="know">Umím ✓ (1)</button>
             <button type="button" class="btn" data-quiz-action="again">Zopakovat ↻ (2)</button>
             <button type="button" class="btn" data-quiz-open-detail="${esc(id)}">Celý rozbor</button>`
          : `<button type="button" class="btn" data-quiz-action="flip">Otočit kartu (Mezerník)</button>`}
      </div>`;
  }

  function quizMark(knew) {
    if (!quiz.flipped || quiz.index >= quiz.deck.length) return;
    if (knew) quiz.known++;
    else quiz.retryIds.push(quiz.deck[quiz.index]);
    quiz.index++;
    quiz.flipped = false;
    renderQuiz();
  }

  function openQuizModal() {
    if (!myList.length && els.quizSource.value === 'mylist') {
      els.quizSource.value = 'all';
    } else if (myList.length && els.quizSource.value === 'all' && !quiz.deck.length) {
      els.quizSource.value = 'mylist';
    }
    startQuiz();
    openDialog(els.quizModal);
  }

  /* --- Časová osa -------------------------------------------------------- */

  function renderTimeline() {
    els.timelineBody.innerHTML = DATA.map((r) => {
      const items = r.kapitoly.filter((k) => k.id !== 'r1-teorie').map((kap) => {
        const svet = [];
        const cesk = [];
        kap.skupiny.forEach((sk) => {
          const names = (sk.autori || []).slice(0, 6).map((a) => a.jmeno);
          if (!names.length) return;
          if (sk.oblast === 'svetova') svet.push(...names);
          else if (sk.oblast === 'ceska') cesk.push(...names);
        });
        const both = svet.length && cesk.length;
        return `
          <article class="tl-item">
            <div class="tl-head">
              <button type="button" class="tl-link" data-tl-jump="${esc(kap.id)}">${esc(kap.nazev)}</button>
              <span class="badge">${esc(kap.obdobi)}</span>
            </div>
            <div class="tl-cols${both ? '' : ' tl-col-single'}">
              ${svet.length ? `<div class="tl-col"><div class="tl-col-title">Světová literatura</div><p>${esc(svet.slice(0, 8).join(', '))}${svet.length > 8 ? '…' : ''}</p></div>` : ''}
              ${cesk.length ? `<div class="tl-col"><div class="tl-col-title">Česká literatura</div><p>${esc(cesk.slice(0, 8).join(', '))}${cesk.length > 8 ? '…' : ''}</p></div>` : ''}
            </div>
          </article>`;
      }).join('');
      return `<div class="tl-year-heading">${r.rocnik}. ročník – ${esc(r.nazev)}</div>${items}`;
    }).join('');
  }

  function openTimelineModal() {
    if (!els.timelineBody.innerHTML) renderTimeline();
    openDialog(els.timelineModal);
  }

  /* --- Pomocné otevírání a zavírání dialogů ------------------------------ */

  function openDialog(dlg) {
    if (typeof dlg.showModal === 'function') dlg.showModal();
    else dlg.setAttribute('open', '');
    dlg.scrollTop = 0;
    els.root.classList.add('modal-open');
  }

  function closeDialog(dlg) {
    if (typeof dlg.close === 'function') dlg.close();
    else dlg.removeAttribute('open');
    const anyOpen = [els.modal, els.listModal, els.quizModal, els.timelineModal].some((d) => d && d.open);
    if (!anyOpen) els.root.classList.remove('modal-open');
  }

  function openListModal() {
    renderListModal();
    openDialog(els.listModal);
  }

  /* --- Aktivní kapitola (IntersectionObserver) --------------------------- */

  function setActive(id) {
    if (!id || id === activeId) return;
    activeId = id;
    els.navTree.querySelectorAll('.nav-link').forEach((a) => {
      const on = a.dataset.id === id;
      a.classList.toggle('is-active', on);
      if (on) {
        a.setAttribute('aria-current', 'location');
        keepInView(a);
      } else {
        a.removeAttribute('aria-current');
      }
    });
  }

  function keepInView(link) {
    const sb = els.sidebar;
    const r = link.getBoundingClientRect();
    const s = sb.getBoundingClientRect();
    if (r.top < s.top + 48 || r.bottom > s.bottom - 24) {
      sb.scrollTop += r.top - s.top - s.height / 3;
    }
  }

  function observeChapters() {
    if (observer) observer.disconnect();
    intersecting.clear();
    const sections = Array.from(els.chapters.querySelectorAll('.chapter'));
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

  function scrollToChapter(id, smooth) {
    const target = document.getElementById(id);
    if (!target) return;
    target.scrollIntoView({ behavior: smooth && !reducedMotion.matches ? 'smooth' : 'auto', block: 'start' });
    if (history.replaceState) history.replaceState(null, '', '#' + id);
    setActive(id);
  }

  /* --- Motiv a režim zobrazení ------------------------------------------- */

  function applyTheme(theme) {
    const t = THEMES.includes(theme) ? theme : 'dark';
    els.root.setAttribute('data-theme', t);
    if (els.themeMeta) els.themeMeta.setAttribute('content', THEME_COLORS[t]);
    if (els.appearanceMenu) {
      els.appearanceMenu.querySelectorAll('[data-set-theme]').forEach((b) => {
        b.classList.toggle('is-active', b.dataset.setTheme === t);
      });
    }
  }

  function applyView(view) {
    const v = VIEWS.includes(view) ? view : 'default';
    if (v === 'default') els.root.removeAttribute('data-view');
    else els.root.setAttribute('data-view', v);
    if (els.appearanceMenu) {
      els.appearanceMenu.querySelectorAll('[data-set-view]').forEach((b) => {
        b.classList.toggle('is-active', b.dataset.setView === v);
      });
    }
  }

  function closeAllDropdowns() {
    [
      [els.appearanceBtn, els.appearanceMenu],
      [els.toolsBtn, els.toolsMenu]
    ].forEach(([btn, menu]) => {
      if (btn) btn.setAttribute('aria-expanded', 'false');
      if (menu) menu.hidden = true;
    });
  }

  function toggleDropdown(btn, menu) {
    const willOpen = menu.hidden;
    closeAllDropdowns();
    if (willOpen) {
      menu.style.left = '';
      menu.style.right = '';
      menu.hidden = false;
      btn.setAttribute('aria-expanded', 'true');
      const r = menu.getBoundingClientRect();
      if (r.left < 8) {
        menu.style.left = '0';
        menu.style.right = 'auto';
      } else if (r.right > window.innerWidth - 8) {
        menu.style.right = '0';
        menu.style.left = 'auto';
      }
    }
  }

  /* --- Mobilní menu ------------------------------------------------------ */

  const isMobile = () => window.matchMedia('(max-width: 899px)').matches;

  function setMenu(open) {
    els.sidebar.classList.toggle('is-open', open);
    els.backdrop.hidden = !open;
    els.menuToggle.setAttribute('aria-expanded', String(open));
    els.root.classList.toggle('menu-open', open);
    if (open) {
      els.menuClose.focus();
      const active = els.navTree.querySelector('.nav-link.is-active');
      if (active) keepInView(active);
    } else if (isMobile()) {
      els.menuToggle.focus({ preventScroll: true });
    }
  }

  /* --- Modální okno rozboru díla ----------------------------------------- */

  function openDetail(id) {
    const info = details.get(id);
    if (!info) return;
    currentModalId = id;
    const { dilo, autor, kapitola } = info;
    const d = dilo.detail;
    const m = dilo.maturita;
    const rows = [
      ['Literární druh a žánr', d.druh],
      ['Téma a hlavní motivy', d.tema],
      ['Stručný děj / hlavní myšlenka', d.dej],
      ['Jazykové a kompoziční prostředky', d.prostredky]
    ].filter((row) => row[1]);

    els.modalKicker.textContent = `${autor.jmeno} · ${kapitola.rocnik}. ročník · ${kapitola.nazev}`;
    els.modalTitle.textContent = dilo.nazev;
    els.modalGenre.textContent = dilo.zanr || '';

    const metaPills = [];
    if (m) {
      metaPills.push(`<span class="meta-chip">${esc(OKRUHY[m.okruh])}</span>`);
      metaPills.push(`<span class="meta-chip meta-chip-accent">${esc(FORMY[m.forma].label)}</span>`);
      if (m.preklad) {
        metaPills.push(`<span class="meta-chip">Překlad: ${esc(m.preklad)}</span>`);
      }
    }
    els.modalMaturitaMeta.innerHTML = metaPills.join('');

    els.modalBody.innerHTML = `<dl class="rozbor">${rows.map(([t, v]) =>
      `<div class="rozbor-row"><dt>${esc(t)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>`;

    els.modalNoteInput.value = notes[id] || '';
    els.noteSaved.textContent = '';

    updateModalListButton(id);
    els.modalListToggle.classList.remove('is-limit-error');
    if (els.modalLimitMsg) {
      els.modalLimitMsg.hidden = true;
      els.modalLimitMsg.textContent = '';
    }

    openDialog(els.modal);
  }

  function closeDetail() {
    currentModalId = null;
    closeDialog(els.modal);
  }

  /* --- Události ---------------------------------------------------------- */

  let searchTimer = null;
  function onSearchInput() {
    if (document.body.dataset.route !== 'literatura') return;
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => {
      state.query = els.search.value;
      state.tokens = norm(state.query).split(/\s+/).filter(Boolean);
      render();
      const filtersTop = els.filters.getBoundingClientRect().top + window.scrollY - els.topbar.offsetHeight - 8;
      if (window.scrollY > filtersTop) window.scrollTo({ top: filtersTop, behavior: 'auto' });
    }, 90);
  }

  function setFilter(name, value) {
    state[name] = value;
    els.filters.querySelectorAll(`.pill-group[data-filter="${name}"] .pill`).forEach((p) => {
      p.setAttribute('aria-pressed', String(p.dataset.value === value));
    });
    if (name === 'oblast' && els.filterOblast) {
      els.filterOblast.value = value;
      els.filterOblast.classList.toggle('is-filtered', value !== 'vse');
    }
    if (name === 'forma' && els.filterForma) {
      els.filterForma.value = value;
      els.filterForma.classList.toggle('is-filtered', value !== 'vse');
    }
  }

  function resetAll() {
    els.search.value = '';
    state.query = '';
    state.tokens = [];
    state.maturitaOnly = false;
    state.undoneOnly = false;
    els.maturitaFilter.setAttribute('aria-pressed', 'false');
    els.undoneFilter.setAttribute('aria-pressed', 'false');
    setFilter('rocnik', 'vse');
    setFilter('oblast', 'vse');
    setFilter('forma', 'vse');
    render();
  }

  function focusSearch() {
    if (isMobile() && els.sidebar.classList.contains('is-open')) setMenu(false);
    els.search.focus();
    els.search.select();
  }

  function bindEvents() {
    els.search.addEventListener('input', onSearchInput);

    els.filters.addEventListener('click', (e) => {
      if (e.target.closest('#tools-btn')) {
        toggleDropdown(els.toolsBtn, els.toolsMenu);
        return;
      }
      const pill = e.target.closest('.pill');
      if (!pill) return;
      if (pill === els.maturitaFilter) {
        state.maturitaOnly = !state.maturitaOnly;
        els.maturitaFilter.setAttribute('aria-pressed', String(state.maturitaOnly));
        render();
        return;
      }
      if (pill === els.openListBtn) {
        closeAllDropdowns();
        openListModal();
        return;
      }
      const group = pill.closest('.pill-group[data-filter]');
      if (!group) return;
      setFilter(group.dataset.filter, pill.dataset.value);
      render();
    });

    els.filterOblast.addEventListener('change', () => {
      setFilter('oblast', els.filterOblast.value);
      render();
    });

    els.filterForma.addEventListener('change', () => {
      setFilter('forma', els.filterForma.value);
      render();
    });

    els.appearanceBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleDropdown(els.appearanceBtn, els.appearanceMenu);
    });

    els.appearanceMenu.addEventListener('click', (e) => {
      const themeBtn = e.target.closest('[data-set-theme]');
      if (themeBtn) {
        const next = themeBtn.dataset.setTheme;
        applyTheme(next);
        storage.set(KEY_THEME, next);
        return;
      }
      const viewBtn = e.target.closest('[data-set-view]');
      if (viewBtn) {
        const next = viewBtn.dataset.setView;
        applyView(next);
        storage.set(KEY_VIEW, next);
      }
    });

    els.toolsMenu.addEventListener('click', (e) => {
      if (e.target.closest('#open-quiz-btn')) {
        closeAllDropdowns();
        openQuizModal();
      } else if (e.target.closest('#open-timeline-btn')) {
        closeAllDropdowns();
        openTimelineModal();
      } else if (e.target.closest('#undone-filter')) {
        state.undoneOnly = !state.undoneOnly;
        els.undoneFilter.setAttribute('aria-pressed', String(state.undoneOnly));
        render();
      }
    });

    document.addEventListener('click', (e) => {
      if (!e.target.closest('.dropdown')) closeAllDropdowns();
    });

    els.resultInfo.addEventListener('click', (e) => {
      if (e.target.closest('[data-action="reset"]')) resetAll();
    });

    els.chapters.addEventListener('change', (e) => {
      const input = e.target.closest('input[data-done]');
      if (input) toggleDone(input.dataset.done, input.checked);
    });

    els.chapters.addEventListener('click', (e) => {
      const grpToggle = e.target.closest('.group-toggle[data-group-key]');
      if (grpToggle) {
        const key = grpToggle.dataset.groupKey;
        const expanded = grpToggle.getAttribute('aria-expanded') === 'true';
        grpToggle.setAttribute('aria-expanded', String(!expanded));
        if (expanded) collapsedGroups.add(key);
        else collapsedGroups.delete(key);
        const body = grpToggle.closest('.group').querySelector('.group-body');
        if (body) body.hidden = expanded;
        return;
      }
      const toggleBtn = e.target.closest('.work-add[data-toggle-list]');
      if (toggleBtn) {
        toggleInMyList(toggleBtn.dataset.toggleList, toggleBtn);
        return;
      }
      const link = e.target.closest('.work-link[data-detail]');
      if (link) openDetail(link.dataset.detail);
    });

    els.navTree.addEventListener('click', (e) => {
      const toggle = e.target.closest('.nav-year-toggle');
      if (toggle) {
        const expanded = toggle.getAttribute('aria-expanded') === 'true';
        toggle.setAttribute('aria-expanded', String(!expanded));
        const list = document.getElementById(toggle.getAttribute('aria-controls'));
        if (list) list.hidden = expanded;
        return;
      }
      const link = e.target.closest('.nav-link');
      if (link) {
        e.preventDefault();
        const id = link.dataset.id;
        if (isMobile()) setMenu(false);
        scrollToChapter(id, true);
      }
    });

    els.menuToggle.addEventListener('click', () => setMenu(!els.sidebar.classList.contains('is-open')));
    els.menuClose.addEventListener('click', () => setMenu(false));
    els.backdrop.addEventListener('click', () => setMenu(false));

    // Detail modal
    els.modalClose.addEventListener('click', closeDetail);
    els.modal.addEventListener('click', (e) => { if (e.target === els.modal) closeDetail(); });
    els.modal.addEventListener('close', () => {
      currentModalId = null;
      const anyOpen = [els.listModal, els.quizModal, els.timelineModal].some((d) => d && d.open);
      if (!anyOpen) els.root.classList.remove('modal-open');
    });
    els.modalListToggle.addEventListener('click', () => {
      if (currentModalId) toggleInMyList(currentModalId, els.modalListToggle);
    });

    let noteTimer = null;
    els.modalNoteInput.addEventListener('input', () => {
      if (!currentModalId) return;
      const id = currentModalId;
      const val = els.modalNoteInput.value;
      clearTimeout(noteTimer);
      noteTimer = setTimeout(() => {
        const had = Boolean(notes[id] && notes[id].trim());
        const has = Boolean(val.trim());
        if (has) notes[id] = val;
        else delete notes[id];
        saveNotes();
        els.noteSaved.textContent = has ? 'Uloženo' : 'Poznámka smazána';
        if (had !== has) render();
      }, 220);
    });

    // List modal
    els.listModalClose.addEventListener('click', () => closeDialog(els.listModal));
    els.listModal.addEventListener('click', (e) => { if (e.target === els.listModal) closeDialog(els.listModal); });
    els.listModal.addEventListener('close', () => closeDialog(els.listModal));

    els.studentName.addEventListener('input', saveStudent);
    els.studentClass.addEventListener('input', saveStudent);

    els.listModal.addEventListener('click', (e) => {
      const preset = e.target.closest('[data-preset]');
      if (preset) applyPreset(preset.dataset.preset);
    });

    els.selectedWorks.addEventListener('click', (e) => {
      const rem = e.target.closest('[data-remove-list]');
      if (rem) {
        toggleInMyList(rem.dataset.removeList);
        return;
      }
      const openLink = e.target.closest('[data-open-from-list]');
      if (openLink) {
        const id = openLink.dataset.openFromList;
        closeDialog(els.listModal);
        openDetail(id);
      }
    });

    els.listCopyBtn.addEventListener('click', () => copyToClipboard(buildPlainTextList(), 'Seznam zkopírován do schránky.'));
    els.listShareBtn.addEventListener('click', shareListUrl);
    els.listPrintBtn.addEventListener('click', printMyList);
    els.listClearBtn.addEventListener('click', () => {
      if (!myList.length) return;
      const oldIds = myList.slice();
      myList = [];
      saveMyList();
      updateListCounters();
      oldIds.forEach(syncWorkButtons);
      renderListModal();
    });

    // Quiz modal
    els.quizModalClose.addEventListener('click', () => closeDialog(els.quizModal));
    els.quizModal.addEventListener('click', (e) => { if (e.target === els.quizModal) closeDialog(els.quizModal); });
    els.quizModal.addEventListener('close', () => closeDialog(els.quizModal));
    els.quizSource.addEventListener('change', () => startQuiz());
    els.quizMode.addEventListener('change', () => { quiz.flipped = false; renderQuiz(); });
    els.quizRestartBtn.addEventListener('click', () => startQuiz());

    els.quizStage.addEventListener('click', (e) => {
      const detailBtn = e.target.closest('[data-quiz-open-detail]');
      if (detailBtn) {
        const id = detailBtn.dataset.quizOpenDetail;
        closeDialog(els.quizModal);
        openDetail(id);
        return;
      }
      const act = e.target.closest('[data-quiz-action]');
      if (!act) return;
      const a = act.dataset.quizAction;
      if (a === 'flip') {
        quiz.flipped = !quiz.flipped;
        renderQuiz();
      } else if (a === 'know') {
        quizMark(true);
      } else if (a === 'again') {
        quizMark(false);
      } else if (a === 'retry-missed') {
        startQuiz(quiz.retryIds.slice());
      } else if (a === 'restart') {
        startQuiz();
      }
    });

    // Timeline modal
    els.timelineModalClose.addEventListener('click', () => closeDialog(els.timelineModal));
    els.timelineModal.addEventListener('click', (e) => { if (e.target === els.timelineModal) closeDialog(els.timelineModal); });
    els.timelineModal.addEventListener('close', () => closeDialog(els.timelineModal));
    els.timelineBody.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-tl-jump]');
      if (!btn) return;
      const id = btn.dataset.tlJump;
      closeDialog(els.timelineModal);
      if (!document.getElementById(id)) resetAll();
      requestAnimationFrame(() => scrollToChapter(id, true));
    });

    // Klávesové zkratky
    document.addEventListener('keydown', (e) => {
      const t = e.target;
      const typing = t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT' || t.isContentEditable);
      const anyModalOpen = [els.modal, els.listModal, els.quizModal, els.timelineModal, $('sps-modal')].some((d) => d && d.open);

      if (els.quizModal.open && !typing) {
        if (e.code === 'Space' && quiz.index < quiz.deck.length) {
          e.preventDefault();
          quiz.flipped = !quiz.flipped;
          renderQuiz();
          return;
        }
        if (quiz.flipped && e.key === '1') {
          e.preventDefault();
          quizMark(true);
          return;
        }
        if (quiz.flipped && e.key === '2') {
          e.preventDefault();
          quizMark(false);
          return;
        }
      }

      if ((e.key === 'k' || e.key === 'K') && (e.ctrlKey || e.metaKey) && !e.altKey) {
        e.preventDefault();
        if (!anyModalOpen) focusSearch();
        return;
      }
      if (e.key === '/' && !typing && !e.ctrlKey && !e.metaKey && !e.altKey && !anyModalOpen) {
        e.preventDefault();
        focusSearch();
        return;
      }
      if (e.key === 'Escape') {
        closeAllDropdowns();
        if (els.sidebar.classList.contains('is-open')) {
          setMenu(false);
        } else if (t === els.search && els.search.value) {
          els.search.value = '';
          onSearchInput();
        }
      }
    });

    if (els.backToTop) {
      const updateBackToTop = () => {
        els.backToTop.hidden = window.scrollY < 420;
      };
      window.addEventListener('scroll', updateBackToTop, { passive: true });
      updateBackToTop();
      els.backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: reducedMotion.matches ? 'auto' : 'smooth' });
      });
    }

    let resizeTimer = null;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        if (!isMobile() && els.sidebar.classList.contains('is-open')) setMenu(false);
        observeChapters();
      }, 150);
    });
  }

  /* --- Start ------------------------------------------------------------- */

  function init() {
    applyTheme(storage.get(KEY_THEME) || 'light');
    applyView(storage.get(KEY_VIEW) || 'default');
    if (!DATA.length) {
      els.chapters.innerHTML = '<p class="empty-state">Data učiva se nepodařilo načíst (soubor data/literatura.js).</p>';
      return;
    }
    prepareData();
    done = loadDone();
    myList = loadMyList();
    notes = loadNotes();
    loadStudent();
    renderNav();
    render();
    updateProgress();
    updateListCounters();
    bindEvents();
    importListFromUrl();

    window.LIT_APP = {
      getStats() {
        return {
          done: done.size,
          total: allChapters.length,
          listCount: myList.length,
          listValid: evaluateList().allValid,
          maturitaWorks: maturitaOrder.length
        };
      },
      onActivate() {
        els.search.value = state.query;
        updateProgress();
        observeChapters();
      },
      hasChapter(id) {
        return allChapters.some((k) => k.id === id);
      },
      scrollToChapter(id, smooth) {
        if (!document.getElementById(id)) resetAll();
        requestAnimationFrame(() => scrollToChapter(id, smooth));
      },
      closeMenu() {
        setMenu(false);
      },
      showToast
    };
  }

  function registerServiceWorker() {
    if (!('serviceWorker' in navigator)) return;
    if (location.protocol !== 'https:' && location.hostname !== 'localhost' && location.hostname !== '127.0.0.1') return;
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => { /* SW registrace selhala */ });
    });
  }

  init();
  registerServiceWorker();
})();
