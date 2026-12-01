const PAGE_SIZE = 12;

const state = {
  catalog: null,
  filtered: [],
  page: 1,
  search: '',
  industry: '',
  style: '',
  theme: '',
  photoFilter: 'all', // 'all' | 'photo' | 'pending'
  activeDemoKey: null,
  viewport: 'desktop', // 'desktop' | 'tablet' | 'mobile'
};

const VIEWPORTS = {
  desktop: { width: 1440, height: 900, label: 'Desktop 1440px' },
  tablet: { width: 768, height: 1024, label: 'Tablet 768px' },
  mobile: { width: 390, height: 844, label: 'Mobile 390px' },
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

function attachDragSafeBackdrop(dialog, onDismiss) {
  dialog.setAttribute('closedby', 'closerequest');
  if ('closedBy' in dialog) {
    try {
      dialog.closedBy = 'closerequest';
    } catch {
      // Ignore if unsupported.
    }
  }
  let downOutside = false;
  const isOutside = (ev) => {
    const r = dialog.getBoundingClientRect();
    return ev.clientX < r.left || ev.clientX > r.right || ev.clientY < r.top || ev.clientY > r.bottom;
  };
  dialog.addEventListener('pointerdown', (ev) => {
    downOutside = dialog.open && isOutside(ev);
  });
  dialog.addEventListener('pointerup', (ev) => {
    if (dialog.open && downOutside && isOutside(ev)) {
      downOutside = false;
      onDismiss();
    } else {
      downOutside = false;
    }
  });
}

function applyFilters() {
  const demos = state.catalog?.demos ?? [];
  const needle = state.search.trim().toLowerCase();
  const terms = needle ? needle.split(/\s+/).filter(Boolean) : [];

  state.filtered = demos.filter((d) => {
    if (state.industry && d.domain !== state.industry) return false;
    if (state.style && d.style !== state.style) return false;
    if (state.theme && d.theme !== state.theme) return false;
    if (state.photoFilter === 'photo' && !d.hasPhotos) return false;
    if (state.photoFilter === 'pending' && d.hasPhotos) return false;
    if (terms.length > 0) {
      const hay = [
        d.title,
        d.brandName,
        d.tagline,
        d.domain,
        d.industryLabel,
        d.style,
        d.styleLabel,
        d.prototype,
        d.stack,
        d.theme,
        d.displayFont,
        ...(d.tags ?? []),
        ...(d.highlights ?? []),
      ]
        .join(' ')
        .toLowerCase();
      if (!terms.every((t) => hay.includes(t))) return false;
    }
    return true;
  });

  const pageCount = Math.max(1, Math.ceil(state.filtered.length / PAGE_SIZE));
  if (state.page > pageCount) state.page = 1;
  renderAll();
}

function pageWindow(current, count) {
  if (count <= 7) return Array.from({ length: count }, (_, i) => i + 1);
  const start = Math.min(Math.max(1, current - 2), count - 4);
  return Array.from({ length: 5 }, (_, i) => start + i);
}

function renderIndustryChips() {
  const container = document.getElementById('industry-chips');
  if (!container || !state.catalog) return;
  container.replaceChildren();

  const allChip = el('button', {
    type: 'button',
    class: 'df-chip',
    'aria-pressed': String(state.industry === ''),
    text: `All 32 (${state.catalog.totalDemos})`,
    onClick: () => {
      state.industry = '';
      state.page = 1;
      document.getElementById('filter-industry').value = '';
      applyFilters();
    },
  });
  container.appendChild(allChip);

  for (const ind of state.catalog.industries) {
    container.appendChild(
      el('button', {
        type: 'button',
        class: 'df-chip',
        'aria-pressed': String(state.industry === ind.slug),
        text: `${ind.label} (${ind.count})`,
        onClick: () => {
          state.industry = state.industry === ind.slug ? '' : ind.slug;
          state.page = 1;
          document.getElementById('filter-industry').value = state.industry;
          applyFilters();
        },
      }),
    );
  }
}

function renderPhotoToggles() {
  for (const btn of document.querySelectorAll('[data-photo-filter]')) {
    const val = btn.getAttribute('data-photo-filter');
    const active = state.photoFilter === val;
    btn.classList.toggle('df-btn--active', active);
    btn.setAttribute('aria-pressed', String(active));
  }
}

function renderGrid() {
  const grid = document.getElementById('catalog-grid');
  const empty = document.getElementById('catalog-empty');
  const countEl = document.getElementById('catalog-count');
  const pager = document.getElementById('catalog-pager');
  if (!grid || !empty || !countEl || !pager || !state.catalog) return;

  countEl.textContent = `Showing ${state.filtered.length} of ${state.catalog.totalDemos} live previews`;
  grid.replaceChildren();

  if (state.filtered.length === 0) {
    grid.hidden = true;
    pager.hidden = true;
    empty.hidden = false;
    return;
  }

  grid.hidden = false;
  empty.hidden = true;

  const pageCount = Math.max(1, Math.ceil(state.filtered.length / PAGE_SIZE));
  const startIdx = (state.page - 1) * PAGE_SIZE;
  const items = state.filtered.slice(startIdx, startIdx + PAGE_SIZE);

  for (let idx = 0; idx < items.length; idx += 1) {
    const demo = items[idx];
    const thumbImg = el('img', {
      class: 'df-card-thumb',
      src: `./catalog-cards/${demo.domain}/${demo.id}.webp`,
      alt: `${demo.brandName} desktop preview — ${demo.styleLabel}`,
      width: 720,
      height: 450,
      ...(idx < 2 ? { fetchpriority: 'high' } : { loading: 'lazy', decoding: 'async' }),
    });

    const thumbBtn = el(
      'button',
      {
        type: 'button',
        class: 'df-card-thumb-btn',
        'aria-label': `Open live Preview Studio for ${demo.title}`,
        onClick: () => openStudio(demo.demoKey),
      },
      [
        thumbImg,
        el('span', {
          class: demo.hasPhotos ? 'df-photo-tag' : 'df-photo-tag df-photo-tag--pending',
          text: demo.hasPhotos ? 'Bespoke WebP' : 'Tier-3 Queued',
        }),
      ],
    );

    const swatches = el(
      'div',
      { class: 'df-swatches', 'aria-label': `Color palette for ${demo.title}` },
      (demo.colors ?? []).slice(0, 6).map((hex) =>
        el('div', { class: 'df-swatch', title: hex }, [
          el('div', { class: 'df-swatch-box', style: { backgroundColor: hex } }),
          el('p', { class: 'df-swatch-hex', text: hex }),
        ]),
      ),
    );

    const tokenBand = el('div', { class: 'df-token-band' }, [
      el('div', { class: 'df-meta-row' }, [
        el('span', { class: 'df-tags-inline' }, [
          el('span', { class: 'df-badge-dark', text: demo.industryLabel }),
          el('span', { class: 'df-badge-light', text: demo.styleLabel }),
          el('span', { class: 'df-badge-light', text: demo.stack }),
        ]),
        el('span', { text: `${demo.theme} · Proto ${demo.prototypeCode}` }),
      ]),
      swatches,
    ]);

    const body = el('div', { class: 'df-card-body' }, [
      el('p', { class: 'df-card-brand', text: `${demo.brandName} · ${demo.prototype}` }),
      el('h3', { class: 'df-card-title' }, [
        el('button', {
          type: 'button',
          class: 'df-card-title-btn',
          text: demo.title,
          onClick: () => openStudio(demo.demoKey),
        }),
      ]),
      el('p', { class: 'df-card-tagline', text: demo.tagline }),
      el(
        'ul',
        { class: 'df-highlights' },
        (demo.highlights ?? []).map((hl) =>
          el('li', {}, [el('span', { class: 'df-bullet', 'aria-hidden': 'true' }), el('span', { text: hl })]),
        ),
      ),
      el('div', { class: 'df-card-meta-foot' }, [
        el('span', { text: `Display: ${demo.displayFont}` }),
        el('span', { text: `${demo.domain}/${demo.id}` }),
      ]),
      el('div', { class: 'df-card-actions' }, [
        el('button', {
          type: 'button',
          class: 'df-btn df-btn--primary',
          text: 'Preview Studio',
          onClick: () => openStudio(demo.demoKey),
        }),
        el('a', {
          class: 'df-btn',
          href: `./previews/${demo.domain}/${demo.id}/index.html`,
          target: '_blank',
          rel: 'noopener noreferrer',
          text: 'Open Fullscreen ↗',
        }),
      ]),
    ]);

    grid.appendChild(el('article', { class: 'df-card' }, [thumbBtn, tokenBand, body]));
  }

  // Pagination
  pager.hidden = false;
  const status = document.getElementById('pager-status');
  const pagesWrap = document.getElementById('pager-pages');
  status.textContent = `Page ${state.page} of ${pageCount} · ${startIdx + 1}–${startIdx + items.length} of ${state.filtered.length}`;
  pagesWrap.replaceChildren();

  const goPage = (p) => {
    state.page = p;
    renderGrid();
    document.getElementById('catalog-section')?.scrollIntoView({ behavior: 'instant', block: 'start' });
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
  renderIndustryChips();
  renderPhotoToggles();
  renderGrid();
}

function sizeStudioFrame() {
  const stage = document.getElementById('studio-stage');
  const shell = document.getElementById('studio-frame-shell');
  const iframe = document.getElementById('studio-iframe');
  if (!stage || !shell || !iframe) return;

  const spec = VIEWPORTS[state.viewport] ?? VIEWPORTS.desktop;
  const availW = Math.max(320, stage.clientWidth - 28);
  const availH = Math.max(420, stage.clientHeight - 28);
  const scale = Math.min(1, availW / spec.width);

  iframe.style.width = `${spec.width}px`;
  iframe.style.height = `${Math.max(spec.height, Math.round(availH / scale))}px`;
  shell.style.width = `${spec.width}px`;
  shell.style.height = iframe.style.height;
  shell.style.transform = scale < 1 ? `scale(${scale.toFixed(4)})` : 'none';
  shell.style.marginBottom =
    scale < 1 ? `${Math.round((parseFloat(iframe.style.height) * (scale - 1)))}px` : '0px';

  const vpLabel = document.getElementById('studio-vp-status');
  if (vpLabel) {
    vpLabel.textContent =
      scale < 1 ? `${spec.label} (scaled ${Math.round(scale * 100)}% to fit)` : spec.label;
  }
}

function openStudio(demoKey) {
  const list = state.filtered.length > 0 ? state.filtered : (state.catalog?.demos ?? []);
  const demo =
    state.catalog?.demos.find((d) => d.demoKey === demoKey) ?? list[0];
  if (!demo) return;

  state.activeDemoKey = demo.demoKey;
  const dialog = document.getElementById('studio-dialog');
  const kicker = document.getElementById('studio-kicker');
  const title = document.getElementById('studio-title');
  const iframe = document.getElementById('studio-iframe');
  const openTab = document.getElementById('studio-open-tab');
  const swatches = document.getElementById('studio-swatches');
  const metaFoot = document.getElementById('studio-meta-foot');

  const previewUrl = `./previews/${demo.domain}/${demo.id}/index.html`;
  kicker.textContent = `${demo.industryLabel} · ${demo.styleLabel} · ${demo.stack} · ${demo.theme}`;
  title.textContent = `${demo.title} — ${demo.brandName}`;
  openTab.href = previewUrl;
  iframe.title = `${demo.title} live sandboxed preview`;
  iframe.src = previewUrl;

  swatches.replaceChildren(
    ...(demo.colors ?? []).slice(0, 6).map((hex) =>
      el('span', { class: 'df-mini-swatch', title: hex, style: { backgroundColor: hex } }),
    ),
  );
  metaFoot.textContent = `Display: ${demo.displayFont} · ${demo.hasPhotos ? 'Bespoke WebP Photography' : 'Tier-3 Photography Queued'}`;

  for (const btn of document.querySelectorAll('[data-vp]')) {
    const active = btn.getAttribute('data-vp') === state.viewport;
    btn.classList.toggle('df-btn--active', active);
    btn.setAttribute('aria-pressed', String(active));
  }

  try {
    window.history.replaceState(null, '', `#demo=${demo.demoKey}`);
  } catch {
    // Ignore in restricted sandboxes.
  }

  if (!dialog.open) dialog.showModal();
  requestAnimationFrame(sizeStudioFrame);
}

function closeStudio() {
  const dialog = document.getElementById('studio-dialog');
  const iframe = document.getElementById('studio-iframe');
  state.activeDemoKey = null;
  if (iframe) iframe.src = 'about:blank';
  if (dialog?.open) dialog.close();
  try {
    window.history.replaceState(null, '', window.location.pathname + window.location.search);
  } catch {
    // Ignore in restricted sandboxes.
  }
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

  document.getElementById('kpi-total').textContent = String(state.catalog.totalDemos);
  document.getElementById('kpi-photos').textContent = String(state.catalog.photographedDemos);
  document.getElementById('kpi-industries').textContent = String(state.catalog.industries.length);
  document.getElementById('btn-photo-all').textContent = `All (${state.catalog.totalDemos})`;
  document.getElementById('btn-photo-yes').textContent = `Bespoke WebP (${state.catalog.photographedDemos})`;
  document.getElementById('btn-photo-pending').textContent = `Tier-3 Queued (${state.catalog.totalDemos - state.catalog.photographedDemos})`;

  // Populate dropdowns
  const indSelect = document.getElementById('filter-industry');
  for (const ind of state.catalog.industries) {
    indSelect.appendChild(el('option', { value: ind.slug, text: `${ind.label} (${ind.count})` }));
  }
  const styleSelect = document.getElementById('filter-style');
  for (const st of state.catalog.styles) {
    styleSelect.appendChild(el('option', { value: st.slug, text: `${st.label} (${st.count})` }));
  }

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

  for (const btn of document.querySelectorAll('[data-photo-filter]')) {
    btn.addEventListener('click', () => {
      state.photoFilter = btn.getAttribute('data-photo-filter');
      state.page = 1;
      applyFilters();
    });
  }

  const resetAll = () => {
    state.search = '';
    state.industry = '';
    state.style = '';
    state.theme = '';
    state.photoFilter = 'all';
    state.page = 1;
    document.getElementById('filter-search').value = '';
    indSelect.value = '';
    styleSelect.value = '';
    document.getElementById('filter-theme').value = '';
    applyFilters();
  };
  document.getElementById('btn-reset').addEventListener('click', resetAll);
  document.getElementById('btn-empty-reset').addEventListener('click', resetAll);

  // Studio dialog wiring
  const dialog = document.getElementById('studio-dialog');
  attachDragSafeBackdrop(dialog, closeStudio);
  dialog.addEventListener('close', () => {
    if (!dialog.open) {
      const iframe = document.getElementById('studio-iframe');
      if (iframe) iframe.src = 'about:blank';
      state.activeDemoKey = null;
    }
  });
  document.getElementById('studio-close').addEventListener('click', closeStudio);
  document.getElementById('studio-prev').addEventListener('click', () => stepStudio(-1));
  document.getElementById('studio-next').addEventListener('click', () => stepStudio(1));
  document.getElementById('studio-copy-link').addEventListener('click', async () => {
    const btn = document.getElementById('studio-copy-link');
    const url = window.location.href;
    try {
      await navigator.clipboard.writeText(url);
      btn.textContent = 'Copied ✓';
      setTimeout(() => {
        btn.textContent = 'Copy Link';
      }, 1600);
    } catch {
      btn.textContent = 'URL in Bar';
      setTimeout(() => {
        btn.textContent = 'Copy Link';
      }, 1600);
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

  // Support #demo=domain/id deep link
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
  if (countEl) countEl.textContent = `Preview catalog failed to load: ${err.message}`;
});
