import { requireAdmin } from "@/lib/auth";
import { getAdminPrimaryProfile } from "@/lib/profile-data";
import { getBaseUrl } from "@/lib/utils";
import { QRManager } from "@/components/admin/managers/QRManager";

export const dynamic = "force-dynamic";

export default async function AdminQRPage() {
  const admin = await requireAdmin();
  const profile = await getAdminPrimaryProfile(admin.id);
  if (!profile) return <p className="text-sm text-zinc-600">No profile found.</p>;

  const baseUrl = getBaseUrl();
  return (
    <QRManager
      profileId={profile.id}
      profileName={profile.fullName}
      profileTitle={profile.professionalTitle}
      slug={profile.slug}
      qrUrl={`${baseUrl}/q/${profile.slug}`}
      profileUrl={`${baseUrl}/profile/${profile.slug}`}
      config={profile.qrConfiguration}
    />
  );
}
