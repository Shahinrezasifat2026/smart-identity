import Link from "next/link";
import { getDefaultPublicProfile } from "@/lib/profile-data";
import { getBaseUrl } from "@/lib/utils";
import { ProfileView } from "@/components/public/ProfileView";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  let profile = null;
  try {
    profile = await getDefaultPublicProfile();
  } catch {
    profile = null;
  }

  if (!profile) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-zinc-50 px-6">
        <div className="max-w-md w-full border border-zinc-200 bg-white p-8 text-center">
          <p className="text-xs font-mono uppercase tracking-[0.2em] text-zinc-500">
            SMART IDENTITY
          </p>
          <h1 className="mt-3 text-2xl font-serif text-zinc-950">
            Digital Identity Platform
          </h1>
          <p className="mt-2 text-sm text-zinc-600">
            No published profile is configured yet. Sign in to the administrator
            dashboard to publish your profile.
          </p>
          <Link
            href="/admin/login"
            className="mt-6 inline-flex items-center justify-center bg-zinc-950 px-5 py-2.5 text-sm font-medium text-white hover:bg-zinc-800 transition-colors"
          >
            Admin Sign In
          </Link>
        </div>
      </main>
    );
  }

  const profileUrl = `${getBaseUrl()}/profile/${profile.slug}`;
  return <ProfileView profile={profile} profileUrl={profileUrl} />;
}
