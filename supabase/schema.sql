create extension if not exists "pgcrypto";

create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  category text not null default 'Project',
  year text not null default extract(year from now())::text,
  link text,
  image_url text,
  overview text,
  stack text[] not null default '{}',
  metric_value text,
  metric_label text,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.certificates (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text not null default 'Technical & Learning',
  issuer text not null default '',
  year text not null default extract(year from now())::text,
  image_url text,
  file_url text,
  description text,
  skills text[] not null default '{}',
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

alter table public.certificates add column if not exists category text not null default 'Technical & Learning';

alter table public.projects enable row level security;
alter table public.certificates enable row level security;

grant usage on schema public to anon, authenticated;
grant select on public.projects, public.certificates to anon, authenticated;
grant insert, update, delete on public.projects, public.certificates to authenticated;

drop policy if exists "Public can read projects" on public.projects;
drop policy if exists "Admin manages projects" on public.projects;
drop policy if exists "Public can read certificates" on public.certificates;
drop policy if exists "Admin manages certificates" on public.certificates;
create policy "Public can read projects" on public.projects for select to anon, authenticated using (true);
create policy "Admin manages projects" on public.projects for all to authenticated using ((auth.jwt() ->> 'email') = 'hmdkaptr@gmail.com') with check ((auth.jwt() ->> 'email') = 'hmdkaptr@gmail.com');
create policy "Public can read certificates" on public.certificates for select to anon, authenticated using (true);
create policy "Admin manages certificates" on public.certificates for all to authenticated using ((auth.jwt() ->> 'email') = 'hmdkaptr@gmail.com') with check ((auth.jwt() ->> 'email') = 'hmdkaptr@gmail.com');
