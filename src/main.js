import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';
import './style.css';
import {
  padukuhan,
  umkm,
  umkmHighlights,
  umkmCategories,
  places,
  placeCategories,
  mapOverview,
} from './data.js';

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

// ============================================================================
// STATE GLOBAL UNTUK PJAX & PETA
// ============================================================================

const pageCache = new Map();
let activeLeafletMap = null;
let revealObserver = null;
let isNavigating = false;

const escapeHtml = (value = '') =>
  String(value).replace(/[&<>"']/g, (char) => (
    {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    }[char]
  ));

const isMissing = (value) => value == null || value === '';

const formatOrPlaceholder = (value, suffix = '') =>
  isMissing(value) ? 'Belum diisi [PLACEHOLDER]' : `${value}${suffix}`;

const whatsappUrl = (phone, text = '') => {
  if (!phone) return null;
  const digits = String(phone).replace(/\D/g, '').replace(/^0/, '62');
  return `https://wa.me/${digits}${text ? `?text=${encodeURIComponent(text)}` : ''}`;
};

const mapsRoute = (lat, lng) => {
  if (isMissing(lat) || isMissing(lng)) return null;
  const latitude = Number(lat);
  const longitude = Number(lng);
  return Number.isFinite(latitude) &&
    Number.isFinite(longitude) &&
    Math.abs(latitude) <= 90 &&
    Math.abs(longitude) <= 180
    ? `https://www.google.com/maps/dir/?api=1&destination=${latitude},${longitude}`
    : null;
};

const setText = (selector, value) => {
  const node = document.querySelector(selector);
  if (node) node.textContent = value;
};

// ============================================================================
// PREFETCH & NAVIGASI HALAMAN MULUS (TANPA RELOAD / KEDIP)
// ============================================================================

function prefetchPage(href) {
  try {
    const url = new URL(href, window.location.href);
    if (url.origin !== window.location.origin) return;
    const key = url.pathname + url.search;
    if (pageCache.has(key)) return;
    const promise = fetch(url.href, { credentials: 'same-origin' })
      .then((res) => (res.ok ? res.text() : null))
      .catch(() => null);
    pageCache.set(key, promise);
  } catch {
    // Abaikan URL tidak valid
  }
}

async function fetchPageHtml(url) {
  const key = url.pathname + url.search;
  if (pageCache.has(key)) {
    const cached = await pageCache.get(key);
    if (cached) return cached;
  }
  const res = await fetch(url.href, { credentials: 'same-origin' });
  if (!res.ok) throw new Error('Gagal memuat halaman');
  const html = await res.text();
  pageCache.set(key, Promise.resolve(html));
  return html;
}

function updateActiveLinks(pageId) {
  const pageMap = {
    home: 'index.html',
    profil: 'profil.html',
    umkm: 'umkm.html',
    peta: 'peta.html',
    kontak: 'kontak.html',
    berita: 'berita.html',
    pengurus: 'pengurus.html',
  };
  const targetFile = pageMap[pageId] || 'index.html';

  document.querySelectorAll('.site-nav .nav-link').forEach((link) => {
    const isCurrent = link.getAttribute('href') === targetFile;
    link.classList.toggle('is-active', isCurrent);
    if (isCurrent) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });

  document.querySelectorAll('.footer-links a').forEach((link) => {
    link.classList.toggle('is-active', link.getAttribute('href') === targetFile);
  });
}

function setupScrollReveal() {
  revealObserver?.disconnect();
  const targets = document.querySelectorAll('[data-reveal]');
  if (!targets.length) return;

  if (!('IntersectionObserver' in window)) {
    targets.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.06, rootMargin: '0px 0px -24px 0px' },
  );

  targets.forEach((el) => revealObserver.observe(el));
}

async function swapToUrl(url, pushHistory = true) {
  if (isNavigating) return;
  isNavigating = true;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  try {
    const htmlPromise = fetchPageHtml(url);
    if (!reducedMotion) document.body.classList.add('page-swapping');

    const [html] = await Promise.all([
      htmlPromise,
      reducedMotion ? Promise.resolve() : new Promise((r) => window.setTimeout(r, 140)),
    ]);

    const parsed = new DOMParser().parseFromString(html, 'text/html');
    const nextMain = parsed.querySelector('main');
    const currentMain = document.querySelector('main');
    if (!nextMain || !currentMain) {
      window.location.href = url.href;
      return;
    }

    if (activeLeafletMap) {
      activeLeafletMap.remove();
      activeLeafletMap = null;
    }

    document.title = parsed.title;
    const nextPage = parsed.body.dataset.page || 'home';
    document.body.dataset.page = nextPage;
    currentMain.replaceWith(nextMain);

    updateActiveLinks(nextPage);
    if (pushHistory) history.pushState({ page: nextPage }, '', url.href);

    renderCurrentPage(nextPage);
    setupScrollReveal();

    // Update status header overlay vs sticky setelah pindah halaman
    window.dispatchEvent(new Event('scroll'));

    if (url.hash) {
      const targetEl = document.querySelector(url.hash);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
      } else {
        window.scrollTo({ top: 0, behavior: 'instant' });
      }
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }

    requestAnimationFrame(() => {
      document.body.classList.remove('page-swapping');
    });
  } catch {
    window.location.href = url.href;
  } finally {
    isNavigating = false;
  }
}

