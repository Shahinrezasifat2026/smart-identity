"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { ContactMethod, ContactType } from "@prisma/client";
import {
  Plus,
  Pencil,
  Trash2,
  ArrowUp,
  ArrowDown,
  Eye,
  EyeOff,
  X,
} from "lucide-react";
import {
  deleteContactAction,
  reorderContactsAction,
  upsertContactAction,
} from "@/actions/links";
import { IconRenderer, AVAILABLE_ICON_OPTIONS } from "@/components/ui/IconRenderer";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
import { useToast } from "@/components/admin/AdminToast";

const CONTACT_TYPES: Array<{ value: ContactType; label: string; defaultIcon: string }> = [
  { value: "PHONE", label: "Phone Call", defaultIcon: "phone" },
  { value: "WHATSAPP", label: "WhatsApp", defaultIcon: "message-circle" },
  { value: "SMS", label: "SMS", defaultIcon: "message-square" },
  { value: "EMAIL", label: "Email", defaultIcon: "mail" },
  { value: "TELEGRAM", label: "Telegram", defaultIcon: "send" },
  { value: "MESSENGER", label: "Facebook Messenger", defaultIcon: "message-circle" },
  { value: "WEBSITE", label: "Website", defaultIcon: "globe" },
  { value: "MAPS", label: "Google Maps Location", defaultIcon: "map-pin" },
  { value: "CUSTOM_URL", label: "Custom URL", defaultIcon: "external-link" },
  { value: "OTHER", label: "Other", defaultIcon: "link" },
];

