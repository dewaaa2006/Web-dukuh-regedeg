import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { isSupabaseConfigured, supabase } from './supabase.js';

// BIG gazetteer coordinate for Kantor Lurah Giripanggung, converted from DMS.
// It is only the initial map center; confirm it locally before publishing as a place.
const mapCenter = [-8.100175, 110.690061];
const mapZoom = 14;
const tileUrl = import.meta.env.VITE_MAP_TILE_URL || 'https://tile.openstreetmap.org/{z}/{x}/{y}.png';
const mapStates = new WeakMap();
const initializedMapRoots = new WeakSet();
let verifiedPlaces = [];

function setMapStatus(root, message) {
  const status = root.querySelector('[data-map-status]');
  if (status) status.textContent = message;
}

function isVisible(element) {
  return Boolean(element && element.getClientRects().length);
}

function makePopup(place) {
  const wrapper = document.createElement('div');
  const title = document.createElement('strong');
  title.textContent = place.name;
  wrapper.append(title);

  if (place.address) {
    const address = document.createElement('p');
    address.className = 'mt-1';
    address.textContent = place.address;
    wrapper.append(address);
  }

  const route = document.createElement('a');
  route.className = 'mt-2 inline-block font-semibold text-green-800 underline';
  route.href = `https://www.google.com/maps/dir/?api=1&destination=${place.latitude},${place.longitude}`;
  route.target = '_blank';
  route.rel = 'noopener noreferrer';
  route.textContent = 'Buka rute';
  wrapper.append(route);
  return wrapper;
}

function addPlacesToMap(root, places) {
  const container = root.querySelector('[data-village-map]');
  const state = container && mapStates.get(container);
  if (!state) return;

  for (const { marker } of state.markers.values()) marker.remove();
  state.markers.clear();

  for (const place of places) {
    const marker = L.marker([place.latitude, place.longitude])
      .bindPopup(makePopup(place))
      .addTo(state.map);
    state.markers.set(place.id, { marker, place });
  }
}

function createMap(root) {
  const container = root.querySelector('[data-village-map]');
  if (!container || mapStates.has(container) || !isVisible(root)) return;

  const map = L.map(container, { scrollWheelZoom: false, tap: true }).setView(mapCenter, mapZoom);
  L.tileLayer(tileUrl, {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap contributors</a>',
  }).addTo(map);

  mapStates.set(container, { map, markers: new Map() });
  addPlacesToMap(root, verifiedPlaces);
}

function renderPlaceList(root, places, messageWhenEmpty) {
  const list = root.querySelector('[data-place-list]');
  if (!list) return;
  list.replaceChildren();

  if (!places.length) {
    const empty = document.createElement('li');
    empty.className = 'rounded-md border border-outline-variant bg-surface-container-low p-gutter-md text-body-sm text-on-surface-variant';
    empty.textContent = messageWhenEmpty;
    list.append(empty);
    return;
  }

  for (const place of places) {
    const item = document.createElement('li');
    item.className = 'rounded-md border border-outline-variant bg-surface-container-lowest p-gutter-md';

    const title = document.createElement('button');
    title.type = 'button';
    title.className = 'block text-left font-semibold text-primary hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary';
    title.textContent = place.name;
    title.addEventListener('click', () => {
      const container = root.querySelector('[data-village-map]');
      const state = container && mapStates.get(container);
      const entry = state?.markers.get(place.id);
      if (entry) {
        state.map.setView([place.latitude, place.longitude], 17);
        entry.marker.openPopup();
      }
    });
    item.append(title);

    if (place.category) {
      const category = document.createElement('p');
      category.className = 'mt-1 text-label-sm text-secondary-dark';
      category.textContent = place.category;
      item.append(category);
    }

    if (place.address) {
      const address = document.createElement('p');
      address.className = 'mt-1 text-body-sm text-on-surface-variant';
      address.textContent = place.address;
      item.append(address);
    }

    const route = document.createElement('a');
    route.className = 'mt-2 inline-flex min-h-[40px] items-center font-semibold text-primary underline';
    route.href = `https://www.google.com/maps/dir/?api=1&destination=${place.latitude},${place.longitude}`;
    route.target = '_blank';
    route.rel = 'noopener noreferrer';
    route.textContent = 'Buka rute di Google Maps';
    item.append(route);
    list.append(item);
  }
}

function setupMapRoot(root) {
  const search = root.querySelector('[data-place-search]');
  const filterPlaces = () => {
    const query = (search?.value || '').trim().toLocaleLowerCase('id');
    const visiblePlaces = verifiedPlaces.filter((place) => {
      const searchable = `${place.name} ${place.category || ''} ${place.address || ''}`.toLocaleLowerCase('id');
      return searchable.includes(query);
    });

    const emptyMessage = isSupabaseConfigured
      ? (query ? 'Tidak ada lokasi yang cocok dengan pencarian.' : 'Belum ada lokasi terverifikasi yang dipublikasikan.')
      : 'Peta siap. Hubungkan Supabase untuk memuat lokasi terverifikasi.';
    renderPlaceList(root, visiblePlaces, emptyMessage);
    addPlacesToMap(root, visiblePlaces);
  };

  if (!initializedMapRoots.has(root)) {
    search?.addEventListener('input', filterPlaces);
    initializedMapRoots.add(root);
  }
  filterPlaces();
  createMap(root);
}

