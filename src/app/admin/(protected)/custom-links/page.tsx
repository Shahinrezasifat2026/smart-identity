import { requireAdmin } from "@/lib/auth";
import { getAdminPrimaryProfile } from "@/lib/profile-data";
import { CustomLinksManager } from "@/components/admin/managers/CustomLinksManager";

export const dynamic = "force-dynamic";

export default async function AdminCustomLinksPage() {
  const admin = await requireAdmin();
  const profile = await getAdminPrimaryProfile(admin.id);
  if (!profile) return <p className="text-sm text-zinc-600">No profile found.</p>;

  return <CustomLinksManager profileId={profile.id} links={profile.customLinks} />;
}
