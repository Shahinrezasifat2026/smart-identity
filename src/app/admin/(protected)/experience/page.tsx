import { requireAdmin } from "@/lib/auth";
import { getAdminPrimaryProfile } from "@/lib/profile-data";
import { ExperienceManager } from "@/components/admin/managers/ExperienceManager";

export const dynamic = "force-dynamic";

export default async function AdminExperiencePage() {
  const admin = await requireAdmin();
  const profile = await getAdminPrimaryProfile(admin.id);
  if (!profile) return <p className="text-sm text-zinc-600">No profile found.</p>;

  return (
    <ExperienceManager
      profileId={profile.id}
      experiences={profile.experiences}
      educations={profile.educations}
      skills={profile.skills}
    />
  );
}
