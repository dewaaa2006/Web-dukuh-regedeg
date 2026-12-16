import { padukuhan } from '../data/padukuhan.js';
import { escapeHtml, formatOrPlaceholder, mapsRoute, whatsappUrl } from './utils.js';

export function renderContacts() {
  const dukuh = padukuhan.dukuh;
  const set = (selector, value) => { const node = document.querySelector(selector); if (node) node.textContent = value; };
  set('[data-dukuh-name]', dukuh.name || 'Dukuh Regedeg · [PLACEHOLDER]');
  set('[data-dukuh-address]', formatOrPlaceholder(dukuh.address));
  set('[data-dukuh-hours]', formatOrPlaceholder(dukuh.serviceHours));
  set('[data-balai-address]', formatOrPlaceholder(dukuh.address));
  const dukuhSource = document.querySelector('[data-dukuh-source]');
  if (dukuhSource) dukuhSource.innerHTML = `Nama Dukuh mengacu pada <a href="${padukuhan.sources.dukuh}" target="_blank" rel="noopener noreferrer">daftar pamong Kalurahan Giripanggung</a>. Nomor telepon dan jam layanan belum dipublikasikan.`;
  const actions = document.querySelector('[data-dukuh-actions]');
  if (actions) {
    const wa = whatsappUrl(dukuh.phone, 'Halo, saya ingin bertanya mengenai Padukuhan Regedeg.');
    actions.innerHTML = wa ? `<a class="button button-primary" href="${wa}" target="_blank" rel="noopener noreferrer">WhatsApp Dukuh</a>` : '<span class="button button-disabled" aria-disabled="true">WhatsApp [PLACEHOLDER]</span>';
    if (dukuh.phone) actions.insertAdjacentHTML('beforeend', `<a class="button button-outline" href="tel:${escapeHtml(dukuh.phone)}">Telepon</a>`);
  }
  const rtList = document.querySelector('[data-rt-list]');
  if (rtList) rtList.innerHTML = padukuhan.rt.length ? padukuhan.rt.map((rt) => `<article class="directory-item"><div><strong>${escapeHtml(rt.label)}</strong><p>${escapeHtml(rt.name || '[PLACEHOLDER]')} · ${escapeHtml(rt.area || '[PLACEHOLDER]')}</p></div>${rt.phone ? `<a class="small-link" href="${whatsappUrl(rt.phone)}" target="_blank" rel="noopener noreferrer">Hubungi</a>` : '<span class="small-link muted">Kontak [PLACEHOLDER]</span>'}</article>`).join('') : '<p class="empty-copy">Daftar RT dan kontak ketua menunggu konfirmasi pengurus. [PLACEHOLDER]</p>';
  const services = document.querySelector('[data-services]');
  if (services) services.innerHTML = padukuhan.services.map((service) => `<article class="service-card"><h3>${escapeHtml(service.name)}</h3><p>${service.phone ? escapeHtml(service.phone) : 'Telepon: [PLACEHOLDER]'}</p>${service.phone ? `<a href="tel:${escapeHtml(service.phone)}">Telepon layanan</a>` : ''}${service.email ? `<p><a href="mailto:${escapeHtml(service.email)}">${escapeHtml(service.email)}</a></p>` : ''}${service.source ? `<a class="data-source" href="${escapeHtml(service.source)}" target="_blank" rel="noopener noreferrer">Sumber data</a>` : ''}</article>`).join('');
  const map = document.querySelector('[data-balai-map]');
  const route = mapsRoute(dukuh.latitude, dukuh.longitude);
  if (map && route) { map.href = route; map.hidden = false; }
}
