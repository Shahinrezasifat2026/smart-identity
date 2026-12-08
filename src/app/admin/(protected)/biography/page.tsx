import { requireAdmin } from "@/lib/auth";
import { getAdminPrimaryProfile } from "@/lib/profile-data";
import { BiographyManager } from "@/components/admin/managers/BiographyManager";

export const dynamic = "force-dynamic";

export default async function AdminBiographyPage() {
  const admin = await requireAdmin();
  const profile = await getAdminPrimaryProfile(admin.id);

  if (!profile) {
    return <p className="text-sm text-zinc-600">No profile found.</p>;
  }

  return <BiographyManager profileId={profile.id} biography={profile.biography} />;
}