function setupNavigationSystem() {
  // Prefetch saat kursor menyentuh link agar klik terasa instan
  document.addEventListener('pointerover', (event) => {
    const link = event.target.closest('a[href]');
    if (link && link.target !== '_blank') prefetchPage(link.href);
  });

  document.addEventListener('touchstart', (event) => {
    const link = event.target.closest('a[href]');
    if (link && link.target !== '_blank') prefetchPage(link.href);
  }, { passive: true });

  // Intersep klik link internal untuk transisi halus
  document.addEventListener('click', (event) => {
    if (event.defaultPrevented || event.button !== 0) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    const link = event.target.closest('a[href]');
    if (!link) return;
    if (link.target === '_blank' || link.hasAttribute('download')) return;

    const url = new URL(link.href, window.location.href);
    if (url.origin !== window.location.origin) return;

    // Anchor di halaman yang sama
    if (url.pathname === window.location.pathname && url.hash) {
      const target = document.querySelector(url.hash);
      if (target) {
        event.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        history.replaceState(null, '', url.href);
      }
      return;
    }

    // Klik halaman yang sedang aktif tanpa hash
    if (url.pathname === window.location.pathname && !url.hash) {
      event.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    event.preventDefault();
    swapToUrl(url, true);
  });

  // Dukungan tombol Back / Forward browser
  window.addEventListener('popstate', () => {
    swapToUrl(new URL(window.location.href), false);
  });

  // Resize peta aktif jika jendela berubah ukuran
  window.addEventListener('resize', () => {
    activeLeafletMap?.invalidateSize();
  });

  // Prefetch semua halaman lain saat browser senggang agar pindah halaman instan di HP & desktop
  const warmup = () => {
    pages.forEach(([href]) => prefetchPage(href));
  };
  if ('requestIdleCallback' in window) {
    window.requestIdleCallback(warmup, { timeout: 1500 });
  } else {
    window.setTimeout(warmup, 500);
  }
}

// ============================================================================
// HEADER, NAVIGASI & FOOTER BERSAMA
// ============================================================================

const pages = [
  ['index.html', 'Beranda', 'home'],
  ['profil.html', 'Profil Desa', 'profil'],
  ['umkm.html', 'UMKM Warga', 'umkm'],
  ['peta.html', 'Peta Padukuhan', 'peta'],
  ['berita.html', 'Berita', 'berita'],
  ['kontak.html', 'Nomor Layanan Penting', 'kontak'],
];

const svgIcon = {
  chat: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>',
  menu: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>',
  instagram: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>',
};

function renderLayout() {
  const current = document.body.dataset.page || 'home';
  const navLinks = pages
    .map(
      ([href, label, id]) =>
        `<a class="nav-link ${current === id ? 'is-active' : ''}" href="${href}" ${
          current === id ? 'aria-current="page"' : ''
        }>${label}</a>`,
    )
    .join('');

  const headerContainer = document.querySelector('[data-site-header]');
  if (headerContainer) {
    headerContainer.innerHTML = `
      <header class="site-header" data-header-bar>
        <div class="container header-inner">
          <a class="brand" href="index.html" aria-label="Padukuhan Regedeg, beranda">
            <span class="brand-text">
              <strong>Padukuhan Regedeg</strong>
              <span class="brand-sub">Giripanggung · Tepus</span>
            </span>
          </a>

          <nav class="site-nav" id="site-nav" aria-label="Navigasi utama">${navLinks}</nav>

          <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="site-nav" aria-label="Buka menu">
            ${svgIcon.menu}
            <span data-menu-label>Menu</span>
          </button>
        </div>
      </header>
    `;
  }

  const footerContainer = document.querySelector('[data-site-footer]');
  const helpUrl = whatsappUrl(
    padukuhan.dukuh.phone,
    'Halo, saya ingin bertanya mengenai Padukuhan Regedeg.',
  );
  const helpAttrs = helpUrl
    ? `href="${helpUrl}" target="_blank" rel="noopener noreferrer"`
    : 'href="kontak.html"';
  const helpLabel = helpUrl ? 'WhatsApp Dukuh' : 'Kontak Warga';

  if (footerContainer) {
    footerContainer.innerHTML = `
      <footer class="site-footer">
        <div class="container footer-inner">
          <div>
            <a class="brand footer-brand" href="index.html">
              <span class="brand-text">
                <strong>Padukuhan Regedeg</strong>
              </span>
            </a>
            <p>Kalurahan Giripanggung, Kapanewon Tepus<br>Kabupaten Gunungkidul, Daerah Istimewa Yogyakarta</p>
          </div>

          <div>
            <p class="footer-col-title">Halaman cepat</p>
            <nav class="footer-links" aria-label="Tautan halaman">
              ${pages
                .map(
                  ([href, label, id]) =>
                    `<a class="${current === id ? 'is-active' : ''}" href="${href}">${label}</a>`,
                )
                .join('')}
            </nav>
          </div>

          <div class="footer-cta-box">
            <p class="footer-col-title">Butuh informasi warga?</p>
            <p>Lihat kontak Dukuh, Ketua RT, serta jadwal kegiatan rutin padukuhan.</p>
            <div class="button-row" style="margin-top:12px">
              <a class="pill-btn" ${helpAttrs}>${helpLabel}</a>
              ${
                padukuhan.instagram?.url
                  ? `<a class="pill-btn footer-ig-btn" href="${escapeHtml(padukuhan.instagram.url)}" target="_blank" rel="noopener noreferrer">${svgIcon.instagram}<span>Instagram</span></a>`
                  : ''
              }
            </div>
          </div>

          <p class="copyright">© ${new Date().getFullYear()} Padukuhan Regedeg · Situs informasi statis warga</p>
        </div>
      </footer>
      ${helpUrl ? `<a class="floating-help" ${helpAttrs} aria-label="${helpLabel}">
        ${svgIcon.chat}
        <span>${helpLabel}</span>
      </a>` : ''}
    `;
  }

  const headerBar = document.querySelector('[data-header-bar]');
  const updateHeaderOnScroll = () => {
    headerBar?.classList.toggle('is-scrolled', window.scrollY > 36);
  };
  updateHeaderOnScroll();
  window.addEventListener('scroll', updateHeaderOnScroll, { passive: true });

  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#site-nav');

  const closeMenu = () => {
    toggle?.setAttribute('aria-expanded', 'false');
    toggle?.setAttribute('aria-label', 'Buka menu');
    nav?.classList.remove('is-open');
    headerBar?.classList.remove('is-menu-open');
    const label = toggle?.querySelector('[data-menu-label]');
    if (label) label.textContent = 'Menu';
  };

  toggle?.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!open));
    toggle.setAttribute('aria-label', open ? 'Buka menu' : 'Tutup menu');
    const label = toggle.querySelector('[data-menu-label]');
    if (label) label.textContent = open ? 'Menu' : 'Tutup';
    nav?.classList.toggle('is-open', !open);
    headerBar?.classList.toggle('is-menu-open', !open);
  });

  nav?.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && nav?.classList.contains('is-open')) {
      closeMenu();
      toggle?.focus();
    }
  });
}

