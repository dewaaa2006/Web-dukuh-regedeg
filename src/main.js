import 'leaflet/dist/leaflet.css';
import './styles/main.css';
import { renderLayout } from './scripts/layout.js';
import { renderHome } from './scripts/home.js';
import { renderProfile } from './scripts/profil.js';
import { renderUmkm } from './scripts/umkm.js';
import { renderMap } from './scripts/map.js';
import { renderContacts } from './scripts/kontak.js';

renderLayout();
const page = document.body.dataset.page;
if (page === 'home') renderHome();
if (page === 'profil') renderProfile();
if (page === 'umkm') renderUmkm();
if (page === 'peta') renderMap();
if (page === 'kontak') renderContacts();
