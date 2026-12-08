import { requireAdmin } from "@/lib/auth";
import { getAdminPrimaryProfile } from "@/lib/profile-data";
import { ContactsManager } from "@/components/admin/managers/ContactsManager";

export const dynamic = "force-dynamic";

export default async function AdminContactsPage() {
  const admin = await requireAdmin();
  const profile = await getAdminPrimaryProfile(admin.id);
  if (!profile) return <p className="text-sm text-zinc-600">No profile found.</p>;

  return <ContactsManager profileId={profile.id} contacts={profile.contactMethods} />;
}
