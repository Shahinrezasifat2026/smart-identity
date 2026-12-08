import { requireAdmin } from "@/lib/auth";
import { getAdminPrimaryProfile } from "@/lib/profile-data";
import { AppearanceManager } from "@/components/admin/managers/AppearanceManager";

export const dynamic = "force-dynamic";

export default async function AdminAppearancePage() {
  const admin = await requireAdmin();
  const profile = await getAdminPrimaryProfile(admin.id);
  if (!profile) return <p className="text-sm text-zinc-600">No profile found.</p>;

  return <AppearanceManager profileId={profile.id} theme={profile.themeSetting} />;
}