// ============================================================================
// KOMPONEN KARTU EDITORIAL
// ============================================================================

const amberCardHtml = ({ meta, title, description, image, alt, credit, source, infoSource, infoSourceLabel, extraHtml = '' }) => `
  <article class="amber-card">
    ${meta ? `<span class="amber-card-meta">${escapeHtml(meta)}</span>` : ''}
    <h3>${escapeHtml(title)}</h3>
    ${description ? `<p>${escapeHtml(description)}</p>` : ''}
    ${extraHtml}
    ${
      image
        ? `<figure>
            <img src="${escapeHtml(image)}" alt="${escapeHtml(alt || title)}" loading="lazy">
            ${
              credit
                ? `<figcaption class="photo-credit">
                    Foto rujukan Gunungkidul · <a href="${escapeHtml(source)}" target="_blank" rel="noopener noreferrer">${escapeHtml(credit)}</a>
                  </figcaption>`
                : ''
            }
          </figure>`
        : ''
    }
    ${
      infoSource
        ? `<a class="data-source" href="${escapeHtml(padukuhan.sources[infoSource] || infoSource)}" target="_blank" rel="noopener noreferrer">${escapeHtml(infoSourceLabel)}</a>`
        : ''
    }
  </article>
`;

// ============================================================================
// HALAMAN BERANDA
// ============================================================================

function buildQuickStatItems() {
  const penduduk = padukuhan.stats.find((s) => s.label === 'Penduduk');
  const kk = padukuhan.stats.find((s) => s.label === 'Kepala keluarga');
  const rt = padukuhan.stats.find((s) => s.label === 'Rukun tetangga');
  const verifiedCount = places.filter(
    (item) => Number.isFinite(item.latitude) && Number.isFinite(item.longitude),
  ).length;

  return [
    {
      value: penduduk?.value ?? '—',
      unit: penduduk?.unit || 'jiwa',
      label: 'Penduduk Regedeg',
      icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    },
    {
      value: kk?.value ?? '—',
      unit: kk?.unit || 'KK',
      label: 'Kepala Keluarga',
      icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V20h14V9.5"/><path d="M9 20v-6h6v6"/></svg>',
    },
    {
      value: rt?.value ?? '—',
      unit: rt?.unit || 'RT',
      label: 'Wilayah RT 01–05',
      icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',
    },
    {
      value: verifiedCount,
      unit: 'titik',
      label: 'Lokasi GPS di peta',
      icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',
    },
  ];
}

