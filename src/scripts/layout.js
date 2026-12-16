import { padukuhan } from '../data/padukuhan.js';
import { whatsappUrl } from './utils.js';

const pages = [
  ['index.html', 'Beranda', 'home'],
  ['profil.html', 'Profil & kegiatan', 'profil'],
  ['umkm.html', 'UMKM warga', 'umkm'],
  ['peta.html', 'Peta padukuhan', 'peta'],
  ['kontak.html', 'Info warga & kontak', 'kontak'],
];

export function renderLayout() {
  const current = document.body.dataset.page || 'home';
  const links = pages.map(([href, label, id]) => `<a class="nav-link ${current === id ? 'is-active' : ''}" href="${href}" ${current === id ? 'aria-current="page"' : ''}>${label}</a>`).join('');
  const header = document.querySelector('[data-site-header]');
  if (header) header.innerHTML = `<header class="site-header"><div class="container header-inner"><a class="brand" href="index.html" aria-label="Padukuhan Regedeg, beranda"><span class="brand-mark">R</span><span>Padukuhan <strong>Regedeg</strong></span></a><button class="menu-toggle" type="button" aria-expanded="false" aria-controls="site-nav" aria-label="Buka menu"><span aria-hidden="true">☰</span><span data-menu-label>Menu</span></button><nav class="site-nav" id="site-nav" aria-label="Navigasi utama">${links}</nav></div></header>`;
  const footer = document.querySelector('[data-site-footer]');
  const helpUrl = whatsappUrl(padukuhan.dukuh.phone, 'Halo, saya ingin bertanya mengenai Padukuhan Regedeg.');
  const helpTarget = helpUrl ? `href="${helpUrl}" target="_blank" rel="noopener noreferrer"` : 'href="kontak.html"';
  const helpLabel = helpUrl ? 'WhatsApp Dukuh' : 'Info kontak warga';
  if (footer) footer.innerHTML = `<footer class="site-footer"><div class="container footer-inner"><div><a class="brand footer-brand" href="index.html"><span class="brand-mark">R</span><span>Padukuhan <strong>Regedeg</strong></span></a><p>Giripanggung, Tepus, Gunungkidul, DIY</p></div><nav class="footer-links" aria-label="Tautan halaman">${links}</nav><p class="copyright">© ${new Date().getFullYear()} Padukuhan Regedeg</p></div></footer><a class="floating-help" ${helpTarget} aria-label="${helpLabel}">${helpLabel}</a>`;

  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#site-nav');
  toggle?.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!open));
    toggle.setAttribute('aria-label', open ? 'Buka menu' : 'Tutup menu');
    const label = toggle.querySelector('[data-menu-label]');
    if (label) label.textContent = open ? 'Menu' : 'Tutup';
    nav?.classList.toggle('is-open', !open);
  });
  nav?.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
    toggle?.setAttribute('aria-expanded', 'false');
    nav.classList.remove('is-open');
    const label = toggle?.querySelector('[data-menu-label]');
    if (label) label.textContent = 'Menu';
  }));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && nav?.classList.contains('is-open')) {
      nav.classList.remove('is-open');
      toggle?.setAttribute('aria-expanded', 'false');
      const label = toggle?.querySelector('[data-menu-label]');
      if (label) label.textContent = 'Menu';
      toggle?.focus();
    }
  });
}
