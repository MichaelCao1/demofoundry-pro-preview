const PAGE_SIZE = 30;

const state = {
  catalog: null,
  filtered: [],
  page: 1,
  search: '',
  industry: '',
  style: '',
  theme: '',
  sort: 'featured',
  activeDemoKey: null,
  viewport: 'desktop',
};

const VIEWPORTS = {
  desktop: { width: 1440, height: 900, label: '1440px' },
  tablet: { width: 768, height: 1024, label: '768px' },
  mobile: { width: 390, height: 844, label: '390px' },
};

function el(tag, attrs = {}, children = []) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v === undefined || v === null || v === false) continue;
    if (k === 'class') node.className = v;
    else if (k === 'text') node.textContent = v;
    else if (k.startsWith('on') && typeof v === 'function') {
      node.addEventListener(k.slice(2).toLowerCase(), v);
    } else if (k === 'style' && typeof v === 'object') {
      Object.assign(node.style, v);
    } else {
      node.setAttribute(k, v === true ? '' : String(v));
    }
  }
  for (const child of Array.isArray(children) ? children : [children]) {
    if (child === null || child === undefined || child === false) continue;
    node.appendChild(typeof child === 'string' ? document.createTextNode(child) : child);
  }
  return node;
}

function initEmbedMode() {
  const params = new URLSearchParams(window.location.search);
  if (params.get('embed') === '1' || window.self !== window.top) {
    document.body.classList.add('is-embed');
  }
}

/* Progressive light-dismiss fallback only where native <dialog closedby="any"> is unsupported */
function installDialogLightDismissFallback(dialog) {
  if ('closedBy' in HTMLDialogElement.prototype) return;
  const isOutside = (ev) => {
    const r = dialog.getBoundingClientRect();
    return ev.clientX < r.left || ev.clientX > r.right || ev.clientY < r.top || ev.clientY > r.bottom;
  };
  let pressedOutside = false;
  dialog.addEventListener('pointerdown', (ev) => {
    pressedOutside = dialog.open && isOutside(ev);
  });
  dialog.addEventListener('pointerup', (ev) => {
    if (dialog.open && pressedOutside && isOutside(ev)) {
      pressedOutside = false;
      dialog.close();
    } else {
      pressedOutside = false;
    }
  });
}

function secondaryFilterCount() {
  let count = 0;
  if (state.style) count += 1;
  if (state.theme) count += 1;
  if (state.sort !== 'featured') count += 1;
  return count;
}

function applyFilters() {
  const demos = state.catalog?.demos ?? [];
  const needle = state.search.trim().toLowerCase();
  const terms = needle ? needle.split(/\s+/).filter(Boolean) : [];

  const filtered = demos.filter((d) => {
    if (state.industry && d.domain !== state.industry) return false;
    if (state.style && d.style !== state.style) return false;
    if (state.theme && d.theme !== state.theme) return false;
    if (terms.length > 0) {
      const hay = [
        d.title,
        d.brandName,
        d.cardLabel,
        d.tagline,
        d.domain,
        d.industryLabel,
        d.style,
        d.styleLabel,
        d.theme,
        ...(d.tags ?? []),
      ]
        .join(' ')
        .toLowerCase();
      if (!terms.every((t) => hay.includes(t))) return false;
    }
    return true;
  });

  if (state.sort === 'title-asc') {
    filtered.sort((a, b) => a.title.localeCompare(b.title));
  }

  state.filtered = filtered;
  const pageCount = Math.max(1, Math.ceil(state.filtered.length / PAGE_SIZE));
  if (state.page > pageCount) state.page = 1;
  renderAll();
}

function pageWindow(current, count) {
  if (count <= 7) return Array.from({ length: count }, (_, i) => i + 1);
  const start = Math.min(Math.max(1, current - 2), count - 4);
  return Array.from({ length: 5 }, (_, i) => start + i);
}

