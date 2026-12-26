# Daniel Ayodeji: portfolio

Personal portfolio for an electrical & electronics engineer (industrial electrical systems, automation, I&C), built with Next.js 16 and Supabase. It also keeps the original TapCard digital business card at `/card/[token]`.

## Pages

| Route | What it is |
| --- | --- |
| `/` | Home: intro, interactive DOL ladder diagram, competencies, selected work, field log, contact |
| `/work`, `/work/[slug]` | Projects, shown as "nameplates" |
| `/log`, `/log/[slug]` | Field Log, a journal of work on the floor |
| `/about` | Experience, toolkit, education, certifications, CV |
| `/admin` | Private editor for writing projects and log entries (password-protected) |
| `/card/[token]` | TapCard contact card + lead capture |

Fixed content (name, experience, skills, links) lives in [`lib/site.ts`](lib/site.ts). Projects and log entries live in Supabase and are written through `/admin`.

## One-time setup

1. **Database**: in Supabase, open *SQL Editor → New query*, paste [`supabase/portfolio.sql`](supabase/portfolio.sql) and run it. This creates the `entries` table, the public `media` image bucket, and five starter projects from the CV.
2. **Environment**: copy `.env.example` values into `.env.local` (and into Vercel → Project → Settings → Environment Variables):
   - `SUPABASE_SECRET_KEY`: Supabase → Project Settings → API Keys → *Secret key*. Server-only; never commit it.
   - `ADMIN_PASSWORD`: a long password for `/admin`.
   - `NEXT_PUBLIC_SITE_URL`: the live URL once deployed.
3. `npm install` then `npm run dev`, and open http://localhost:3000.

## Writing

Go to `/admin`, sign in, and choose **New entry**:

- Pick **Project** or **Field log**. Each starts with a fill-in template.
- Write in the editor with the toolbar (headings, lists, tables, links). Paste or upload images straight into the text; large photos are resized before upload.
- **Nameplate data** adds key specs (e.g. *Rating · 5.5 kW, 415 V*) to the project card.
- **Save draft** keeps it private; **Publish** puts it live immediately.

## Cards & QR codes

Each row in the Supabase `profiles` table is a card at `/card/<token>` (e.g. professional, personal, company). Run [`supabase/cards.sql`](supabase/cards.sql) once to add the optional `website`, `linkedin` and `show_portfolio` fields. Set `show_portfolio` to false on a company card to hide the "View portfolio" button.

`/admin/cards` shows a QR code for the portfolio and for every card, with PNG and SVG downloads. Codes use `NEXT_PUBLIC_SITE_URL` when it is set, otherwise the address the editor is open on.

### Privacy

Card pages, the vCard download and the lead form read and write Supabase on the server with `SUPABASE_SECRET_KEY`, so visitors only ever receive the one card they open. After deploying, run [`supabase/lock-down.sql`](supabase/lock-down.sql) to remove the publishable key's access to `profiles` and `leads`. Until then the code falls back to the publishable key so cards keep working.
