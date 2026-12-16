import { padukuhan } from '../data/padukuhan.js';
import { escapeHtml, formatOrPlaceholder } from './utils.js';

export function renderProfile() {
  const set = (selector, value) => { const node = document.querySelector(selector); if (node) node.textContent = value || '[PLACEHOLDER]'; };
  set('[data-profile-overview]', padukuhan.profile.overview);
  set('[data-profile-history]', padukuhan.profile.history);
  set('[data-profile-livelihoods]', padukuhan.profile.livelihoods || 'Mata pencaharian utama warga menunggu konfirmasi. [PLACEHOLDER]');
  const overviewSource = document.querySelector('[data-profile-source]');
  if (overviewSource) overviewSource.innerHTML = `Data jumlah warga/KK/RT dari <a href="${padukuhan.sources.wilayah}" target="_blank" rel="noopener noreferrer">profil wilayah resmi Kalurahan</a>. Data pertanian dari catatan <a href="${padukuhan.sources.kwt}" target="_blank" rel="noopener noreferrer">KWT Ngudi Rahayu</a> dan <a href="${padukuhan.sources.agriculture}" target="_blank" rel="noopener noreferrer">kelompok tani Regedeg</a> pada 2026.`;
  const potentials = document.querySelector('[data-profile-potentials]');
  if (potentials) potentials.innerHTML = padukuhan.potentials.map((item) => `<article class="content-card"><figure><img src="${escapeHtml(item.image)}" alt="Foto rujukan ${escapeHtml(item.category)} di Gunungkidul; bukan foto Regedeg" loading="lazy"><figcaption class="photo-credit">Foto rujukan Gunungkidul, bukan Regedeg · <a href="${escapeHtml(item.source)}" target="_blank" rel="noopener noreferrer">Sumber: ${escapeHtml(item.credit.split(' · ')[0])}</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a></figcaption></figure><div class="content-card-body"><span class="tag">${escapeHtml(item.category)}</span><h3>${escapeHtml(item.title)}</h3><p>${escapeHtml(item.description || 'Deskripsi dan lokasi menunggu konfirmasi warga. [PLACEHOLDER]')}</p>${item.infoSource ? `<a class="data-source" href="${padukuhan.sources[item.infoSource]}" target="_blank" rel="noopener noreferrer">${escapeHtml(item.infoSourceLabel)}</a>` : ''}</div></article>`).join('');
  const routines = document.querySelector('[data-routines]');
  if (routines) routines.innerHTML = padukuhan.routines.map((item) => `<article class="routine-card"><span class="routine-mark" aria-hidden="true">↻</span><div><h3>${escapeHtml(item.title)}</h3><p><strong>Jadwal:</strong> ${escapeHtml(formatOrPlaceholder(item.schedule))}</p><p><strong>Lokasi:</strong> ${escapeHtml(formatOrPlaceholder(item.location))}</p>${item.source ? `<a class="data-source" href="${padukuhan.sources[item.source]}" target="_blank" rel="noopener noreferrer">${escapeHtml(item.sourceLabel)}</a>` : ''}</div></article>`).join('');
}