function renderFilterIndicators() {
  const badge = document.getElementById('filters-badge');
  const activeBar = document.getElementById('active-filters');
  const activeChips = document.getElementById('active-chips');
  if (!badge || !activeBar || !activeChips || !state.catalog) return;

  const secCount = secondaryFilterCount();
  badge.hidden = secCount === 0;
  badge.textContent = String(secCount);

  const chips = [];
  if (state.search.trim()) {
    chips.push({
      label: `Search: “${state.search.trim()}”`,
      clear: () => {
        state.search = '';
        document.getElementById('filter-search').value = '';
      },
    });
  }
  if (state.industry) {
    const ind = state.catalog.industries.find((x) => x.slug === state.industry);
    chips.push({
      label: ind ? ind.label : state.industry,
      clear: () => {
        state.industry = '';
        document.getElementById('filter-industry').value = '';
      },
    });
  }
  if (state.style) {
    const st = state.catalog.styles.find((x) => x.slug === state.style);
    chips.push({
      label: st ? st.label : state.style,
      clear: () => {
        state.style = '';
        document.getElementById('filter-style').value = '';
      },
    });
  }
  if (state.theme) {
    const themeLabel = state.theme.charAt(0).toUpperCase() + state.theme.slice(1);
    chips.push({
      label: `${themeLabel} theme`,
      clear: () => {
        state.theme = '';
        document.getElementById('filter-theme').value = '';
      },
    });
  }
  if (state.sort !== 'featured') {
    chips.push({
      label: 'Sorted A–Z',
      clear: () => {
        state.sort = 'featured';
        document.getElementById('filter-sort').value = 'featured';
      },
    });
  }

  activeChips.replaceChildren();
  activeBar.hidden = chips.length === 0;
  for (const chip of chips) {
    activeChips.appendChild(
      el(
        'button',
        {
          type: 'button',
          class: 'df-chip',
          'aria-label': `Remove filter ${chip.label}`,
          onClick: () => {
            chip.clear();
            state.page = 1;
            applyFilters();
          },
        },
        [chip.label, el('span', { 'aria-hidden': 'true', text: '×' })],
      ),
    );
  }
}

function cardCategoryLabel(demo) {
  if (demo.cardLabel && demo.cardLabel.trim()) return demo.cardLabel.trim();
  const tagWords = (demo.tagline || '').trim().split(/\s+/).filter(Boolean);
  if (tagWords.length > 0 && tagWords.length <= 6) return demo.tagline.trim();
  return demo.industryLabel || demo.domain;
}