function renderHome() {
  const iconsContainer = document.querySelector('[data-quick-icons]');
  if (iconsContainer) {
    iconsContainer.innerHTML = buildQuickStatItems()
      .map(
        (item) => `
          <div class="quick-icon-item quick-stat-item">
            <div class="quick-icon-svg" aria-hidden="true">${item.icon}</div>
            <div class="quick-icon-text">
              <strong class="quick-stat-value">${escapeHtml(item.value)} <span class="quick-stat-unit">${escapeHtml(item.unit)}</span></strong>
              <span class="quick-icon-sub">${escapeHtml(item.label)}</span>
            </div>
          </div>
        `,
      )
      .join('');
  }

  const potentials = document.querySelector('[data-home-potentials]');
  let offset = 0;
  const drawPotentials = () => {
    if (!potentials) return;
    const total = padukuhan.potentials.length;
    const items = [0, 1, 2].map((i) => padukuhan.potentials[(offset + i) % total]);
    potentials.innerHTML = items
      .map((item, index) => {
        const isFeatured = index === 0;
        const isPrimaryHighlight = item.title === 'Telaga Towati';
        const sourceUrl = item.infoSource ? padukuhan.sources[item.infoSource] || item.infoSource : null;
        return `
          <article class="spotlight-card ${isFeatured ? 'is-featured' : ''}">
            <div class="spotlight-media">
              <img
                src="${escapeHtml(item.image)}"
                alt="${escapeHtml(item.alt || `Foto rujukan ${item.category} di Gunungkidul, bukan dokumentasi Regedeg`)}"
                loading="lazy"
              >
              ${isPrimaryHighlight ? '<span class="spotlight-ribbon">Sorotan Utama</span>' : ''}
            </div>
            <div class="spotlight-body">
              <span class="spotlight-badge">${escapeHtml(item.category)}</span>
              <h3>${escapeHtml(item.title)}</h3>
              <p>${escapeHtml(item.description)}</p>
              ${
                sourceUrl || item.credit
                  ? `<div class="spotlight-foot">
                      ${
                        sourceUrl
                          ? `<a href="${escapeHtml(sourceUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(item.infoSourceLabel || 'Sumber data')}</a>`
                          : ''
                      }
                      ${
                        item.credit
                          ? `<span class="spotlight-credit">Foto: <a href="${escapeHtml(item.source)}" target="_blank" rel="noopener noreferrer">${escapeHtml(item.credit)}</a></span>`
                          : ''
                      }
                    </div>`
                  : ''
              }
            </div>
          </article>
        `;
      })
      .join('');
  };
  drawPotentials();

  document.querySelector('[data-prev-potentials]')?.addEventListener('click', () => {
    offset = (offset - 1 + padukuhan.potentials.length) % padukuhan.potentials.length;
    drawPotentials();
  });
  document.querySelector('[data-next-potentials]')?.addEventListener('click', () => {
    offset = (offset + 1) % padukuhan.potentials.length;
    drawPotentials();
  });

  const stats = document.querySelector('[data-home-stats]');
  if (stats) {
    stats.innerHTML = padukuhan.stats
      .map((item) => {
        const pending = isMissing(item.value);
        return `
          <div class="stat-item">
            <strong class="stat-value ${pending ? 'is-pending' : ''}">
              ${pending ? 'Belum terdata' : `${escapeHtml(item.value)} ${escapeHtml(item.unit)}`}
            </strong>
            <span class="stat-label">${escapeHtml(item.label)}</span>
          </div>
        `;
      })
      .join('');
  }

  const statsNote = document.querySelector('[data-stats-note]');
  if (statsNote) {
    statsNote.innerHTML = `Sumber data penduduk, KK, & RT: <a href="${padukuhan.sources.wilayah}" target="_blank" rel="noopener noreferrer">Kalurahan Giripanggung</a>. Ilustrasi wilayah bersifat simbolis, bukan batas ukur GPS.`;
  }

  const catalog = document.querySelector('[data-home-umkm]');
  if (!catalog) return;

  if (umkm.length) {
    catalog.innerHTML = `<div class="umkm-showcase-cards">${umkm
      .slice(0, 2)
      .map((item) => {
        const wa = whatsappUrl(
          item.phone,
          `Halo, saya ingin memesan ${item.name} dari website Padukuhan Regedeg.`,
        );
        return amberCardHtml({
          meta: item.categoryLabel || 'UMKM',
          title: item.name,
          description: item.description,
          image: item.image || '/images/gunungkidul-tiwul.jpg',
          extraHtml: wa
            ? `<p><a class="pill-btn pill-btn-navy" href="${wa}" target="_blank" rel="noopener noreferrer">Pesan via WhatsApp</a></p>`
            : '<p><span class="status-badge">Kontak menyusul [PLACEHOLDER]</span></p>',
        });
      })
      .join('')}</div>`;
  } else {
    const highlight = umkmHighlights[0];
    catalog.innerHTML = `
      <article class="umkm-feature-card">
        <div class="umkm-feature-body">
          <span class="umkm-feature-badge">Kegiatan Ekonomi Tercatat</span>
          <h3>${escapeHtml(highlight?.title || 'KWT Ngudi Rahayu Regedeg')}</h3>
          <p>Kelompok Wanita Tani (KWT) Ngudi Rahayu mengelola budidaya cabai pekarangan dan lahan kering bersama penyuluh pertanian BPP Tepus untuk mendukung ketahanan pangan dan pendapatan rumah tangga warga.</p>
          <div class="umkm-feature-foot">
            ${
              highlight?.source
                ? `<a class="umkm-source-link" href="${escapeHtml(highlight.source)}" target="_blank" rel="noopener noreferrer">
                    <span>Sumber: Catatan BPP Tepus</span>
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
                  </a>`
                : '<span></span>'
            }
            <span class="umkm-empty-pill">Daftar produk jualan warga belum tersedia</span>
          </div>
        </div>
        <div class="umkm-feature-media">
          <img src="/images/kwt-cabai-regedeg.jpg" alt="Hasil panen cabai Kelompok Wanita Tani di keranjang bambu" loading="lazy">
        </div>
      </article>
    `;
  }
}

// ============================================================================
// HALAMAN PROFIL & KEGIATAN
// ============================================================================

function renderProfile() {
  const fallback = 'Belum diisi — menunggu konfirmasi pengurus [PLACEHOLDER]';
  setText('[data-profile-overview]', padukuhan.profile.overview || fallback);
  setText('[data-profile-history]', padukuhan.profile.history || fallback);
  setText('[data-profile-boundaries]', padukuhan.profile.boundaries || fallback);
  setText('[data-profile-livelihoods]', padukuhan.profile.livelihoods || fallback);

  const overviewSource = document.querySelector('[data-profile-source]');
  if (overviewSource) {
    overviewSource.innerHTML = `Sumber resmi: <a href="${padukuhan.sources.wilayah}" target="_blank" rel="noopener noreferrer">Data wilayah Kalurahan Giripanggung</a>, <a href="${padukuhan.sources.kwt}" target="_blank" rel="noopener noreferrer">KWT Ngudi Rahayu</a>, dan <a href="${padukuhan.sources.agriculture}" target="_blank" rel="noopener noreferrer">catatan kelompok tani Regedeg (2026)</a>. <a href="${padukuhan.sources.sejarah}" target="_blank" rel="noopener noreferrer">Sejarah Kalurahan</a> · <a href="${padukuhan.sources.batas}" target="_blank" rel="noopener noreferrer">Arsip profil KKN UAD</a>.`;
  }

  const potentials = document.querySelector('[data-profile-potentials]');
  if (potentials) {
    potentials.innerHTML = padukuhan.potentials
      .map((item) =>
        amberCardHtml({
          meta: item.category,
          title: item.title,
          description: item.description,
          image: item.image,
          alt: item.alt || `Foto rujukan ${item.category} di Gunungkidul, bukan foto Regedeg`,
          credit: item.credit,
          source: item.source,
          infoSource: item.infoSource,
          infoSourceLabel: item.infoSourceLabel,
        }),
      )
      .join('');
  }

  const routines = document.querySelector('[data-routines]');
  if (routines) {
    routines.innerHTML = padukuhan.routines
      .map(
        (item) => `
          <article class="routine-row">
            <div>
              <h3>${escapeHtml(item.title)}</h3>
              ${
                item.source
                  ? `<a class="data-source" href="${padukuhan.sources[item.source]}" target="_blank" rel="noopener noreferrer">${escapeHtml(item.sourceLabel)}</a>`
                  : ''
              }
            </div>
            <div>
              <span class="routine-meta-label">Jadwal</span>
              <p class="routine-meta-value">${escapeHtml(formatOrPlaceholder(item.schedule))}</p>
            </div>
            <div>
              <span class="routine-meta-label">Lokasi</span>
              <p class="routine-meta-value">${escapeHtml(formatOrPlaceholder(item.location))}</p>
            </div>
          </article>
        `,
      )
      .join('');
  }

  renderPengurus();
}