async function loadVerifiedPlaces() {
  if (!supabase) return [];

  const { data, error } = await supabase
    .from('map_places')
    .select('id, name, category, address, latitude, longitude')
    .eq('is_published', true)
    .eq('verification_status', 'verified')
    .order('name');

  if (error) throw error;
  return (data || []).filter((place) =>
    Number.isFinite(Number(place.latitude)) &&
    Number.isFinite(Number(place.longitude)) &&
    Number(place.latitude) >= -90 && Number(place.latitude) <= 90 &&
    Number(place.longitude) >= -180 && Number(place.longitude) <= 180,
  ).map((place) => ({
    ...place,
    latitude: Number(place.latitude),
    longitude: Number(place.longitude),
  }));
}

function wireMobileMenus() {
  document.querySelectorAll('[id="mobile-menu-toggle"]').forEach((button) => {
    const drawerId = button.getAttribute('aria-controls');
    const drawer = drawerId && document.getElementById(drawerId);
    const icon = document.getElementById('mobile-menu-icon');
    if (!drawer) return;

    button.addEventListener('click', () => {
      const expanded = button.getAttribute('aria-expanded') === 'true';
      button.setAttribute('aria-expanded', String(!expanded));
      button.setAttribute('aria-label', expanded ? 'Buka menu navigasi' : 'Tutup menu navigasi');
      drawer.classList.toggle('hidden', expanded);
      if (icon) icon.textContent = expanded ? 'menu' : 'close';
    });
  });
}

function wireInternalLinks() {
  document.addEventListener('click', (event) => {
    const link = event.target.closest('a[href^="#"]');
    if (!link) return;

    const requestedId = decodeURIComponent(link.getAttribute('href').slice(1));
    const targetId = requestedId === 'peta-preview' ? 'peta-digital' : requestedId;
    const target = [...document.querySelectorAll('[id]')]
      .find((element) => element.id === targetId && isVisible(element));
    if (!target) return;

    event.preventDefault();
    const drawer = link.closest('#mobile-nav-drawer');
    if (drawer) {
      drawer.classList.add('hidden');
      const toggle = document.querySelector(`[aria-controls="${drawer.id}"]`);
      toggle?.setAttribute('aria-expanded', 'false');
      toggle?.setAttribute('aria-label', 'Buka menu navigasi');
      const icon = document.getElementById('mobile-menu-icon');
      if (icon) icon.textContent = 'menu';
    }
    const stickyHeader = [...document.querySelectorAll('header')].find(isVisible);
    const top = target.getBoundingClientRect().top + window.scrollY - (stickyHeader?.offsetHeight || 0) - 12;
    window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
    history.replaceState(null, '', `#${targetId}`);
  });
}

function addPhotoAttributions() {
  document.querySelectorAll('img[data-image-credit]').forEach((image) => {
    const attribution = document.createElement('div');
    const isOverlay = image.dataset.imagePosition === 'overlay';
    attribution.className = isOverlay
      ? 'absolute top-3 right-3 z-20 max-w-[85%] rounded bg-black/60 px-2 py-1 text-[10px] leading-4 text-white backdrop-blur'
      : 'border-b border-outline-variant bg-surface-container-low px-gutter-sm py-gutter-xs text-[10px] leading-4 text-on-surface-variant';

    const note = document.createElement('span');
    note.textContent = `${image.dataset.imageNote} · `;

    const source = document.createElement('a');
    source.href = image.dataset.imageSource;
    source.target = '_blank';
    source.rel = 'noopener noreferrer';
    source.className = 'underline underline-offset-2';
    source.textContent = image.dataset.imageCredit;

    const separator = document.createElement('span');
    separator.textContent = ' · ';

    const license = document.createElement('a');
    license.href = image.dataset.imageLicenseUrl;
    license.target = '_blank';
    license.rel = 'noopener noreferrer';
    license.className = 'underline underline-offset-2';
    license.textContent = image.dataset.imageLicense;

    const cropNote = document.createElement('span');
    cropNote.textContent = ' · ditampilkan dengan crop tata letak';

    attribution.append(note, source, separator, license, cropNote);

    if (isOverlay) image.parentElement?.append(attribution);
    else image.insertAdjacentElement('afterend', attribution);
  });
}

async function start() {
  addPhotoAttributions();
  wireMobileMenus();
  wireInternalLinks();

  document.querySelectorAll('[data-map-root]').forEach(setupMapRoot);

  try {
    verifiedPlaces = await loadVerifiedPlaces();
    document.querySelectorAll('[data-map-root]').forEach((root) => {
      setupMapRoot(root);
      setMapStatus(root, !isSupabaseConfigured
        ? 'Peta siap. Hubungkan Supabase untuk memuat lokasi terverifikasi.'
        : (verifiedPlaces.length
          ? `${verifiedPlaces.length} lokasi terverifikasi ditampilkan.`
          : 'Belum ada lokasi terverifikasi yang dipublikasikan.'));
    });
  } catch (error) {
    console.error('Supabase map data could not be loaded:', error);
    document.querySelectorAll('[data-map-root]').forEach((root) => {
      setMapStatus(root, 'Data lokasi belum dapat dimuat. Periksa konfigurasi dan kebijakan Supabase.');
    });
  }

  let resizeTimer;
  window.addEventListener('resize', () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => {
      document.querySelectorAll('[data-map-root]').forEach((root) => {
        createMap(root);
        const container = root.querySelector('[data-village-map]');
        const state = container && mapStates.get(container);
        if (state && isVisible(root)) state.map.invalidateSize();
      });
    }, 120);
  });
}

start();
