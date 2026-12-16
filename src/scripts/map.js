import L from 'leaflet';
import { places, placeCategories, mapOverview } from '../data/places.js';
import { escapeHtml, mapsRoute } from './utils.js';

export function renderMap() {
  const mapRoot = document.querySelector('[data-village-map]');
  const list = document.querySelector('[data-place-list]');
  const filters = document.querySelector('[data-place-filters]');
  const search = document.querySelector('[data-place-search]');
  const status = document.querySelector('[data-map-status]');
  if (!mapRoot || !list || !filters) return;
  let selected = 'all';
  const map = L.map(mapRoot, { scrollWheelZoom: false }).setView(mapOverview.center, mapOverview.zoom);
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap contributors</a>' }).addTo(map);
  const markers = new Map();
  const verifiedPlaces = places.filter((item) => Number.isFinite(item.latitude) && Number.isFinite(item.longitude));
  verifiedPlaces.forEach((place) => {
    const marker = L.marker([place.latitude, place.longitude]).addTo(map);
    const route = mapsRoute(place.latitude, place.longitude);
    marker.bindPopup(`<strong>${escapeHtml(place.name)}</strong><p>${escapeHtml(place.address || '')}</p>${route ? `<a href="${route}" target="_blank" rel="noopener noreferrer">Buka rute di Google Maps</a>` : ''}`);
    markers.set(place.id, marker);
  });
  const draw = () => {
    filters.innerHTML = `<button class="filter-chip ${selected === 'all' ? 'is-selected' : ''}" data-category="all" aria-pressed="${selected === 'all'}" type="button">Semua lokasi</button>` + placeCategories.map((cat) => `<button class="filter-chip ${selected === cat.id ? 'is-selected' : ''}" data-category="${cat.id}" aria-pressed="${selected === cat.id}" type="button">${escapeHtml(cat.label)}</button>`).join('');
    const q = (search?.value || '').trim().toLocaleLowerCase('id');
    const visible = places.filter((item) => (selected === 'all' || item.category === selected) && `${item.name} ${item.address || ''} ${item.description || ''}`.toLocaleLowerCase('id').includes(q));
    list.innerHTML = visible.length ? visible.map((item) => {
      const route = mapsRoute(item.latitude, item.longitude);
      const marker = markers.has(item.id);
      const name = marker ? `<button type="button" class="place-name" data-place-id="${escapeHtml(item.id)}">${escapeHtml(item.name)}</button>` : `<strong class="place-name-static">${escapeHtml(item.name)}</strong>`;
      return `<li class="place-item">${name}<p>${escapeHtml(item.categoryLabel || '')}${item.address ? ` · ${escapeHtml(item.address)}` : ''}</p><p>${escapeHtml(item.description || '')}</p>${route ? `<a href="${route}" target="_blank" rel="noopener noreferrer">Buka rute di Google Maps</a>` : '<span class="pin-status">Pin dan rute belum punya koordinat terverifikasi</span>'}${item.source ? ` · <a href="${escapeHtml(item.source)}" target="_blank" rel="noopener noreferrer">Sumber</a>` : ''}</li>`;
    }).join('') : `<li class="empty-panel"><h3>Lokasi tidak ditemukan</h3><p>Coba kata pencarian atau kategori lain.</p></li>`;
    markers.forEach((marker, id) => { if (visible.some((item) => item.id === id)) marker.addTo(map); else marker.remove(); });
    status.textContent = `${verifiedPlaces.length} pin berkoordinat terverifikasi; ${places.length - verifiedPlaces.length} lokasi tercatat tanpa pin GPS.`;
    filters.querySelectorAll('button').forEach((button) => button.addEventListener('click', () => { selected = button.dataset.category; draw(); }));
    list.querySelectorAll('[data-place-id]').forEach((button) => button.addEventListener('click', () => {
      const place = visible.find((item) => item.id === button.dataset.placeId);
      const marker = place && markers.get(place.id);
      if (place && marker) { map.setView([place.latitude, place.longitude], 17); marker.openPopup(); }
    }));
  };
  search?.addEventListener('input', draw);
  draw();
  window.addEventListener('resize', () => map.invalidateSize());
}
