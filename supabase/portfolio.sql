-- Portfolio content: run this once in Supabase → SQL Editor → New query → Run.
-- Creates the `entries` table (projects + field log), the public `media` bucket
-- for photos, and seeds the five projects from the CV as published entries.

create table if not exists public.entries (
  id            uuid primary key default gen_random_uuid(),
  kind          text not null check (kind in ('project', 'log')),
  slug          text not null unique,
  title         text not null,
  summary       text not null default '',
  body          text not null default '',
  specs         jsonb not null default '[]'::jsonb,   -- [{ "label": "...", "value": "..." }]
  cover_url     text,
  published     boolean not null default false,
  published_at  date not null default current_date,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);

create index if not exists entries_kind_published_idx
  on public.entries (kind, published, published_at desc);

alter table public.entries enable row level security;

-- Newer Supabase projects don't grant table access to API roles automatically.
grant select on public.entries to anon, authenticated;
grant all on public.entries to service_role;

-- Visitors (publishable key) can read published entries only.
-- Writing happens server-side with the secret key, which bypasses RLS.
drop policy if exists "Published entries are public" on public.entries;
create policy "Published entries are public"
  on public.entries for select
  to anon, authenticated
  using (published = true);

-- Public image bucket for project photos and diagrams.
insert into storage.buckets (id, name, public)
values ('media', 'media', true)
on conflict (id) do nothing;

-- Starter projects (from the CV). Edit or expand them from /admin.
insert into public.entries (kind, slug, title, summary, body, specs, published, published_at) values
(
  'project', 'dol-motor-starter', 'DOL Motor Starter',
  'A direct-on-line starter wired with a contactor, overload relay and pushbutton control, then tested for protection and starting sequence.',
  E'## Overview\n\nWired a direct-on-line (DOL) starter circuit using a contactor, an overload relay and pushbutton control.\n\n## Testing\n\nTested the protection arrangement and verified the starting sequence.\n\n> Full write-up coming soon: circuit diagram, build photos and lessons learned.',
  '[{"label":"Type","value":"Direct-on-line starter"},{"label":"Switching","value":"Contactor"},{"label":"Protection","value":"Overload relay"},{"label":"Control","value":"Pushbutton start / stop"}]',
  true, '2026-01-01'
),
(
  'project', 'forward-reverse-motor-control', 'Forward–Reverse Motor Control',
  'A motor-reversing circuit with electrical and mechanical interlocking so conflicting direction commands can never be energised together.',
  E'## Overview\n\nBuilt a motor-reversing circuit with electrical and mechanical interlocking to prevent conflicting direction commands.\n\n## Testing\n\nTested and verified the direction-change operation.\n\n> Full write-up coming soon: circuit diagram, build photos and lessons learned.',
  '[{"label":"Type","value":"Reversing starter"},{"label":"Interlock","value":"Electrical + mechanical"},{"label":"Verified","value":"Direction change"}]',
  true, '2026-01-01'
),
(
  'project', 'star-delta-starter', 'Star–Delta Starter',
  'A reduced-voltage starting arrangement using a timer relay to hand over from star to delta.',
  E'## Overview\n\nAssembled a star-delta starter circuit with a timer relay to provide a reduced-voltage starting arrangement.\n\n## Testing\n\nVerified the timed transition from star to the running (delta) state.\n\n> Full write-up coming soon: circuit diagram, build photos and lessons learned.',
  '[{"label":"Type","value":"Star–delta starter"},{"label":"Starting","value":"Reduced voltage"},{"label":"Transition","value":"Timer relay"}]',
  true, '2026-01-01'
),
(
  'project', 'vfd-setup-motor-control', 'VFD Setup & Motor Control',
  'Connected and configured a variable frequency drive for motor speed control, testing operation across frequency settings.',
  E'## Overview\n\nConnected and configured a variable frequency drive (VFD) for motor speed control.\n\n## Testing\n\nTested motor operation at different frequency settings.\n\n> Full write-up coming soon: drive parameters, wiring and lessons learned.',
  '[{"label":"Type","value":"Variable frequency drive"},{"label":"Function","value":"Speed control"},{"label":"Tested","value":"Multiple frequency setpoints"}]',
  true, '2026-01-01'
),
(
  'project', 'iot-electricity-monitoring', 'IoT Electricity Monitoring System',
  'An ESP32 and PZEM-004T prototype that measures electrical consumption and reports it remotely through Telegram.',
  E'## Overview\n\nDeveloped an IoT monitoring prototype using an ESP32 microcontroller and a PZEM-004T energy measurement sensor.\n\n## Remote reporting\n\nIntegrated the Telegram API so readings can be reported remotely.\n\n> Full write-up coming soon: architecture, code and results.',
  '[{"label":"Controller","value":"ESP32"},{"label":"Sensor","value":"PZEM-004T"},{"label":"Reporting","value":"Telegram API"}]',
  true, '2026-01-01'
)
on conflict (slug) do nothing;
