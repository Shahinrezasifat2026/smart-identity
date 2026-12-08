import { requireAdmin } from "@/lib/auth";
import { getAdminPrimaryProfile } from "@/lib/profile-data";
import { SocialLinksManager } from "@/components/admin/managers/SocialLinksManager";

export const dynamic = "force-dynamic";

export default async function AdminSocialLinksPage() {
  const admin = await requireAdmin();
  const profile = await getAdminPrimaryProfile(admin.id);
  if (!profile) return <p className="text-sm text-zinc-600">No profile found.</p>;

  return <SocialLinksManager profileId={profile.id} links={profile.socialLinks} />;
}
