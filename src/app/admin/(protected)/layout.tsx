import { requireAdmin } from "@/lib/auth";
import { getAdminPrimaryProfile } from "@/lib/profile-data";
import { AdminShell } from "@/components/admin/AdminShell";

export const dynamic = "force-dynamic";

export default async function ProtectedAdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const admin = await requireAdmin();
  const profile = await getAdminPrimaryProfile(admin.id);

  return (
    <AdminShell
      adminUsername={admin.username}
      profileSlug={profile?.slug || null}
      profilePublished={profile?.isPublished ?? false}
    >
      {children}
    </AdminShell>
  );
}