// ============================================================================
// HALAMAN UMKM WARGA
// ============================================================================

function renderUmkm() {
  const highlights = document.querySelector('[data-umkm-highlight]');
  if (highlights) {
    highlights.innerHTML = umkmHighlights
      .map(
        (item) => `
          <article class="data-highlight">
            <div>
              <p class="eyebrow">Kegiatan ekonomi tercatat</p>
              <h2>${escapeHtml(item.title)}</h2>
              <p>${escapeHtml(item.description)}</p>
              <a class="data-source" href="${escapeHtml(item.source)}" target="_blank" rel="noopener noreferrer">${escapeHtml(item.sourceLabel)}</a>
            </div>
            <figure>
              <img src="/images/kwt-ngudi-rahayu.jpg" alt="Kegiatan KWT Ngudi Rahayu di lahan cabai Padukuhan Regedeg" loading="lazy">
            </figure>
          </article>
        `,
      )
      .join('');
  }

  const ctaButton = document.querySelector('[data-umkm-register-cta]');
  if (ctaButton) {
    const dukuhWa = whatsappUrl(
      padukuhan.dukuh.phone,
      'Halo, saya warga Padukuhan Regedeg ingin mendaftarkan usaha UMKM ke website padukuhan.',
    );
    if (dukuhWa) {
      ctaButton.href = dukuhWa;
      ctaButton.target = '_blank';
      ctaButton.rel = 'noopener noreferrer';
      ctaButton.textContent = 'Hubungi Dukuh via WhatsApp';
    }
  }

  const filters = document.querySelector('[data-umkm-filters]');
  const list = document.querySelector('[data-umkm-list]');
  if (!filters || !list) return;

  let selected = 'all';

  const draw = () => {
    filters.innerHTML = umkmCategories
      .map(
        (category) => `
          <button
            class="filter-chip ${selected === category.id ? 'is-selected' : ''}"
            type="button"
            data-category="${category.id}"
            aria-pressed="${selected === category.id}"
          >
            ${escapeHtml(category.label)}
          </button>
        `,
      )
      .join('');

    const entries = selected === 'all' ? umkm : umkm.filter((item) => item.category === selected);

    list.innerHTML = entries.length
      ? entries
          .map((item) => {
            const wa = whatsappUrl(
              item.phone,
              `Halo, saya ingin memesan ${item.name} dari website Padukuhan Regedeg.`,
            );
            return amberCardHtml({
              meta: `${item.categoryLabel || 'UMKM'} · ${item.rt || '[PLACEHOLDER]'}`,
              title: item.name,
              description: `${item.description || '[PLACEHOLDER]'} — Pemilik: ${
                item.owner || '[PLACEHOLDER]'
              }. Harga: ${item.price || '[PLACEHOLDER]'} (${
                item.availability || '[PLACEHOLDER]'
              }).`,
              image: item.image || '/images/gunungkidul-tiwul.jpg',
              extraHtml: `<p>${
                wa
                  ? `<a class="pill-btn pill-btn-navy" href="${wa}" target="_blank" rel="noopener noreferrer">Pesan via WhatsApp</a>`
                  : '<span class="pill-btn pill-btn-disabled" aria-disabled="true">Kontak menunggu konfirmasi</span>'
              }</p>`,
            });
          })
          .join('')
      : `
        <div class="empty-panel">
          <figure>
            <img src="/images/gunungkidul-tiwul.jpg" alt="Foto tiwul khas Gunungkidul sebagai referensi pangan daerah, bukan produk Regedeg" loading="lazy">
            <figcaption class="photo-credit">
              Foto rujukan pangan · <a href="https://commons.wikimedia.org/wiki/File:Tiwul.JPG" target="_blank" rel="noopener noreferrer">PL09Puryono · CC BY-SA 3.0</a>
            </figcaption>
          </figure>
          <div>
            <p class="eyebrow">Status Data</p>
            <h2>${umkm.length ? 'Belum ada usaha di kategori ini' : 'Katalog UMKM sedang disiapkan'}</h2>
            <p>Data produk, harga, foto asli, dan nomor WhatsApp pemilik usaha akan ditampilkan setelah dikonfirmasi langsung oleh pelaku usaha di Padukuhan Regedeg.</p>
            <span class="status-badge">[PLACEHOLDER]</span>
          </div>
        </div>
      `;

    filters.querySelectorAll('button').forEach((button) =>
      button.addEventListener('click', () => {
        selected = button.dataset.category;
        draw();
      }),
    );
  };

  draw();
}

// ============================================================================
// HALAMAN PETA PADUKUHAN (LEAFLET STATIS)
// ============================================================================

