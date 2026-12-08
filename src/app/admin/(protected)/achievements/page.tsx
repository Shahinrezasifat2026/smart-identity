import { requireAdmin } from "@/lib/auth";
import { getAdminPrimaryProfile } from "@/lib/profile-data";
import { AchievementsManager } from "@/components/admin/managers/AchievementsManager";

export const dynamic = "force-dynamic";

export default async function AdminAchievementsPage() {
  const admin = await requireAdmin();
  const profile = await getAdminPrimaryProfile(admin.id);
  if (!profile) return <p className="text-sm text-zinc-600">No profile found.</p>;

  return <AchievementsManager profileId={profile.id} items={profile.achievements} />;
}
