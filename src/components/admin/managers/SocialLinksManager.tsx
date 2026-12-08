"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { SocialLink } from "@prisma/client";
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
  deleteSocialAction,
  reorderSocialsAction,
  upsertSocialAction,
} from "@/actions/links";
import { IconRenderer, AVAILABLE_ICON_OPTIONS } from "@/components/ui/IconRenderer";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
import { useToast } from "@/components/admin/AdminToast";

const PLATFORM_PRESETS = [
  { platform: "Facebook", icon: "facebook" },
  { platform: "Instagram", icon: "instagram" },
  { platform: "YouTube", icon: "youtube" },
  { platform: "LinkedIn", icon: "linkedin" },
  { platform: "TikTok", icon: "share-2" },
  { platform: "X", icon: "twitter" },
  { platform: "Threads", icon: "message-circle" },
  { platform: "Pinterest", icon: "compass" },
  { platform: "GitHub", icon: "github" },
  { platform: "Website", icon: "globe" },
];

export function SocialLinksManager({
  profileId,
  links,
}: {
  profileId: string;
  links: SocialLink[];
}) {
  const router = useRouter();
  const { notify } = useToast();
  const [editing, setEditing] = useState<Partial<SocialLink> | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<SocialLink | null>(null);
  const [saving, setSaving] = useState(false);

  const openNew = () => {
    setEditing({
      platform: "Facebook",
      url: "",
      icon: "facebook",
      isVisible: true,
      sortOrder: links.length,
    });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    setSaving(true);
    try {
      const res = await upsertSocialAction(profileId, editing);
      notify(res.ok ? "success" : "error", res.message);
      if (res.ok) {
        setEditing(null);
        router.refresh();
      }
    } finally {
      setSaving(false);
    }
  };

  const handleToggle = async (item: SocialLink) => {
    const res = await upsertSocialAction(profileId, {
      ...item,
      isVisible: !item.isVisible,
    });
    notify(res.ok ? "success" : "error", res.message);
    router.refresh();
  };

  const handleMove = async (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= links.length) return;
    const copy = [...links];
    const [moved] = copy.splice(index, 1);
    copy.splice(target, 0, moved);
    const res = await reorderSocialsAction(
      profileId,
      copy.map((l) => l.id)
    );
    if (res.ok) router.refresh();
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setSaving(true);
    try {
      const res = await deleteSocialAction(profileId, deleteTarget.id);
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
          <h1 className="text-2xl font-semibold tracking-tight">Social Links</h1>
          <p className="mt-1 text-sm text-zinc-600">
            Manage social media profiles, ordering, and visibility.
          </p>
        </div>
        <button
          type="button"
          onClick={openNew}
          className="inline-flex items-center gap-2 bg-zinc-950 px-4 py-2.5 text-sm font-medium text-white hover:bg-zinc-800"
        >
          <Plus className="w-4 h-4" />
          Add Social Link
        </button>
      </div>

      {links.length === 0 ? (
        <div className="border border-dashed border-zinc-300 bg-white p-10 text-center">
          <p className="text-sm text-zinc-600">No social links configured.</p>
        </div>
      ) : (
        <div className="border border-zinc-200 bg-white divide-y divide-zinc-200">
          {links.map((item, idx) => (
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
                    <p className="text-sm font-medium text-zinc-950">
                      {item.platform}
                    </p>
                    {!item.isVisible && (
                      <span className="border border-amber-200 bg-amber-50 px-1.5 py-0.5 text-[10px] text-amber-700">
                        Hidden
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-zinc-500 truncate mt-0.5">
                    {item.url}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1.5 self-end sm:self-center">
                <button
                  type="button"
                  onClick={() => handleMove(idx, -1)}
                  disabled={idx === 0}
                  className="p-2 border border-zinc-200 text-zinc-600 hover:bg-zinc-100 disabled:opacity-30"
                >
                  <ArrowUp className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => handleMove(idx, 1)}
                  disabled={idx === links.length - 1}
                  className="p-2 border border-zinc-200 text-zinc-600 hover:bg-zinc-100 disabled:opacity-30"
                >
                  <ArrowDown className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => handleToggle(item)}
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
                  className="p-2 border border-zinc-200 text-zinc-600 hover:bg-zinc-100"
                >
                  <Pencil className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setDeleteTarget(item)}
                  className="p-2 border border-zinc-200 text-red-600 hover:bg-red-50"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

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
                {editing.id ? "Edit Social Link" : "Add Social Link"}
              </h2>
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="p-1 text-zinc-500 hover:text-zinc-950"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div>
              <span className="block text-xs font-medium text-zinc-700 mb-1.5">
                Quick Presets
              </span>
              <div className="flex flex-wrap gap-1.5">
                {PLATFORM_PRESETS.map((p) => (
                  <button
                    key={p.platform}
                    type="button"
                    onClick={() =>
                      setEditing({
                        ...editing,
                        platform: p.platform,
                        icon: p.icon,
                      })
                    }
                    className="border border-zinc-200 px-2.5 py-1 text-xs hover:bg-zinc-100"
                  >
                    {p.platform}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-zinc-700 mb-1">
                  Platform Name *
                </label>
                <input
                  required
                  value={editing.platform || ""}
                  onChange={(e) =>
                    setEditing({ ...editing, platform: e.target.value })
                  }
                  className="w-full border border-zinc-300 px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-700 mb-1">
                  Icon
                </label>
                <select
                  value={editing.icon || "globe"}
                  onChange={(e) =>
                    setEditing({ ...editing, icon: e.target.value })
                  }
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
                Profile URL *
              </label>
              <input
                type="url"
                required
                value={editing.url || ""}
                onChange={(e) => setEditing({ ...editing, url: e.target.value })}
                placeholder="https://..."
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
                {saving ? "Saving..." : "Save Link"}
              </button>
            </div>
          </form>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Social Link"
        description={`Remove "${deleteTarget?.platform}" from your profile?`}
        isLoading={saving}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
