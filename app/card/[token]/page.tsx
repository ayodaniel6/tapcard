import LeadForm from "./LeadForm";

type CardProfile = {
  name: string;
  role: string;
  company: string;
  bio: string;
  phone: string;
  email: string;
};

// Phase 1: hardcoded. Later this comes from a database, keyed by `token`.
const SAMPLE_PROFILE: CardProfile = {
  name: "Ada Okafor",
  role: "Product Designer",
  company: "Northwind Studio",
  bio: "I design calm interfaces for messy problems. Currently building tools for independent teams.",
  phone: "+234 801 234 5678",
  email: "ada@northwind.studio",
};

export const instant = false;

export default async function CardPage({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  const { token } = await params;

  // For now every token shows the same profile. Later, `token` will look up
  // the right person in the database.
  const profile = SAMPLE_PROFILE;

  return (
    <main className="min-h-screen bg-slate-950 text-white flex justify-center px-4 py-10">
      <div className="w-full max-w-md">
        {/* Identity block */}
        <div className="flex flex-col items-center text-center">
          <div className="w-24 h-24 rounded-full bg-slate-800 flex items-center justify-center text-3xl font-semibold">
            {profile.name.charAt(0)}
          </div>
          <h1 className="mt-4 text-2xl font-bold">{profile.name}</h1>
          <p className="text-slate-400">{profile.role}</p>
          <p className="text-slate-500 text-sm">{profile.company}</p>
        </div>

        {/* Bio */}
        <p className="mt-6 text-center text-slate-300 text-sm leading-relaxed">
          {profile.bio}
        </p>

        {/* Contact rows */}
        <div className="mt-8 space-y-2">
          <a
            href={`tel:${profile.phone.replace(/\s/g, "")}`}
            className="block rounded-xl bg-slate-900 px-4 py-3 text-sm hover:bg-slate-800 transition"
          >
            <span className="text-slate-500">Phone</span>
            <span className="block text-white">{profile.phone}</span>
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="block rounded-xl bg-slate-900 px-4 py-3 text-sm hover:bg-slate-800 transition"
          >
            <span className="text-slate-500">Email</span>
            <span className="block text-white">{profile.email}</span>
          </a>
        </div>

{/* Save contact — hits the vCard endpoint which triggers a download */}
<a
  href={`/api/vcard/${token}`}
  className="mt-8 w-full rounded-full bg-white text-slate-950 font-semibold py-4 hover:bg-slate-200 transition block text-center"
>
  Save Contact
</a>

{/* Passive lead capture — collapsed by default */}
<LeadForm token={token} />

{/* Tiny debug line so you can see the token flowing through */}
<p className="mt-6 text-center text-xs text-slate-600">
  token: {token}
</p>
        {/* Tiny debug line so you can see the token flowing through */}
        <p className="mt-6 text-center text-xs text-slate-600">
          token: {token}
        </p>
      </div>
    </main>
  );
}