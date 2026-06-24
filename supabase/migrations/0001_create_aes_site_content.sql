-- Run this in your Supabase project's SQL editor when setting up your own
-- instance (see README.md → "Pointing this at your own Supabase project").

create table if not exists public.aes_site_content (
  id integer primary key default 1,
  data jsonb not null,
  updated_at timestamptz not null default now(),
  constraint aes_site_content_single_row check (id = 1)
);

alter table public.aes_site_content enable row level security;

drop policy if exists "Public can read site content" on public.aes_site_content;
create policy "Public can read site content"
  on public.aes_site_content
  for select
  to anon, authenticated
  using (true);

-- Intentionally no insert/update/delete policy for anon or authenticated.
-- All writes go through the `save-content` Edge Function
-- (supabase/functions/save-content), which uses the service role key
-- (bypasses RLS) only after checking an admin token.

comment on table public.aes_site_content is
  'Single-row table holding all editable content for the AES website clone. Public read-only via RLS; writes only via the save-content Edge Function.';

-- After running this, seed the single row with the contents of
-- src/data/defaultContent.js (converted to JSON), e.g.:
--
--   insert into public.aes_site_content (id, data)
--   values (1, '<paste JSON here>'::jsonb);