function renderGrid() {
  const grid = document.getElementById('catalog-grid');
  const empty = document.getElementById('catalog-empty');
  const countEl = document.getElementById('catalog-count');
  const pager = document.getElementById('catalog-pager');
  if (!grid || !empty || !countEl || !pager || !state.catalog) return;

  const total = state.catalog.totalDemos;
  const shown = state.filtered.length;
  countEl.textContent = shown === total ? `${total} demos` : `${shown} of ${total} demos`;

  grid.replaceChildren();

  if (shown === 0) {
    grid.hidden = true;
    pager.hidden = true;
    empty.hidden = false;
    return;
  }

  grid.hidden = false;
  empty.hidden = true;

  const pageCount = Math.max(1, Math.ceil(shown / PAGE_SIZE));
  const startIdx = (state.page - 1) * PAGE_SIZE;
  const items = state.filtered.slice(startIdx, startIdx + PAGE_SIZE);

  for (let idx = 0; idx < items.length; idx += 1) {
    const demo = items[idx];
    const labelText = cardCategoryLabel(demo);

    const imgAttrs = {
      class: 'df-card-thumb',
      src: `./catalog-cards/${demo.domain}/${demo.id}.webp`,
      alt: `${demo.title} — ${labelText}`,
      width: 720,
      height: 450,
    };
    if (idx < 2) {
      imgAttrs.fetchpriority = 'high';
    } else {
      imgAttrs.loading = 'lazy';
      imgAttrs.decoding = 'async';
    }

    const triggerBtn = el('button', {
      type: 'button',
      class: 'df-card-trigger',
      text: demo.title,
      'aria-label': `Preview ${demo.title}`,
      onClick: () => openStudio(demo.demoKey),
    });

    const card = el('article', { class: 'df-card' }, [
      el('img', imgAttrs),
      el('div', { class: 'df-card-foot' }, [
        el('div', { class: 'df-card-text' }, [
          el('h3', { class: 'df-card-title' }, [triggerBtn]),
          el('p', { class: 'df-card-label', text: labelText }),
        ]),
        el('span', { class: 'df-card-cue', 'aria-hidden': 'true', text: 'Preview' }),
      ]),
    ]);

    grid.appendChild(card);
  }

  // Pagination
  if (pageCount <= 1) {
    pager.hidden = true;
    return;
  }

  pager.hidden = false;
  const status = document.getElementById('pager-status');
  const pagesWrap = document.getElementById('pager-pages');
  status.textContent = `Page ${state.page} of ${pageCount} · ${startIdx + 1}–${startIdx + items.length} of ${shown}`;
  pagesWrap.replaceChildren();

  const goPage = (p) => {
    state.page = p;
    renderGrid();
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  pagesWrap.appendChild(
    el('button', {
      type: 'button',
      class: 'df-btn',
      text: 'Prev',
      disabled: state.page <= 1,
      onClick: () => goPage(state.page - 1),
    }),
  );

  for (const num of pageWindow(state.page, pageCount)) {
    pagesWrap.appendChild(
      el('button', {
        type: 'button',
        class: num === state.page ? 'df-btn df-btn--active' : 'df-btn',
        'aria-current': num === state.page ? 'page' : undefined,
        text: String(num),
        onClick: () => goPage(num),
      }),
    );
  }

  pagesWrap.appendChild(
    el('button', {
      type: 'button',
      class: 'df-btn',
      text: 'Next',
      disabled: state.page >= pageCount,
      onClick: () => goPage(state.page + 1),
    }),
  );
}

function renderAll() {
  renderFilterIndicators();
  renderGrid();
}

function sizeStudioFrame() {
  const stage = document.getElementById('studio-stage');
  const shell = document.getElementById('studio-frame-shell');
  const iframe = document.getElementById('studio-iframe');
  if (!stage || !shell || !iframe) return;

  const spec = VIEWPORTS[state.viewport] ?? VIEWPORTS.desktop;
  const availW = Math.max(300, stage.clientWidth - 24);
  const availH = Math.max(400, stage.clientHeight - 24);
  const scale = Math.min(1, availW / spec.width);

  iframe.style.width = `${spec.width}px`;
  iframe.style.height = `${Math.max(spec.height, Math.round(availH / scale))}px`;
  shell.style.width = `${spec.width}px`;
  shell.style.height = iframe.style.height;
  shell.style.transform = scale < 1 ? `scale(${scale.toFixed(4)})` : 'none';
  shell.style.marginBottom =
    scale < 1 ? `${Math.round(parseFloat(iframe.style.height) * (scale - 1))}px` : '0px';

  const vpLabel = document.getElementById('studio-vp-status');
  if (vpLabel) {
    vpLabel.textContent = scale < 1 ? `${spec.label} (${Math.round(scale * 100)}%)` : spec.label;
  }
}

function openStudio(demoKey) {
  const list = state.filtered.length > 0 ? state.filtered : (state.catalog?.demos ?? []);
  const demo = state.catalog?.demos.find((d) => d.demoKey === demoKey) ?? list[0];
  if (!demo) return;

  state.activeDemoKey = demo.demoKey;
  const dialog = document.getElementById('studio-dialog');
  const title = document.getElementById('studio-title');
  const iframe = document.getElementById('studio-iframe');
  const openTab = document.getElementById('studio-open-tab');

  const previewUrl = `./previews/${demo.domain}/${demo.id}/index.html`;
  title.textContent = demo.title;
  openTab.href = previewUrl;
  iframe.title = `${demo.title} live preview`;
  iframe.src = previewUrl;

  for (const btn of document.querySelectorAll('[data-vp]')) {
    const active = btn.getAttribute('data-vp') === state.viewport;
    btn.classList.toggle('df-btn--active', active);
    btn.setAttribute('aria-pressed', String(active));
  }

  try {
    window.history.replaceState(null, '', `#demo=${demo.demoKey}`);
  } catch {
    // Ignore in restricted embed sandboxes.
  }

  if (!dialog.open) dialog.showModal();
  requestAnimationFrame(sizeStudioFrame);
}

function closeStudio() {
  const dialog = document.getElementById('studio-dialog');
  if (dialog?.open) dialog.close();
}

function stepStudio(delta) {
  const list = state.filtered.length > 0 ? state.filtered : (state.catalog?.demos ?? []);
  if (!list.length) return;
  const idx = list.findIndex((d) => d.demoKey === state.activeDemoKey);
  const next = list[(idx + delta + list.length) % list.length];
  if (next) openStudio(next.demoKey);
}

async function boot() {
  initEmbedMode();
  const res = await fetch('./data/catalog.json');
  if (!res.ok) throw new Error(`Failed to load catalog (${res.status})`);
  state.catalog = await res.json();

  const indSelect = document.getElementById('filter-industry');
  for (const ind of state.catalog.industries) {
    indSelect.appendChild(el('option', { value: ind.slug, text: `${ind.label} (${ind.count})` }));
  }
  const styleSelect = document.getElementById('filter-style');
  for (const st of state.catalog.styles) {
    styleSelect.appendChild(el('option', { value: st.slug, text: `${st.label} (${st.count})` }));
  }

  const filterBtn = document.getElementById('btn-filters');
  const drawer = document.getElementById('secondary-filters');
  filterBtn.addEventListener('click', () => {
    const expanded = filterBtn.getAttribute('aria-expanded') === 'true';
    filterBtn.setAttribute('aria-expanded', String(!expanded));
    drawer.hidden = expanded;
  });

  document.getElementById('filter-search').addEventListener('input', (e) => {
    state.search = e.target.value;
    state.page = 1;
    applyFilters();
  });
  indSelect.addEventListener('change', (e) => {
    state.industry = e.target.value;
    state.page = 1;
    applyFilters();
  });
  styleSelect.addEventListener('change', (e) => {
    state.style = e.target.value;
    state.page = 1;
    applyFilters();
  });
  document.getElementById('filter-theme').addEventListener('change', (e) => {
    state.theme = e.target.value;
    state.page = 1;
    applyFilters();
  });
  document.getElementById('filter-sort').addEventListener('change', (e) => {
    state.sort = e.target.value;
    state.page = 1;
    applyFilters();
  });

  const resetAll = () => {
    state.search = '';
    state.industry = '';
    state.style = '';
    state.theme = '';
    state.sort = 'featured';
    state.page = 1;
    document.getElementById('filter-search').value = '';
    indSelect.value = '';
    styleSelect.value = '';
    document.getElementById('filter-theme').value = '';
    document.getElementById('filter-sort').value = 'featured';
    applyFilters();
  };
  document.getElementById('btn-reset').addEventListener('click', resetAll);
  document.getElementById('btn-drawer-reset').addEventListener('click', resetAll);
  document.getElementById('btn-empty-reset').addEventListener('click', resetAll);

  // Studio dialog wiring (native closedby="any" + fallback)
  const dialog = document.getElementById('studio-dialog');
  installDialogLightDismissFallback(dialog);
  dialog.addEventListener('close', () => {
    dialog.returnValue = '';
    const iframe = document.getElementById('studio-iframe');
    if (iframe) iframe.src = 'about:blank';
    state.activeDemoKey = null;
    try {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    } catch {
      // Ignore in restricted embed sandboxes.
    }
  });

  document.getElementById('studio-close').addEventListener('click', closeStudio);
  document.getElementById('studio-prev').addEventListener('click', () => stepStudio(-1));
  document.getElementById('studio-next').addEventListener('click', () => stepStudio(1));
  document.getElementById('studio-copy-link').addEventListener('click', async () => {
    const btn = document.getElementById('studio-copy-link');
    try {
      await navigator.clipboard.writeText(window.location.href);
      btn.textContent = 'Copied';
      setTimeout(() => {
        btn.textContent = 'Share link';
      }, 1500);
    } catch {
      btn.textContent = 'Link ready';
      setTimeout(() => {
        btn.textContent = 'Share link';
      }, 1500);
    }
  });

  for (const btn of document.querySelectorAll('[data-vp]')) {
    btn.addEventListener('click', () => {
      state.viewport = btn.getAttribute('data-vp');
      for (const b of document.querySelectorAll('[data-vp]')) {
        const active = b.getAttribute('data-vp') === state.viewport;
        b.classList.toggle('df-btn--active', active);
        b.setAttribute('aria-pressed', String(active));
      }
      sizeStudioFrame();
    });
  }
  window.addEventListener('resize', () => {
    if (dialog.open) sizeStudioFrame();
  });

  applyFilters();

  const hash = window.location.hash;
  if (hash.startsWith('#demo=')) {
    const key = decodeURIComponent(hash.slice('#demo='.length));
    if (state.catalog.demos.some((d) => d.demoKey === key)) {
      openStudio(key);
    }
  }
}

boot().catch((err) => {
  const countEl = document.getElementById('catalog-count');
  if (countEl) countEl.textContent = `Catalog failed to load: ${err.message}`;
});
