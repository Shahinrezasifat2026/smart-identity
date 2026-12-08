import { prisma } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { getAdminPrimaryProfile } from "@/lib/profile-data";
import { SettingsManager } from "@/components/admin/managers/SettingsManager";

export const dynamic = "force-dynamic";

export default async function AdminSettingsPage() {
  const admin = await requireAdmin();
  const [profile, siteSetting] = await Promise.all([
    getAdminPrimaryProfile(admin.id),
    prisma.siteSetting.findUnique({ where: { id: "default" } }),
  ]);

  return (
    <SettingsManager
      siteSetting={siteSetting}
      profileSlug={profile?.slug || ""}
    />
  );
}