export function ContactsManager({
  profileId,
  contacts,
}: {
  profileId: string;
  contacts: ContactMethod[];
}) {
  const router = useRouter();
  const { notify } = useToast();
  const [editing, setEditing] = useState<Partial<ContactMethod> | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<ContactMethod | null>(null);
  const [saving, setSaving] = useState(false);

  const openNew = () => {
    setEditing({
      type: "PHONE",
      title: "",
      value: "",
      customUrl: "",
      icon: "phone",
      isVisible: true,
      sortOrder: contacts.length,
    });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    setSaving(true);
    try {
      const res = await upsertContactAction(profileId, editing);
      notify(res.ok ? "success" : "error", res.message);
      if (res.ok) {
        setEditing(null);
        router.refresh();
      }
    } finally {
      setSaving(false);
    }
  };

  const handleToggle = async (item: ContactMethod) => {
    const res = await upsertContactAction(profileId, {
      ...item,
      isVisible: !item.isVisible,
    });
    notify(res.ok ? "success" : "error", res.message);
    router.refresh();
  };

  const handleMove = async (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= contacts.length) return;
    const copy = [...contacts];
    const [moved] = copy.splice(index, 1);
    copy.splice(target, 0, moved);
    const res = await reorderContactsAction(
      profileId,
      copy.map((c) => c.id)
    );
    if (res.ok) router.refresh();
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setSaving(true);
    try {
      const res = await deleteContactAction(profileId, deleteTarget.id);
      notify(res.ok ? "success" : "error", res.message);
      setDeleteTarget(null);
      router.refresh();
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-zinc-200 pb-6">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            Contact Methods
          </h1>
          <p className="mt-1 text-sm text-zinc-600">
            Configure direct call, WhatsApp, SMS, email, Telegram, Messenger, Maps, and custom URLs.
          </p>
        </div>
        <button
          type="button"
          onClick={openNew}
          className="inline-flex items-center gap-2 bg-zinc-950 px-4 py-2.5 text-sm font-medium text-white hover:bg-zinc-800"
        >
          <Plus className="w-4 h-4" />
          Add Contact
        </button>
      </div>

      {contacts.length === 0 ? (
        <div className="border border-dashed border-zinc-300 bg-white p-10 text-center">
          <p className="text-sm text-zinc-600">No contact methods added yet.</p>
          <button
            type="button"
            onClick={openNew}
            className="mt-4 inline-flex items-center gap-2 border border-zinc-300 bg-white px-4 py-2 text-xs font-medium text-zinc-800 hover:bg-zinc-50"
          >
            <Plus className="w-3.5 h-3.5" />
            Add First Contact Method
          </button>
        </div>
      ) : (
        <div className="border border-zinc-200 bg-white divide-y divide-zinc-200">
          {contacts.map((item, idx) => (
            <div
              key={item.id}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-zinc-200 bg-zinc-50">
                  <IconRenderer name={item.icon} className="w-4 h-4 text-zinc-800" />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-medium text-zinc-950 truncate">
                      {item.title}
                    </p>
                    <span className="border border-zinc-200 bg-zinc-50 px-1.5 py-0.5 text-[10px] font-mono text-zinc-500">
                      {item.type}
                    </span>
                    {!item.isVisible && (
                      <span className="border border-amber-200 bg-amber-50 px-1.5 py-0.5 text-[10px] text-amber-700">
                        Hidden
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-zinc-500 truncate mt-0.5">
                    {item.value}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1.5 self-end sm:self-center">
                <button
                  type="button"
                  onClick={() => handleMove(idx, -1)}
                  disabled={idx === 0}
                  aria-label="Move up"
                  className="p-2 border border-zinc-200 text-zinc-600 hover:bg-zinc-100 disabled:opacity-30"
                >
                  <ArrowUp className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => handleMove(idx, 1)}
                  disabled={idx === contacts.length - 1}
                  aria-label="Move down"
                  className="p-2 border border-zinc-200 text-zinc-600 hover:bg-zinc-100 disabled:opacity-30"
                >
                  <ArrowDown className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => handleToggle(item)}
                  aria-label={item.isVisible ? "Hide contact" : "Show contact"}
                  className="p-2 border border-zinc-200 text-zinc-600 hover:bg-zinc-100"
                >
                  {item.isVisible ? (
                    <Eye className="w-3.5 h-3.5" />
                  ) : (
                    <EyeOff className="w-3.5 h-3.5" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setEditing(item)}
                  aria-label="Edit contact"
                  className="p-2 border border-zinc-200 text-zinc-600 hover:bg-zinc-100"
                >
                  <Pencil className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setDeleteTarget(item)}
                  aria-label="Delete contact"
                  className="p-2 border border-zinc-200 text-red-600 hover:bg-red-50"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal Form */}
      {editing && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          role="dialog"
          aria-modal="true"
        >
          <form
            onSubmit={handleSave}
            className="w-full max-w-lg border border-zinc-200 bg-white p-6 space-y-4 shadow-xl"
          >
            <div className="flex items-center justify-between border-b border-zinc-200 pb-3">
              <h2 className="text-base font-semibold">
                {editing.id ? "Edit Contact Method" : "Add Contact Method"}
              </h2>
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="p-1 text-zinc-500 hover:text-zinc-950"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-zinc-700 mb-1">
                  Type
                </label>
                <select
                  value={editing.type || "PHONE"}
                  onChange={(e) => {
                    const t = e.target.value as ContactType;
                    const found = CONTACT_TYPES.find((c) => c.value === t);
                    setEditing({
                      ...editing,
                      type: t,
                      icon: found?.defaultIcon || editing.icon || "phone",
                    });
                  }}
                  className="w-full border border-zinc-300 px-3 py-2 text-sm bg-white"
                >
                  {CONTACT_TYPES.map((t) => (
                    <option key={t.value} value={t.value}>
                      {t.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-700 mb-1">
                  Icon
                </label>
                <select
                  value={editing.icon || "phone"}
                  onChange={(e) => setEditing({ ...editing, icon: e.target.value })}
                  className="w-full border border-zinc-300 px-3 py-2 text-sm bg-white"
                >
                  {AVAILABLE_ICON_OPTIONS.map((icon) => (
                    <option key={icon} value={icon}>
                      {icon}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-700 mb-1">
                Custom Button Label *
              </label>
              <input
                required
                value={editing.title || ""}
                onChange={(e) => setEditing({ ...editing, title: e.target.value })}
                placeholder="e.g. Direct Call or WhatsApp"
                className="w-full border border-zinc-300 px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-700 mb-1">
                Contact Value * (Phone, Email, Handle, or Address)
              </label>
              <input
                required
                value={editing.value || ""}
                onChange={(e) => setEditing({ ...editing, value: e.target.value })}
                placeholder="+8801700000000"
                className="w-full border border-zinc-300 px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-700 mb-1">
                Custom Action URL Override (Optional)
              </label>
              <input
                value={editing.customUrl || ""}
                onChange={(e) =>
                  setEditing({ ...editing, customUrl: e.target.value })
                }
                placeholder="Leave blank to use automatic URI scheme"
                className="w-full border border-zinc-300 px-3 py-2 text-sm"
              />
            </div>

            <label className="inline-flex items-center gap-2 text-sm cursor-pointer">
              <input
                type="checkbox"
                checked={editing.isVisible ?? true}
                onChange={(e) =>
                  setEditing({ ...editing, isVisible: e.target.checked })
                }
                className="h-4 w-4 accent-zinc-950"
              />
              <span>Visible on public profile</span>
            </label>

            <div className="flex justify-end gap-2 pt-3 border-t border-zinc-200">
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="bg-zinc-950 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800 disabled:opacity-50"
              >
                {saving ? "Saving..." : "Save Contact"}
              </button>
            </div>
          </form>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Contact Method"
        description={`Remove "${deleteTarget?.title}" from your profile?`}
        isLoading={saving}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
