
import { notFound } from "next/navigation";
import { getProfileByToken } from "@/lib/profiles";
import LeadForm from "./LeadForm";

export const instant = false;

export default async function CardPage({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  const { token } = await params;
  const profile = await getProfileByToken(token);

  if (!profile) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-slate-950 text-white flex justify-center px-4 py-10">
      <div className="w-full max-w-md">
        <div className="flex flex-col items-center text-center">
          <div className="w-24 h-24 rounded-full bg-slate-800 flex items-center justify-center text-3xl font-semibold">
            {profile.name.charAt(0)}
          </div>
          <h1 className="mt-4 text-2xl font-bold">{profile.name}</h1>
          {profile.role && <p className="text-slate-400">{profile.role}</p>}
          {profile.company && (
            <p className="text-slate-500 text-sm">{profile.company}</p>
          )}
        </div>

        {profile.bio && (
          <p className="mt-6 text-center text-slate-300 text-sm leading-relaxed">
            {profile.bio}
          </p>
        )}

        <div className="mt-8 space-y-2">
          {profile.phone && (
            <a
              href={`tel:${profile.phone.replace(/\s/g, "")}`}
              className="block rounded-xl bg-slate-900 px-4 py-3 text-sm hover:bg-slate-800 transition"
            >
              <span className="text-slate-500">Phone</span>
              <span className="block text-white">{profile.phone}</span>
            </a>
          )}
          {profile.email && (
            <a
              href={`mailto:${profile.email}`}
              className="block rounded-xl bg-slate-900 px-4 py-3 text-sm hover:bg-slate-800 transition"
            >
              <span className="text-slate-500">Email</span>
              <span className="block text-white">{profile.email}</span>
            </a>
          )}
        </div>

        <a
          href={`/api/vcard/${token}`}
          className="mt-8 w-full rounded-full bg-white text-slate-950 font-semibold py-4 hover:bg-slate-200 transition block text-center"
        >
          Save Contact
        </a>

        <LeadForm token={token} ownerName={profile.name} />

        <p className="mt-6 text-center text-xs text-slate-600">
          token: {token}
        </p>
      </div>
    </main>
  );
}
