# Kalurahan Giripanggung

Responsive village homepage based on the supplied Stitch HTML. The digital map reads only verified, published place records from Supabase.

## Run locally

1. Install dependencies with `npm install`.
2. Copy `.env.example` to `.env.local`.
3. Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` from the Supabase project.
4. Run `npm run dev`.

The publishable key is intended for browser use. Do not put a Supabase `service_role` key in this app.

## Set up the location table

Run `supabase/schema.sql` in the Supabase SQL Editor. Public visitors can only read rows where `verification_status = 'verified'` and `is_published = true`. There are no public insert, update, or delete policies; maintain records through the Supabase Dashboard until an authenticated admin workflow is added.

For each place, enter WGS84 latitude and longitude in decimal degrees, plus its category, address, verification source, and verification date. Check coordinates against a reliable government or village source and confirm the point on site before setting it to `verified` and publishing it. The site deliberately does not include guessed coordinates for padukuhan, UMKM, schools, or tourist sites.

The initial map view uses the BIG gazetteer coordinate for Kantor Lurah Giripanggung as a regional starting point. Confirm that the office location is still current before treating it as a destination.

## Map tiles

The map uses Leaflet and OpenStreetMap's standard tile service with visible attribution. That public tile service is best-effort and has usage requirements; for a high-traffic production site, configure a tile provider with an appropriate service plan by changing `VITE_MAP_TILE_URL`.
