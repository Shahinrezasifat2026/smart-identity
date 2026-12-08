import { requireAdmin } from "@/lib/auth";
import { getAdminPrimaryProfile } from "@/lib/profile-data";
import { ProfileManager } from "@/components/admin/managers/ProfileManager";

export const dynamic = "force-dynamic";

export default async function AdminProfilePage() {
  const admin = await requireAdmin();
  const profile = await getAdminPrimaryProfile(admin.id);

  if (!profile) {
    return <p className="text-sm text-zinc-600">No profile found.</p>;
  }

  return <ProfileManager profile={profile} />;
}