function renderMap() {
  const mapRoot = document.querySelector('[data-village-map]');
  const list = document.querySelector('[data-place-list]');
  const filters = document.querySelector('[data-place-filters]');
  const search = document.querySelector('[data-place-search]');
  const status = document.querySelector('[data-map-status]');
  if (!mapRoot || !list || !filters) return;

  if (activeLeafletMap) {
    activeLeafletMap.remove();
    activeLeafletMap = null;
  }

  let selected = 'all';
  const map = L.map(mapRoot, { scrollWheelZoom: false }).setView(
    mapOverview.center,
    mapOverview.zoom,
  );
  activeLeafletMap = map;

  const isDev = import.meta.env.DEV;
  const osmLayer = L.tileLayer(
    isDev ? '/_tiles/osm/{z}/{x}/{y}.png' : 'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
    {
      maxZoom: 19,
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap contributors</a>',
    },
  );

  const cartoLayer = L.tileLayer(
    isDev
      ? '/_tiles/carto/rastertiles/voyager/{z}/{x}/{y}{r}.png'
      : 'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png',
    {
      maxZoom: 19,
      subdomains: isDev ? [] : 'abcd',
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions" target="_blank" rel="noopener noreferrer">CARTO</a>',
    },
  );

  const satelitLayer = L.tileLayer(
    isDev
      ? '/_tiles/satelit/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'
      : 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
    {
      maxZoom: 19,
      attribution: 'Tiles &copy; Esri',
    },
  );

  let switchedToFallback = false;
  osmLayer.on('tileerror', () => {
    if (switchedToFallback || !map.hasLayer(osmLayer)) return;
    switchedToFallback = true;
    map.removeLayer(osmLayer);
    cartoLayer.addTo(map);
  });

  osmLayer.addTo(map);
  L.control
    .layers(
      {
        'Peta Jalan': osmLayer,
        'Peta Ringan': cartoLayer,
        Satelit: satelitLayer,
      },
      null,
      { position: 'topright' },
    )
    .addTo(map);

  const locateBtn = document.querySelector('[data-locate-me]');
  const locationStatus = document.querySelector('[data-location-status]');
  let userLocationMarker = null;
  let userAccuracyCircle = null;

  locateBtn?.addEventListener('click', () => {
    if (!('geolocation' in navigator)) {
      if (locationStatus) {
        locationStatus.textContent = 'Browser ini belum mendukung fitur lokasi GPS.';
      }
      return;
    }

    locateBtn.disabled = true;
    locateBtn.textContent = 'Mencari posisi...';
    if (locationStatus) locationStatus.textContent = 'Meminta izin lokasi perangkat...';

    const onSuccess = (position) => {
      const { latitude, longitude, accuracy } = position.coords;
      const coords = [latitude, longitude];

      userLocationMarker?.remove();
      userAccuracyCircle?.remove();

      userAccuracyCircle = L.circle(coords, {
        radius: accuracy,
        color: '#243D74',
        fillColor: '#3B82F6',
        fillOpacity: 0.14,
        weight: 1,
      }).addTo(map);

      userLocationMarker = L.circleMarker(coords, {
        radius: 8,
        color: '#ffffff',
        weight: 3,
        fillColor: '#2563EB',
        fillOpacity: 1,
      })
        .addTo(map)
        .bindPopup(
          `<strong>Posisi Anda sekarang</strong><p>Akurasi sekitar ${Math.round(accuracy)} meter</p>`,
        )
        .openPopup();

      map.setView(coords, 17);
      locateBtn.disabled = false;
      locateBtn.textContent = 'Perbarui posisi saya';
      if (locationStatus) {
        locationStatus.textContent = `Posisi ditemukan (akurasi ~${Math.round(accuracy)} m).`;
      }
    };

    const requestPosition = (highAccuracy) => {
      navigator.geolocation.getCurrentPosition(
        onSuccess,
        (error) => {
          if (highAccuracy && (error.code === 2 || error.code === 3)) {
            if (locationStatus) {
              locationStatus.textContent = 'Mencoba deteksi lokasi lewat jaringan...';
            }
            requestPosition(false);
            return;
          }

          locateBtn.disabled = false;
          locateBtn.textContent = 'Tampilkan posisi saya';
          if (locationStatus) {
            const messages = {
              1: 'Izin lokasi ditolak. Aktifkan izin lokasi di browser untuk menampilkan posisi Anda.',
              2: 'Lokasi tidak tersedia di lingkungan Preview ini. Akan aktif saat dibuka di browser HP (Chrome/Safari) setelah di-hosting.',
              3: 'Waktu pencarian lokasi habis. Pastikan GPS/lokasi aktif atau buka lewat browser HP langsung.',
            };
            locationStatus.textContent =
              messages[error.code] || 'Gagal mengambil lokasi Anda.';
          }
        },
        {
          enableHighAccuracy: highAccuracy,
          timeout: highAccuracy ? 7000 : 10000,
          maximumAge: 60000,
        },
      );
    };

    requestPosition(true);
  });

  const markers = new Map();
  const verifiedPlaces = places.filter(
    (item) => Number.isFinite(item.latitude) && Number.isFinite(item.longitude),
  );

  verifiedPlaces.forEach((place) => {
    const marker = L.marker([place.latitude, place.longitude]).addTo(map);
    const route = mapsRoute(place.latitude, place.longitude);
    marker.bindTooltip(escapeHtml(place.name), {
      permanent: true,
      direction: 'top',
      offset: [0, -34],
      className: 'map-pin-label',
    });
    marker.bindPopup(
      `<strong>${escapeHtml(place.name)}</strong><p>${escapeHtml(place.address || '')}</p>${
        route
          ? `<a href="${route}" target="_blank" rel="noopener noreferrer">Buka rute di Google Maps</a>`
          : ''
      }`,
    );
    markers.set(place.id, marker);
  });

  const draw = () => {
    filters.innerHTML =
      `<button class="filter-chip ${selected === 'all' ? 'is-selected' : ''}" data-category="all" aria-pressed="${selected === 'all'}" type="button">Semua lokasi</button>` +
      placeCategories
        .map(
          (cat) => `
            <button
              class="filter-chip ${selected === cat.id ? 'is-selected' : ''}"
              data-category="${cat.id}"
              aria-pressed="${selected === cat.id}"
              type="button"
            >
              ${escapeHtml(cat.label)}
            </button>
          `,
        )
        .join('');

    const q = (search?.value || '').trim().toLocaleLowerCase('id');
    const visible = places.filter(
      (item) =>
        (selected === 'all' || item.category === selected) &&
        `${item.name} ${item.address || ''} ${item.description || ''}`
          .toLocaleLowerCase('id')
          .includes(q),
    );

    list.innerHTML = visible.length
      ? visible
          .map((item) => {
            const route = mapsRoute(item.latitude, item.longitude);
            const hasMarker = markers.has(item.id);
            const name = hasMarker
              ? `<button type="button" class="place-name" data-place-id="${escapeHtml(item.id)}">${escapeHtml(item.name)}</button>`
              : `<strong class="place-name-static">${escapeHtml(item.name)}</strong>`;

            return `
              <li class="place-item">
                ${name}
                <p>${escapeHtml(item.categoryLabel || '')}${item.address ? ` · ${escapeHtml(item.address)}` : ''}</p>
                <p>${escapeHtml(item.description || '')}</p>
                <div>
                  ${
                    route
                      ? `<a href="${route}" target="_blank" rel="noopener noreferrer">Buka rute di Google Maps</a>`
                      : '<span class="pin-status">Koordinat GPS belum tersedia [PLACEHOLDER]</span>'
                  }
                  ${
                    item.source
                      ? ` · <a href="${escapeHtml(item.source)}" target="_blank" rel="noopener noreferrer">Sumber</a>`
                      : ''
                  }
                </div>
              </li>
            `;
          })
          .join('')
      : `<li class="place-item"><strong>Lokasi tidak ditemukan</strong><p>Coba kata kunci atau kategori lain.</p></li>`;

    markers.forEach((marker, id) => {
      if (visible.some((item) => item.id === id)) marker.addTo(map);
      else marker.remove();
    });

    if (status) {
      status.textContent = `${verifiedPlaces.length} lokasi berkoordinat terverifikasi · ${
        places.length - verifiedPlaces.length
      } lokasi tercatat menunggu koordinat GPS.`;
    }

    filters.querySelectorAll('button').forEach((button) =>
      button.addEventListener('click', () => {
        selected = button.dataset.category;
        draw();
      }),
    );

    list.querySelectorAll('[data-place-id]').forEach((button) =>
      button.addEventListener('click', () => {
        const place = visible.find((item) => item.id === button.dataset.placeId);
        const marker = place && markers.get(place.id);
        if (place && marker) {
          map.setView([place.latitude, place.longitude], 17);
          marker.openPopup();
        }
      }),
    );
  };

  search?.addEventListener('input', draw);
  draw();
  window.setTimeout(() => map.invalidateSize(), 120);
}

