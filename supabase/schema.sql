create table if not exists public.map_places (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  category text not null default 'Lainnya',
  address text,
  description text,
  latitude double precision not null check (latitude between -90 and 90),
  longitude double precision not null check (longitude between -180 and 180),
  verification_status text not null default 'pending'
    check (verification_status in ('pending', 'verified', 'rejected')),
  verification_source text,
  verified_at timestamptz,
  is_published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists map_places_public_name_idx
  on public.map_places (name)
  where is_published = true and verification_status = 'verified';

alter table public.map_places enable row level security;

revoke all on table public.map_places from anon, authenticated;
grant select on table public.map_places to anon, authenticated;

drop policy if exists "Public can read verified published map places" on public.map_places;
create policy "Public can read verified published map places"
  on public.map_places
  for select
  to anon, authenticated
  using (is_published = true and verification_status = 'verified');
