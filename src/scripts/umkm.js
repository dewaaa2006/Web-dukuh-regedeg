import { umkm, umkmCategories, umkmHighlights } from '../data/umkm.js';
import { escapeHtml, whatsappUrl } from './utils.js';

export function renderUmkm() {
  const highlights = document.querySelector('[data-umkm-highlight]');
  if (highlights) highlights.innerHTML = umkmHighlights.map((item) => `<article class="data-highlight"><div><p class="eyebrow">Kegiatan usaha yang tercatat</p><h2>${escapeHtml(item.title)}</h2><p>${escapeHtml(item.description)}</p><a class="data-source" href="${escapeHtml(item.source)}" target="_blank" rel="noopener noreferrer">${escapeHtml(item.sourceLabel)}</a></div><figure><img src="/images/gunungkidul-fields.jpg" alt="Foto rujukan pertanian Gunungkidul, bukan dokumentasi lahan KWT Regedeg" loading="lazy"><figcaption class="photo-credit">Foto rujukan Gunungkidul, bukan lahan KWT Regedeg · <a href="https://commons.wikimedia.org/wiki/File:Corn_fields_in_a_rocky_valley.jpg" target="_blank" rel="noopener noreferrer">Rovitavare · CC BY-SA 4.0</a></figcaption></figure></article>`).join('');
  const filters = document.querySelector('[data-umkm-filters]');
  const list = document.querySelector('[data-umkm-list]');
  if (!filters || !list) return;
  let selected = 'all';
  const draw = () => {
    filters.innerHTML = umkmCategories.map((category) => `<button class="filter-chip ${selected === category.id ? 'is-selected' : ''}" type="button" data-category="${category.id}" aria-pressed="${selected === category.id}">${escapeHtml(category.label)}</button>`).join('');
    const entries = selected === 'all' ? umkm : umkm.filter((item) => item.category === selected);
    list.innerHTML = entries.length ? entries.map((item) => {
      const wa = whatsappUrl(item.phone, `Halo, saya ingin bertanya tentang ${item.name} dari website Padukuhan Regedeg.`);
      return `<article class="content-card business-card"><img src="${escapeHtml(item.image || '/images/pangan-regedeg.svg')}" alt="${escapeHtml(item.name)}${item.image ? '' : ', foto asli menunggu pemilik'}" loading="lazy"><div class="content-card-body"><span class="tag">${escapeHtml(item.categoryLabel || '[PLACEHOLDER]')}</span><h2>${escapeHtml(item.name)}</h2><p class="business-meta">Pemilik: ${escapeHtml(item.owner || '[PLACEHOLDER]')} · ${escapeHtml(item.rt || '[PLACEHOLDER]')}</p><p>${escapeHtml(item.description || '[PLACEHOLDER]')}</p><p><strong>Harga:</strong> ${escapeHtml(item.price || '[PLACEHOLDER]')} · <strong>Status:</strong> ${escapeHtml(item.availability || '[PLACEHOLDER]')}</p>${wa ? `<a class="button button-primary" href="${wa}" target="_blank" rel="noopener noreferrer">Pesan via WhatsApp</a>` : '<span class="button button-disabled" aria-disabled="true">Kontak menunggu konfirmasi</span>'}</div></article>`;
    }).join('') : `<div class="empty-panel empty-wide"><figure class="reference-food"><img src="/images/gunungkidul-tiwul.jpg" alt="Foto tiwul khas Gunungkidul, bukan produk UMKM Regedeg" loading="lazy"><figcaption class="photo-credit">Foto rujukan pangan Gunungkidul · <a href="https://commons.wikimedia.org/wiki/File:Tiwul.JPG" target="_blank" rel="noopener noreferrer">PL09Puryono · CC BY-SA 3.0</a> · bukan produk UMKM Regedeg</figcaption></figure><div><span class="empty-icon" aria-hidden="true">⌂</span><h2>${umkm.length ? 'Belum ada usaha di kategori ini' : 'Katalog UMKM sedang disiapkan'}</h2><p>Data usaha, harga, foto, dan nomor WhatsApp akan dimuat setelah dikonfirmasi oleh pemilik. Foto di samping hanya rujukan pangan daerah, bukan produk terdaftar Regedeg.</p><strong>[PLACEHOLDER]</strong></div></div>`;
    filters.querySelectorAll('button').forEach((button) => button.addEventListener('click', () => { selected = button.dataset.category; draw(); }));
  };
  draw();
}
