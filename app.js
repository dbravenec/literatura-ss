/* ==========================================================================
   Literatura SŠ – Přehled učiva
   Vanilla ES6+ bez závislostí. Data se načítají z ./data.js (window.LITERATURA_DATA).
   ========================================================================== */
'use strict';

(function () {
  const DATA = Array.isArray(window.LITERATURA_DATA) ? window.LITERATURA_DATA : [];
  const KEY_THEME = 'literatura-ss:tema';
  const KEY_DONE = 'literatura-ss:probrano';
  const KEY_LIST = 'literatura-ss:maturitni-seznam';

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
    themeToggle: $('theme-toggle'),
    progressText: $('progress-text'),
    progressBar: $('progress-bar'),
    progressFill: $('progress-fill'),
    filters: $('filters'),
    maturitaFilter: $('maturita-filter'),
    openListBtn: $('open-list-btn'),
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
    modalClose: $('modal-close'),
    modalListToggle: $('modal-list-toggle'),
    modalLimitMsg: $('modal-limit-msg'),
    toast: $('toast'),
    listModal: $('list-modal'),
    listModalCount: $('list-modal-count'),
    listModalClose: $('list-modal-close'),
    listCopyBtn: $('list-copy-btn'),
    listPrintBtn: $('list-print-btn'),
    listClearBtn: $('list-clear-btn'),
    copyFeedback: $('copy-feedback'),
    criteriaList: $('criteria-list'),
    selectedWorks: $('selected-works'),
    printSheet: $('print-sheet'),
    themeMeta: document.querySelector('meta[name="theme-color"]')
  };

  const state = { rocnik: 'vse', oblast: 'vse', maturitaOnly: false, query: '', tokens: [] };
  const details = new Map();
  const allChapters = [];
  let done = new Set();
  let myList = [];
  let currentModalId = null;
  let observer = null;
  let activeId = null;
  const intersecting = new Set();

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

  /* --- Příprava dat ------------------------------------------------------ */

  function prepareData() {
    DATA.forEach((rocnik) => {
      rocnik.kapitoly.forEach((kap) => {
        kap.rocnik = rocnik.rocnik;
        allChapters.push(kap);
        kap._head = norm([kap.nazev, kap.obdobi].concat(kap.znaky || []).join(' '));
        kap.skupiny.forEach((sk) => {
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
              }
            });
            item._text = item._ownText + ' ' + worksParts.join(' ');
          });
        });
      });
    });

    if (els.maturitaFilter) {
      els.maturitaFilter.textContent = `Pouze maturita SPŠ Sokolská (${details.size} děl)`;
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

  /* --- Filtrování -------------------------------------------------------- */

  function computeView() {
    const tokens = state.tokens;
    const chapters = [];
    let itemCount = 0;

    DATA.forEach((rocnik) => {
      if (state.rocnik !== 'vse' && String(rocnik.rocnik) !== state.rocnik) return;

      rocnik.kapitoly.forEach((kap) => {
        const groups = kap.skupiny.filter((sk) => state.oblast === 'vse' || sk.oblast === state.oblast);
        if (!groups.length) return;

        const visibleGroups = [];
        groups.forEach((sk) => {
          if (state.maturitaOnly && sk.pojmy) return;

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
    const title = isMat
      ? `<button type="button" class="work-link" data-detail="${esc(d._id)}" aria-haspopup="dialog" title="Otevřít maturitní rozbor"><cite>${hl(d.nazev)}</cite></button>`
      : `<cite>${hl(d.nazev)}</cite>`;
    const formaTag = isMat && FORMY[d.maturita.forma] && FORMY[d.maturita.forma].tag
      ? ` <span class="work-form-tag" title="${esc(FORMY[d.maturita.forma].label)}">${esc(FORMY[d.maturita.forma].tag)}</span>`
      : '';
    const genre = d.zanr ? ` <span class="work-genre">– ${hl(d.zanr)}</span>` : '';
    const note = d.poznamka ? ` <span class="work-note">(${hl(d.poznamka)})</span>` : '';
    const addBtn = isMat
      ? ` <button type="button" class="work-add${inList ? ' is-selected' : ''}" data-toggle-list="${esc(d._id)}" aria-pressed="${inList}">${inList ? '✓ V seznamu' : '+ Do seznamu'}</button>`
      : '';
    return `<li>${title}${formaTag}${genre}${note}${addBtn}</li>`;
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
    const body = sk.pojmy
      ? `<dl class="terms">${entries.map(renderTerm).join('')}</dl>`
      : `<ul class="authors">${entries.map(renderAuthor).join('')}</ul>`;
    const note = sk.poznamka ? `<p class="group-note">${hl(sk.poznamka)}</p>` : '';
    return `
      <section class="group">
        <h3 class="group-title"><span>${hl(sk.nazev)}</span><span class="tag tag-${esc(sk.oblast)}">${esc(OBLASTI[sk.oblast] || '')}</span></h3>
        ${note}
        ${body}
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
    const filtersActive = state.rocnik !== 'vse' || state.oblast !== 'vse' || state.maturitaOnly;
    if (!state.tokens.length && !filtersActive) {
      els.resultInfo.hidden = true;
      els.resultInfo.innerHTML = '';
      return;
    }
    const parts = [];
    if (state.tokens.length) {
      parts.push(`<span>Hledání „${esc(state.query.trim())}“ – nalezené položky: <strong>${view.itemCount}</strong>, kapitoly: <strong>${view.chapters.length}</strong></span>`);
    } else if (state.maturitaOnly) {
      const workCount = view.chapters.reduce((sum, ch) =>
        sum + ch.groups.reduce((gs, g) => gs + g.entries.reduce((es, e) => es + (e.dila ? e.dila.length : 0), 0), 0), 0);
      parts.push(`<span>Maturitní seznam SPŠ Sokolská – zobrazeno <strong>${workCount}</strong> děl v <strong>${view.chapters.length}</strong> kapitolách</span>`);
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
    els.progressText.textContent = `Probráno: ${count} / ${total}`;
    els.progressFill.style.width = pct + '%';
    els.progressBar.setAttribute('aria-valuenow', String(pct));
    els.progressBar.setAttribute('aria-valuetext', `${count} z ${total} kapitol`);
  }

  function toggleDone(id, value) {
    if (value) done.add(id);
    else done.delete(id);
    storage.set(KEY_DONE, JSON.stringify(Array.from(done)));
    const link = els.navTree.querySelector(`.nav-link[data-id="${CSS.escape(id)}"]`);
    if (link) link.classList.toggle('is-done', value);
    updateProgress();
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
    } else if (els.toast) {
      els.toast.textContent = msg;
      els.toast.hidden = false;
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => {
        els.toast.hidden = true;
      }, 3000);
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

    // Simulace stavu po přidání vybrané knihy:
    const tm = target.dilo.maturita;
    okruh[tm.okruh]++;
    if (tm.okruh === 2) {
      if (tm.oblast === 'svetova') o2Svet++;
      else if (tm.oblast === 'ceska') o2Cesk++;
    }
    forma[tm.forma]++;
    const remainingSlots = 20 - (myList.length + 1);

    // 1) Rezervace míst pro povinná minima okruhů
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

    // 2) Rezervace míst pro povinná minima literárních forem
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

  function renderListModal() {
    const { entries, criteria } = evaluateList();
    els.listModalCount.textContent = String(entries.length);

    els.criteriaList.innerHTML = criteria.map((c) => {
      const icon = c.status === 'ok' ? '✓' : (c.status === 'err' ? '!' : '–');
      return `<li class="crit crit-${c.status}"><span class="crit-icon" aria-hidden="true">${icon}</span><span class="crit-label">${esc(c.label)}</span><span class="crit-val">${esc(c.value)}</span></li>`;
    }).join('');

    if (!entries.length) {
      els.selectedWorks.innerHTML = '<p class="empty-list">Zatím jste nevybrali žádnou knihu. U děl ze seznamu SPŠ Sokolská klikněte na <code>+ Do seznamu</code> (nebo v detailu díla).</p>';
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
    const lines = [
      'Můj maturitní seznam literárních děl (SPŠ a VOŠ Brno, Sokolská, p. o. – 2026/2027)',
      `Počet děl: ${entries.length} / 20`,
      ''
    ];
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

  function copyListToClipboard() {
    const text = buildPlainTextList();
    const showMsg = (msg) => {
      els.copyFeedback.textContent = msg;
      setTimeout(() => { if (els.copyFeedback.textContent === msg) els.copyFeedback.textContent = ''; }, 2500);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => showMsg('Seznam zkopírován do schránky.')).catch(() => fallbackCopy(text, showMsg));
    } else {
      fallbackCopy(text, showMsg);
    }
  }

  function fallbackCopy(text, cb) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      cb('Seznam zkopírován do schránky.');
    } catch (e) {
      cb('Kopírování se nezdařilo.');
    }
    document.body.removeChild(ta);
  }

  function printMyList() {
    const { entries } = evaluateList();
    let n = 1;
    const sections = [1, 2, 3, 4].map((o) => {
      const group = entries.filter((e) => e.dilo.maturita.okruh === o);
      if (!group.length) return '';
      return `
        <h2>${esc(OKRUHY[o])}</h2>
        <ol start="${n}">
          ${group.map(({ dilo, autor }) => {
            n++;
            const f = FORMY[dilo.maturita.forma];
            const tag = f.tag ? ` <strong>${esc(f.tag)}</strong>` : '';
            const preklad = dilo.maturita.preklad ? ` <span class="ps-meta">(překlad ${esc(dilo.maturita.preklad)})</span>` : '';
            return `<li><strong>${esc(autor.jmeno)}:</strong> <em>${esc(dilo.nazev)}</em>${tag}${preklad}</li>`;
          }).join('')}
        </ol>`;
    }).join('');

    els.printSheet.innerHTML = `
      <h1>Maturitní seznam literárních děl</h1>
      <p class="ps-sub">SPŠ a VOŠ Brno, Sokolská, p. o. · 2026/2027 · Vybráno děl: ${entries.length} / 20</p>
      ${sections || '<p>Seznam je prázdný.</p>'}`;

    document.body.classList.add('print-maturita-list');
    const cleanup = () => document.body.classList.remove('print-maturita-list');
    window.addEventListener('afterprint', cleanup, { once: true });
    window.print();
    setTimeout(cleanup, 1000);
  }

  function openListModal() {
    renderListModal();
    if (typeof els.listModal.showModal === 'function') els.listModal.showModal();
    else els.listModal.setAttribute('open', '');
    els.listModal.scrollTop = 0;
    els.root.classList.add('modal-open');
  }

  function closeListModal() {
    if (typeof els.listModal.close === 'function') els.listModal.close();
    else {
      els.listModal.removeAttribute('open');
      if (!els.modal.open) els.root.classList.remove('modal-open');
    }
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

  /* --- Motiv ------------------------------------------------------------- */

  function applyTheme(theme) {
    const dark = theme !== 'light';
    els.root.setAttribute('data-theme', dark ? 'dark' : 'light');
    els.themeToggle.textContent = dark ? 'Světlý režim' : 'Tmavý režim';
    els.themeToggle.setAttribute('aria-label', dark ? 'Přepnout na světlý režim' : 'Přepnout na tmavý režim');
    if (els.themeMeta) els.themeMeta.setAttribute('content', dark ? '#111315' : '#f8f9fa');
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

    updateModalListButton(id);
    els.modalListToggle.classList.remove('is-limit-error');
    if (els.modalLimitMsg) {
      els.modalLimitMsg.hidden = true;
      els.modalLimitMsg.textContent = '';
    }

    if (typeof els.modal.showModal === 'function') els.modal.showModal();
    else els.modal.setAttribute('open', '');
    els.modal.scrollTop = 0;
    els.root.classList.add('modal-open');
  }

  function closeDetail() {
    currentModalId = null;
    if (typeof els.modal.close === 'function') els.modal.close();
    else {
      els.modal.removeAttribute('open');
      if (!els.listModal.open) els.root.classList.remove('modal-open');
    }
  }

  /* --- Události ---------------------------------------------------------- */

  let searchTimer = null;
  function onSearchInput() {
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
  }

  function resetAll() {
    els.search.value = '';
    state.query = '';
    state.tokens = [];
    state.maturitaOnly = false;
    els.maturitaFilter.setAttribute('aria-pressed', 'false');
    setFilter('rocnik', 'vse');
    setFilter('oblast', 'vse');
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
      const pill = e.target.closest('.pill');
      if (!pill) return;
      if (pill === els.maturitaFilter) {
        state.maturitaOnly = !state.maturitaOnly;
        els.maturitaFilter.setAttribute('aria-pressed', String(state.maturitaOnly));
        render();
        return;
      }
      if (pill === els.openListBtn) {
        openListModal();
        return;
      }
      const group = pill.closest('.pill-group[data-filter]');
      if (!group) return;
      setFilter(group.dataset.filter, pill.dataset.value);
      render();
    });

    els.resultInfo.addEventListener('click', (e) => {
      if (e.target.closest('[data-action="reset"]')) resetAll();
    });

    els.chapters.addEventListener('change', (e) => {
      const input = e.target.closest('input[data-done]');
      if (input) toggleDone(input.dataset.done, input.checked);
    });

    els.chapters.addEventListener('click', (e) => {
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

    els.themeToggle.addEventListener('click', () => {
      const next = els.root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      applyTheme(next);
      storage.set(KEY_THEME, next);
    });

    els.menuToggle.addEventListener('click', () => setMenu(!els.sidebar.classList.contains('is-open')));
    els.menuClose.addEventListener('click', () => setMenu(false));
    els.backdrop.addEventListener('click', () => setMenu(false));

    els.modalClose.addEventListener('click', closeDetail);
    els.modal.addEventListener('click', (e) => { if (e.target === els.modal) closeDetail(); });
    els.modal.addEventListener('close', () => {
      currentModalId = null;
      if (!els.listModal.open) els.root.classList.remove('modal-open');
    });
    els.modalListToggle.addEventListener('click', () => {
      if (currentModalId) toggleInMyList(currentModalId, els.modalListToggle);
    });

    els.listModalClose.addEventListener('click', closeListModal);
    els.listModal.addEventListener('click', (e) => { if (e.target === els.listModal) closeListModal(); });
    els.listModal.addEventListener('close', () => {
      if (!els.modal.open) els.root.classList.remove('modal-open');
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
        closeListModal();
        openDetail(id);
      }
    });

    els.listCopyBtn.addEventListener('click', copyListToClipboard);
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

    document.addEventListener('keydown', (e) => {
      const t = e.target;
      const typing = t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT' || t.isContentEditable);
      const anyModalOpen = els.modal.open || els.listModal.open;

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
        if (els.modal.open) {
          if (!els.modal.showModal) closeDetail();
          return;
        }
        if (els.listModal.open) {
          if (!els.listModal.showModal) closeListModal();
          return;
        }
        if (els.sidebar.classList.contains('is-open')) {
          setMenu(false);
        } else if (t === els.search && els.search.value) {
          els.search.value = '';
          onSearchInput();
        }
      }
    });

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
    applyTheme(storage.get(KEY_THEME) === 'light' ? 'light' : 'dark');
    if (!DATA.length) {
      els.chapters.innerHTML = '<p class="empty-state">Data učiva se nepodařilo načíst (soubor data.js).</p>';
      return;
    }
    prepareData();
    done = loadDone();
    myList = loadMyList();
    renderNav();
    render();
    updateProgress();
    updateListCounters();
    bindEvents();

    const hash = decodeURIComponent(location.hash.slice(1));
    if (hash && document.getElementById(hash)) {
      requestAnimationFrame(() => scrollToChapter(hash, false));
    }
  }

  init();
})();