// ============================================================================
// HALAMAN INFO WARGA & KONTAK
// ============================================================================

function renderContacts() {
  const dukuh = padukuhan.dukuh;
  setText('[data-dukuh-name]', dukuh.name ? `Dukuh ${dukuh.name}` : 'Dukuh Regedeg [PLACEHOLDER]');
  setText('[data-dukuh-address]', formatOrPlaceholder(dukuh.address));
  setText('[data-dukuh-hours]', formatOrPlaceholder(dukuh.serviceHours));
  setText('[data-balai-address]', formatOrPlaceholder(dukuh.address));

  const igNode = document.querySelector('[data-padukuhan-ig]');
  if (igNode && padukuhan.instagram?.url) {
    igNode.innerHTML = `<a href="${escapeHtml(padukuhan.instagram.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(padukuhan.instagram.handle || 'Instagram')}</a>`;
  }

  const dukuhSource = document.querySelector('[data-dukuh-source]');
  if (dukuhSource) {
    dukuhSource.innerHTML = `Nama Dukuh mengacu pada <a href="${padukuhan.sources.dukuh}" target="_blank" rel="noopener noreferrer">daftar pamong Kalurahan Giripanggung</a>.${dukuh.phone ? '' : ' Nomor WhatsApp menunggu konfirmasi.'}`;
  }

  const actions = document.querySelector('[data-dukuh-actions]');
  if (actions) {
    const wa = whatsappUrl(
      dukuh.phone,
      'Halo, saya ingin bertanya mengenai Padukuhan Regedeg.',
    );
    actions.innerHTML = wa
      ? `<a class="pill-btn pill-btn-navy" href="${wa}" target="_blank" rel="noopener noreferrer">WhatsApp Dukuh</a>`
      : '<span class="pill-btn pill-btn-disabled" aria-disabled="true">WhatsApp [PLACEHOLDER]</span>';
    if (dukuh.phone) {
      actions.insertAdjacentHTML(
        'beforeend',
        `<a class="pill-btn" href="tel:${escapeHtml(dukuh.phone)}">Telepon</a>`,
      );
    }
  }

  const rtList = document.querySelector('[data-rt-list]');
  if (rtList) {
    rtList.innerHTML = padukuhan.rt.length
      ? padukuhan.rt
          .map(
            (rt) => `
              <article class="directory-item">
                <div>
                  <strong>${escapeHtml(rt.label)}</strong>
                  <p>${escapeHtml(rt.name || 'Nama ketua belum diisi [PLACEHOLDER]')}${
                    rt.area ? ` · ${escapeHtml(rt.area)}` : ''
                  }</p>
                </div>
                ${
                  rt.phone
                    ? `<a class="small-link" href="${whatsappUrl(rt.phone)}" target="_blank" rel="noopener noreferrer">WhatsApp</a>`
                    : '<span class="small-link muted">Kontak [PLACEHOLDER]</span>'
                }
              </article>
            `,
          )
          .join('')
      : '<p class="muted">Daftar RT menunggu konfirmasi pengurus. [PLACEHOLDER]</p>';
  }

  const services = document.querySelector('[data-services]');
  if (services) {
    services.innerHTML = padukuhan.services
      .map((service) => {
        const isMobileNumber = (value) =>
          Boolean(value) && /^(08|628)/.test(String(value).replace(/\D/g, ''));
        const waTarget =
          service.whatsapp ||
          (isMobileNumber(service.secondaryPhone) ? service.secondaryPhone : null) ||
          (isMobileNumber(service.phone) ? service.phone : null);
        const wa = whatsappUrl(waTarget);
        const telPrimary =
          !service.waOnly && service.phone ? service.phone.replace(/[^+\d]/g, '') : '';
        return `
          <article class="service-card">
            <div class="service-card-head">
              ${
                service.logo
                  ? `<img class="service-logo" src="${escapeHtml(service.logo)}" alt="Logo ${escapeHtml(service.name)}" loading="lazy">`
                  : ''
              }
              <h3>${escapeHtml(service.name)}</h3>
            </div>
            <p>${service.phone ? escapeHtml(service.phone) : 'Telepon: Belum diisi [PLACEHOLDER]'}${
              service.secondaryPhone ? ` · ${escapeHtml(service.secondaryPhone)}` : ''
            }</p>
            ${service.note ? `<p class="note" style="margin-top:4px">${escapeHtml(service.note)}</p>` : ''}
            ${
              telPrimary || wa || service.email
                ? `<div class="button-row service-actions">
                    ${wa ? `<a class="pill-btn pill-btn-navy" href="${wa}" target="_blank" rel="noopener noreferrer">WhatsApp</a>` : ''}
                    ${telPrimary ? `<a class="pill-btn" href="tel:${escapeHtml(telPrimary)}">Telepon</a>` : ''}
                    ${service.email ? `<a class="pill-btn" href="mailto:${escapeHtml(service.email)}">Email</a>` : ''}
                  </div>`
                : ''
            }
            ${
              service.source
                ? `<a class="data-source" href="${escapeHtml(service.source)}" target="_blank" rel="noopener noreferrer">Sumber data</a>`
                : ''
            }
          </article>
        `;
      })
      .join('');
  }

  const map = document.querySelector('[data-balai-map]');
  const route = mapsRoute(dukuh.latitude, dukuh.longitude);
  if (map && route) {
    map.href = route;
    map.hidden = false;
  }
}

