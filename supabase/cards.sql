-- Card upgrades: run once in Supabase → SQL Editor → New query → Run.
-- Adds optional website / LinkedIn links and a switch for the "View portfolio" button.
-- Safe to run more than once.

alter table public.profiles add column if not exists website text;
alter table public.profiles add column if not exists linkedin text;
alter table public.profiles add column if not exists show_portfolio boolean not null default true;

-- Let the editor (/admin/cards) read every profile.
grant select on public.profiles to service_role;

-- Tip: for a company card, set show_portfolio to false and put the company site in `website`.
