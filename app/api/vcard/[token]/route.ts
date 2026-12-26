import { getProfileByToken, toUrl, type Profile } from "@/lib/profiles";

function buildVCard(profile: Profile): string {
  const lines = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `FN:${profile.name}`,
    `N:${profile.name.split(" ").slice(1).join(" ")};${profile.name.split(" ")[0]};;;`,
  ];
  if (profile.company) lines.push(`ORG:${profile.company}`);
  if (profile.role) lines.push(`TITLE:${profile.role}`);
  if (profile.phone) lines.push(`TEL;TYPE=CELL:${profile.phone.replace(/\s/g, "")}`);
  if (profile.email) lines.push(`EMAIL;TYPE=WORK:${profile.email}`);
  const website = toUrl(profile.website);
  const linkedin = profile.linkedin?.trim()
    ? toUrl(profile.linkedin, /linkedin\.com/i.test(profile.linkedin) ? "https://" : "https://www.linkedin.com/")
    : null;
  if (website) lines.push(`URL:${website}`);
  if (linkedin) lines.push(`URL;TYPE=LinkedIn:${linkedin}`);
  if (profile.bio) lines.push(`NOTE:${profile.bio}`);
  lines.push("END:VCARD");
  return lines.join("\r\n");
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ token: string }> }
) {
  const { token } = await params;
  const profile = await getProfileByToken(token);

  if (!profile) {
    return new Response("Not found", { status: 404 });
  }

  const vcard = buildVCard(profile);

  return new Response(vcard, {
    status: 200,
    headers: {
      "Content-Type": "text/vcard; charset=utf-8",
      "Content-Disposition": `attachment; filename="${profile.name.replace(/\s/g, "_")}.vcf"`,
      "Cache-Control": "no-store",
    },
  });
}