create table public.leads (
  id uuid primary key default gen_random_uuid(),
  site text not null,
  email text not null,
  country_code text check (country_code ~ '^[A-Z]{2}$'),
  source text,
  locale text,
  created_at timestamptz not null default now(),
  unsubscribed_at timestamptz
);

create unique index leads_site_email_country_key
  on public.leads (site, email, coalesce(country_code, ''));

revoke all on public.leads from anon, authenticated;