function renderBerita() {
  const igLink = document.querySelector('[data-berita-ig-link]');
  if (igLink && padukuhan.instagram?.url) {
    igLink.href = padukuhan.instagram.url;
  }

  const existing = document.querySelector('script[data-elfsight-platform]');
  if (!existing) {
    const script = document.createElement('script');
    script.src = 'https://elfsightcdn.com/platform.js';
    script.async = true;
    script.dataset.elfsightPlatform = 'true';
    document.head.appendChild(script);
  } else if (window.eapps?.reinit) {
    window.eapps.reinit();
  }
}

function renderPengurus() {
  const root = document.querySelector('[data-org-chart]');
  if (!root) return;

  const getInitials = (name = '') => {
    const clean = String(name)
      .replace(/^Bapak\s+/i, '')
      .trim();
    return clean ? clean.charAt(0).toUpperCase() : 'R';
  };

  const renderAvatar = (photo, name) => `
    <div class="org-avatar-inner">
      ${
        photo
          ? `<img class="org-avatar-img" src="${escapeHtml(photo)}" alt="Foto ${escapeHtml(name)}" loading="lazy">`
          : `<div class="org-avatar-fallback" aria-hidden="true">${escapeHtml(getInitials(name))}</div>`
      }
    </div>
    <img class="org-frame-overlay" src="/images/bingkai-pengurus.png" alt="" aria-hidden="true" loading="lazy">
  `;

  const renderNode = ({ role, name, photo, phone, area, isTop = false }) => {
    const wa = whatsappUrl(phone);
    return `
      <article class="org-node ${isTop ? 'org-node-dukuh' : ''}">
        <div class="org-avatar">${renderAvatar(photo, name)}</div>
        <span class="org-role">${escapeHtml(role)}</span>
        <h3 class="org-name">${escapeHtml(name || 'Belum diisi [PLACEHOLDER]')}</h3>
        ${area ? `<p class="org-area">${escapeHtml(area)}</p>` : ''}
        ${
          wa
            ? `<div class="org-actions"><a class="pill-btn pill-btn-navy" href="${wa}" target="_blank" rel="noopener noreferrer">WhatsApp</a></div>`
            : ''
        }
      </article>
    `;
  };

  const dukuh = padukuhan.dukuh;
  const midRoles = padukuhan.rt.filter((item) => item.label.startsWith('Ketua RW'));
  const rtRoles = padukuhan.rt.filter((item) => item.label.startsWith('RT '));

  root.innerHTML = `
    <div class="org-tier org-tier-top">
      ${renderNode({
        role: 'Dukuh Regedeg',
        name: dukuh.name ? `Bapak ${dukuh.name}` : 'Dukuh Regedeg',
        photo: dukuh.photo,
        phone: dukuh.phone,
        area: 'Kepala Kewilayahan Padukuhan Regedeg',
        isTop: true,
      })}
    </div>

    <div class="org-stem" aria-hidden="true"></div>

    ${
      midRoles.length
        ? `<div class="org-tier org-tier-mid">
            ${midRoles
              .map((item) =>
                renderNode({
                  role: item.label,
                  name: item.name,
                  photo: item.photo,
                  phone: item.phone,
                  area: item.area,
                }),
              )
              .join('')}
          </div>
          <div class="org-stem" aria-hidden="true"></div>`
        : ''
    }

    <div class="org-tier-label">Ketua Rukun Tetangga (RT)</div>
    <div class="org-stem org-stem-short" aria-hidden="true"></div>
    <div class="org-rt-tree">
      ${[rtRoles.slice(0, 2), rtRoles.slice(2, 4), rtRoles.slice(4)]
        .filter((row) => row.length > 0)
        .map((row, idx, allRows) => {
          const isPair = row.length === 2;
          const hasNext = idx < allRows.length - 1;
          return `
            <div class="org-rt-row ${isPair ? 'org-rt-row-pair' : 'org-rt-row-single'} ${
              hasNext ? 'has-next' : ''
            }">
              ${row
                .map((item) =>
                  renderNode({
                    role: item.label,
                    name: item.name,
                    photo: item.photo,
                    phone: item.phone,
                    area: item.area,
                  }),
                )
                .join('')}
            </div>
          `;
        })
        .join('')}
    </div>
  `;
}

// ============================================================================
// INISIALISASI
// ============================================================================

const pageRenderers = {
  home: renderHome,
  profil: renderProfile,
  pengurus: renderPengurus,
  umkm: renderUmkm,
  peta: renderMap,
  berita: renderBerita,
  kontak: renderContacts,
};

function renderCurrentPage(pageId) {
  pageRenderers[pageId]?.();
}

renderLayout();
renderCurrentPage(document.body.dataset.page || 'home');
setupNavigationSystem();
setupScrollReveal();
