import { requireAdmin } from "@/lib/auth";
import { getAdminPrimaryProfile } from "@/lib/profile-data";
import { GalleryManager } from "@/components/admin/managers/GalleryManager";

export const dynamic = "force-dynamic";

export default async function AdminGalleryPage() {
  const admin = await requireAdmin();
  const profile = await getAdminPrimaryProfile(admin.id);
  if (!profile) return <p className="text-sm text-zinc-600">No profile found.</p>;

  return <GalleryManager profileId={profile.id} images={profile.galleryImages} />;
}
