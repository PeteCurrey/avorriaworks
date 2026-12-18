-- Avorria website tables. Run once against the project.
-- Every table is RLS on with no anon policy: writes go through the service role
-- in a route handler, never from the browser.

create table if not exists public.demo_requests (
  id          uuid primary key default gen_random_uuid(),
  created_at  timestamptz not null default now(),
  name        text not null,
  email       text not null,
  company     text not null,
  role        text,
  phone       text,
  job_system  text,
  team_size   text,
  problem     text
);
alter table public.demo_requests enable row level security;

create table if not exists public.stack_maps (
  id          uuid primary key default gen_random_uuid(),
  created_at  timestamptz not null default now(),
  email       text not null,
  job_system  text,
  web_built   text,
  team_size   text,
  breaks      text[] not null default '{}'
);
alter table public.stack_maps enable row level security;

create table if not exists public.case_studies (
  id          uuid primary key default gen_random_uuid(),
  created_at  timestamptz not null default now(),
  slug        text not null unique,
  published   boolean not null default false,
  title       text not null,
  sector      text not null,
  tags        text[] not null default '{}',
  image       text not null,
  width       int  not null,
  height      int  not null,
  summary     text not null,
  situation   text not null,
  built       text[] not null default '{}',
  "now"       text not null,
  sort_order  int  not null default 0
);
alter table public.case_studies enable row level security;

-- Published case studies are the only thing the anon key may read.
drop policy if exists "case_studies are public when published" on public.case_studies;
create policy "case_studies are public when published"
  on public.case_studies for select
  to anon, authenticated
  using (published = true);

create index if not exists demo_requests_created_at_idx on public.demo_requests (created_at desc);
create index if not exists stack_maps_created_at_idx    on public.stack_maps (created_at desc);
create index if not exists case_studies_order_idx       on public.case_studies (sort_order, created_at);
