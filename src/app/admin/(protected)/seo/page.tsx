import { requireAdmin } from "@/lib/auth";
import { getAdminPrimaryProfile } from "@/lib/profile-data";
import { getBaseUrl } from "@/lib/utils";
import { SeoManager } from "@/components/admin/managers/SeoManager";

export const dynamic = "force-dynamic";

export default async function AdminSeoPage() {
  const admin = await requireAdmin();
  const profile = await getAdminPrimaryProfile(admin.id);
  if (!profile) return <p className="text-sm text-zinc-600">No profile found.</p>;

  return (
    <SeoManager
      profileId={profile.id}
      profileName={profile.fullName}
      profileTitle={profile.professionalTitle}
      profileUrl={`${getBaseUrl()}/profile/${profile.slug}`}
      seo={profile.seoSetting}
    />
  );
}
