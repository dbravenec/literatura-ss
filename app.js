/* ==========================================================================
   Literatura SŠ – Přehled učiva
   Vanilla ES6+ bez závislostí. Data se načítají z ./data.js (window.LITERATURA_DATA).
   ========================================================================== */
'use strict';

(function () {
  const DATA = Array.isArray(window.LITERATURA_DATA) ? window.LITERATURA_DATA : [];
  const KEY_THEME = 'literatura-ss:tema';
  const KEY_DONE = 'literatura-ss:probrano';
  const OBLASTI = { ceska: 'Česká literatura', svetova: 'Světová literatura', teorie: 'Teorie' };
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
    resultInfo: $('result-info'),
    chapters: $('chapters'),
    emptyState: $('empty-state'),
    modal: $('detail-modal'),
    modalKicker: $('modal-kicker'),
    modalTitle: $('modal-title'),
    modalGenre: $('modal-genre'),
    modalBody: $('modal-body'),
    modalClose: $('modal-close'),
    themeMeta: document.querySelector('meta[name="theme-color"]')
  };

  const state = { rocnik: 'vse', oblast: 'vse', query: '', tokens: [] };
  const details = new Map();
  const allChapters = [];
  let done = new Set();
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

  /** Převede text na malá písmena bez diakritiky (pro vyhledávání). */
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

  /** Escapuje text a zvýrazní v něm hledané výrazy (nezávisle na diakritice). */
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

  function itemText(item) {
    const parts = [item.jmeno, item.nazev, item.zivot, item.popis, item.priklad];
    (item.dila || []).forEach((d) => parts.push(d.nazev, d.zanr, d.poznamka));
    return norm(parts.filter(Boolean).join(' '));
  }

  /* --- Příprava dat ------------------------------------------------------ */

  function prepareData() {
    DATA.forEach((rocnik) => {
      rocnik.kapitoly.forEach((kap) => {
        kap.rocnik = rocnik.rocnik;
        allChapters.push(kap);
        kap._head = norm([kap.nazev, kap.obdobi].concat(kap.znaky || []).join(' '));
        kap.skupiny.forEach((sk, si) => {
          sk._text = norm([sk.nazev, sk.poznamka].filter(Boolean).join(' '));
          itemsOf(sk).forEach((item, ai) => {
            item._text = itemText(item);
            (item.dila || []).forEach((dilo, di) => {
              if (dilo.detail) {
                dilo._id = kap.id + '-' + si + '-' + ai + '-' + di;
                details.set(dilo._id, { dilo, autor: item, kapitola: kap });
              }
            });
          });
        });
      });
    });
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
          const items = itemsOf(sk);
          const filtered = tokens.length
            ? items.filter((item) => {
                const hay = kap._head + ' ' + sk._text + ' ' + item._text;
                return tokens.every((t) => hay.includes(t));
              })
            : items;
          if (filtered.length) visibleGroups.push({ sk, items: filtered });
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
    const title = d._id
      ? `<button type="button" class="work-link" data-detail="${esc(d._id)}" aria-haspopup="dialog" title="Otevřít maturitní rozbor"><cite>${hl(d.nazev)}</cite></button>`
      : `<cite>${hl(d.nazev)}</cite>`;
    const genre = d.zanr ? ` <span class="work-genre">– ${hl(d.zanr)}</span>` : '';
    const note = d.poznamka ? ` <span class="work-note">(${hl(d.poznamka)})</span>` : '';
    return `<li>${title}${genre}${note}</li>`;
  }

  function renderAuthor(a) {
    const life = a.zivot ? `<span class="author-life">(${hl(a.zivot)})</span>` : '';
    const desc = a.popis ? `<p class="author-desc">${hl(a.popis)}</p>` : '';
    const works = a.dila && a.dila.length ? `<ul class="works">${a.dila.map(renderWork).join('')}</ul>` : '';
    return `<li class="author"><div class="author-head"><span class="author-name">${hl(a.jmeno)}</span>${life}</div>${desc}${works}</li>`;
  }

  function renderTerm(p) {
    const ex = p.priklad ? `<span class="term-example">Příklad: ${hl(p.priklad)}</span>` : '';
    return `<div class="term"><dt>${hl(p.nazev)}</dt><dd>${hl(p.popis)}${ex}</dd></div>`;
  }

  function renderGroup({ sk, items }) {
    const body = sk.pojmy
      ? `<dl class="terms">${items.map(renderTerm).join('')}</dl>`
      : `<ul class="authors">${items.map(renderAuthor).join('')}</ul>`;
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
    const filtersActive = state.rocnik !== 'vse' || state.oblast !== 'vse';
    if (!state.tokens.length && !filtersActive) {
      els.resultInfo.hidden = true;
      els.resultInfo.innerHTML = '';
      return;
    }
    const parts = [];
    if (state.tokens.length) {
      parts.push(`<span>Hledání „${esc(state.query.trim())}“ – nalezené položky: <strong>${view.itemCount}</strong>, kapitoly: <strong>${view.chapters.length}</strong></span>`);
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

  /* --- Modální okno ------------------------------------------------------ */

  function openDetail(id) {
    const info = details.get(id);
    if (!info) return;
    const { dilo, autor, kapitola } = info;
    const d = dilo.detail;
    const rows = [
      ['Literární druh a žánr', d.druh],
      ['Téma a hlavní motivy', d.tema],
      ['Stručný děj / hlavní myšlenka', d.dej],
      ['Jazykové a kompoziční prostředky', d.prostredky]
    ].filter((row) => row[1]);

    els.modalKicker.textContent = `${autor.jmeno} · ${kapitola.rocnik}. ročník · ${kapitola.nazev}`;
    els.modalTitle.textContent = dilo.nazev;
    els.modalGenre.textContent = dilo.zanr || '';
    els.modalBody.innerHTML = `<dl class="rozbor">${rows.map(([t, v]) =>
      `<div class="rozbor-row"><dt>${esc(t)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>`;

    if (typeof els.modal.showModal === 'function') els.modal.showModal();
    else els.modal.setAttribute('open', '');
    els.modal.scrollTop = 0;
    els.root.classList.add('modal-open');
  }

  function closeDetail() {
    if (typeof els.modal.close === 'function') els.modal.close();
    else {
      els.modal.removeAttribute('open');
      els.root.classList.remove('modal-open');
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
      const group = pill.closest('.pill-group');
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
    els.modal.addEventListener('click', (e) => {
      if (e.target === els.modal) closeDetail();
    });
    els.modal.addEventListener('close', () => els.root.classList.remove('modal-open'));

    document.addEventListener('keydown', (e) => {
      const t = e.target;
      const typing = t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT' || t.isContentEditable);

      if ((e.key === 'k' || e.key === 'K') && (e.ctrlKey || e.metaKey) && !e.altKey) {
        e.preventDefault();
        if (!els.modal.open) focusSearch();
        return;
      }
      if (e.key === '/' && !typing && !e.ctrlKey && !e.metaKey && !e.altKey && !els.modal.open) {
        e.preventDefault();
        focusSearch();
        return;
      }
      if (e.key === 'Escape') {
        if (els.modal.open) {
          if (!els.modal.showModal) closeDetail();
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
    renderNav();
    render();
    updateProgress();
    bindEvents();

    const hash = decodeURIComponent(location.hash.slice(1));
    if (hash && document.getElementById(hash)) {
      requestAnimationFrame(() => scrollToChapter(hash, false));
    }
  }

  init();
})();
