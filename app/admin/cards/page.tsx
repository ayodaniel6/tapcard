import { headers } from "next/headers";
import { Suspense } from "react";
import QRCode from "qrcode";
import { requireAdmin } from "@/lib/admin";
import { withProfilesAccess, type Profile } from "@/lib/profiles";

export default function CardsPage() {
  return (
    <Suspense fallback={<p className="text-sm text-muted">Loading…</p>}>
      <Cards />
    </Suspense>
  );
}

/** The address printed into QR codes: your own domain if set, otherwise the one this page is served from. */
async function siteOrigin() {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "");
  if (configured && !/localhost|127\.0\.0\.1/.test(configured)) return configured;
  const h = await headers();
  const host = h.get("x-forwarded-host") ?? h.get("host") ?? "localhost:3000";
  const proto = h.get("x-forwarded-proto") ?? (host.startsWith("localhost") ? "http" : "https");
  return `${proto}://${host}`;
}

async function makeQr(url: string) {
  const [svg, png] = await Promise.all([
    QRCode.toString(url, { type: "svg", margin: 1, errorCorrectionLevel: "M" }),
    QRCode.toDataURL(url, { width: 1200, margin: 2, errorCorrectionLevel: "M" }),
  ]);
  return { svg, png, svgHref: `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}` };
}

async function Cards() {
  await requireAdmin();
  const origin = await siteOrigin();

  let profiles: Profile[] = [];
  let error: string | null = null;
  const res = await withProfilesAccess((db) => db.from("profiles").select("*").order("name"));
  if (res.error) error = `Couldn't load profiles: ${res.error.message}. Run supabase/lock-down.sql in Supabase.`;
  else profiles = (res.data ?? []) as Profile[];

  const items = await Promise.all([
    { key: "__portfolio", title: "Portfolio", subtitle: "Your home page", url: `${origin}/`, file: "portfolio" },
    ...profiles.map((p) => ({
      key: p.token,
      title: p.name,
      subtitle: [p.role, p.company].filter(Boolean).join(" · ") || "Card",
      url: `${origin}/card/${encodeURIComponent(p.token)}`,
      file: `card-${p.token}`,
      profile: p,
    })),
  ].map(async (item) => ({ ...item, qr: await makeQr(item.url) })));

  return (
    <>
      <div>
        <h1 className="text-3xl font-light tracking-tight">Cards &amp; QR codes</h1>
        <p className="mt-1 max-w-2xl text-sm text-muted">
          One QR code per card profile. Download the PNG for printing or sharing, or the SVG for designers and large prints.
          Codes point to <span className="font-mono text-ink">{origin}</span>
          {origin.includes("vercel.app") && <> — set NEXT_PUBLIC_SITE_URL once you have your own domain, then reprint.</>}
        </p>
      </div>

      {error && <p className="mt-8 border border-signal bg-signal-soft px-4 py-3 text-sm">{error}</p>}

      <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <li key={item.key} className="flex flex-col border border-line bg-panel p-5">
            <div
              className="mx-auto w-full max-w-[220px] bg-white p-2 [&_svg]:block [&_svg]:h-auto [&_svg]:w-full"
              dangerouslySetInnerHTML={{ __html: item.qr.svg }}
            />
            <h2 className="mt-5 font-medium">{item.title}</h2>
            <p className="mt-0.5 text-sm text-muted">{item.subtitle}</p>
            {"profile" in item && item.profile && (
              <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.12em] text-faint">
                Token: {item.profile.token}
                {item.profile.show_portfolio === false && " · portfolio button hidden"}
              </p>
            )}
            <a
              href={item.url}
              target="_blank"
              className="mt-3 truncate font-mono text-[11px] text-muted underline decoration-line underline-offset-4 hover:text-signal"
            >
              {item.url.replace(/^https?:\/\//, "")}
            </a>
            <div className="mt-auto flex gap-2 pt-5 font-mono text-[11px] uppercase tracking-[0.12em]">
              <a
                href={item.qr.png}
                download={`${item.file}-qr.png`}
                className="flex-1 bg-ink py-2.5 text-center text-paper transition-colors hover:bg-signal"
              >
                PNG ↓
              </a>
              <a
                href={item.qr.svgHref}
                download={`${item.file}-qr.svg`}
                className="flex-1 border border-line py-2.5 text-center transition-colors hover:border-ink"
              >
                SVG ↓
              </a>
            </div>
          </li>
        ))}
      </ul>

      <section className="mt-14 max-w-2xl border-t border-line pt-6 text-sm leading-relaxed text-muted">
        <h2 className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink">Add or change a card</h2>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5">
          <li>In Supabase, open Table Editor → <code>profiles</code> → Insert row (or edit an existing one).</li>
          <li>
            Pick a short <code>token</code> with no spaces, e.g. <code>daniel</code>, <code>daniel-personal</code>, <code>candel</code>.
            It becomes the end of the link.
          </li>
          <li>
            Fill in name, role, company, bio, phone, email, and optionally <code>website</code> and <code>linkedin</code>. For a company card, set{" "}
            <code>show_portfolio</code> to false.
          </li>
          <li>Reload this page. Its QR code appears here.</li>
        </ol>
        <p className="mt-3">Changing a card&apos;s details never breaks its QR code. Changing its token does.</p>
      </section>
    </>
  );
}
