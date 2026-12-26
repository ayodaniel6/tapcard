-- Privacy lock-down: run in Supabase → SQL Editor AFTER the matching code is deployed
-- (otherwise cards stop loading until it is). Safe to run more than once.
--
-- Card pages and the lead form now use the server-side secret key, so the public
-- key no longer needs any access to `profiles` or `leads`.

-- The server-side key needs these.
grant select on public.profiles to service_role;
grant select, insert on public.leads to service_role;

-- Visitors (publishable key) can no longer list cards or touch leads.
revoke all on public.profiles from anon, authenticated;
revoke all on public.leads from anon, authenticated;

-- Belt and braces: with RLS on and no policies, the public key sees nothing even if
-- a grant is added back by mistake. The secret key bypasses RLS.
alter table public.profiles enable row level security;
alter table public.leads enable row level security;
