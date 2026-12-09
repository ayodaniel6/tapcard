type CardProfile = {
  name: string;
  role: string;
  company: string;
  bio: string;
  phone: string;
  email: string;
};

const SAMPLE_PROFILE: CardProfile = {
  name: "Ada Okafor",
  role: "Product Designer",
  company: "Northwind Studio",
  bio: "I design calm interfaces for messy problems. Currently building tools for independent teams.",
  phone: "+234 801 234 5678",
  email: "ada@northwind.studio",
};

function buildVCard(profile: CardProfile): string {
  // vCard 3.0 — the most widely compatible version across iOS and Android.
  // Lines are CRLF-terminated per spec; \r\n is intentional.
  const lines = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `FN:${profile.name}`,
    `N:${profile.name.split(" ").slice(1).join(" ")};${profile.name.split(" ")[0]};;;`,
    `ORG:${profile.company}`,
    `TITLE:${profile.role}`,
    `TEL;TYPE=CELL:${profile.phone.replace(/\s/g, "")}`,
    `EMAIL;TYPE=WORK:${profile.email}`,
    `NOTE:${profile.bio}`,
    "END:VCARD",
  ];
  return lines.join("\r\n");
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ token: string }> }
) {
  const { token } = await params;

  // Token isn't used yet — same profile for everyone. Later: look up by token.
  void token;
  const profile = SAMPLE_PROFILE;

  const vcard = buildVCard(profile);

  return new Response(vcard, {
    status: 200,
    headers: {
      "Content-Type": "text/vcard; charset=utf-8",
      "Content-Disposition": `attachment; filename="${profile.name.replace(/\s/g, "_")}.vcf"`,
      // No caching during dev — change the profile and refresh, you get the new one.
      "Cache-Control": "no-store",
    },
  });
}