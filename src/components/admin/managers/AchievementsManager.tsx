"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { Achievement, AchievementCategory } from "@prisma/client";
import { Plus, Pencil, Trash2, X } from "lucide-react";
import {
  deleteAchievementAction,
  upsertAchievementAction,
} from "@/actions/professional";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
import { useToast } from "@/components/admin/AdminToast";

const CATEGORIES: Array<{ value: AchievementCategory; label: string }> = [
  { value: "ACHIEVEMENT", label: "Achievement" },
  { value: "AWARD", label: "Award" },
  { value: "CERTIFICATION", label: "Certification" },
  { value: "ORGANIZATION", label: "Organization" },
  { value: "PROJECT", label: "Project" },
];

export function AchievementsManager({
  profileId,
  items,
}: {
  profileId: string;
  items: Achievement[];
}) {
  const router = useRouter();
  const { notify } = useToast();
  const [editing, setEditing] = useState<Partial<Achievement> | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Achievement | null>(null);
  const [saving, setSaving] = useState(false);

  const openNew = () => {
    setEditing({
      category: "ACHIEVEMENT",
      title: "",
      issuer: "",
      year: "",
      url: "",
      description: "",
      isVisible: true,
      sortOrder: items.length,
    });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    setSaving(true);
    try {
      const res = await upsertAchievementAction(profileId, editing);
      notify(res.ok ? "success" : "error", res.message);
      if (res.ok) {
        setEditing(null);
        router.refresh();
      }
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setSaving(true);
    try {
      const res = await deleteAchievementAction(profileId, deleteTarget.id);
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
            Achievements & Credentials
          </h1>
          <p className="mt-1 text-sm text-zinc-600">
            Manage awards, certifications, organizations, and featured projects.
          </p>
        </div>
        <button
          type="button"
          onClick={openNew}
          className="inline-flex items-center gap-2 bg-zinc-950 px-4 py-2.5 text-sm font-medium text-white hover:bg-zinc-800"
        >
          <Plus className="w-4 h-4" />
          Add Entry
        </button>
      </div>

      {items.length === 0 ? (
        <div className="border border-dashed border-zinc-300 bg-white p-10 text-center">
          <p className="text-sm text-zinc-600">No entries added yet.</p>
        </div>
      ) : (
        <div className="border border-zinc-200 bg-white divide-y divide-zinc-200">
          {items.map((item) => (
            <div
              key={item.id}
              className="p-4 flex items-start justify-between gap-4"
            >
              <div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-500">
                  {item.category} {item.year ? `· ${item.year}` : ""}
                </span>
                <p className="text-sm font-semibold text-zinc-950 mt-0.5">
                  {item.title}
                </p>
                {item.issuer && (
                  <p className="text-xs text-zinc-500 mt-0.5">{item.issuer}</p>
                )}
              </div>
              <div className="flex gap-1.5">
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
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <form
            onSubmit={handleSave}
            className="w-full max-w-lg border border-zinc-200 bg-white p-6 space-y-4 shadow-xl"
          >
            <div className="flex items-center justify-between border-b border-zinc-200 pb-3">
              <h2 className="text-base font-semibold">
                {editing.id ? "Edit Entry" : "Add Entry"}
              </h2>
              <button type="button" onClick={() => setEditing(null)}>
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-zinc-700 mb-1">
                  Category
                </label>
                <select
                  value={editing.category || "ACHIEVEMENT"}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      category: e.target.value as AchievementCategory,
                    })
                  }
                  className="w-full border border-zinc-300 px-3 py-2 text-sm bg-white"
                >
                  {CATEGORIES.map((c) => (
                    <option key={c.value} value={c.value}>
                      {c.label}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-zinc-700 mb-1">
                  Year
                </label>
                <input
                  value={editing.year || ""}
                  onChange={(e) =>
                    setEditing({ ...editing, year: e.target.value })
                  }
                  placeholder="2024"
                  className="w-full border border-zinc-300 px-3 py-2 text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-700 mb-1">
                Title *
              </label>
              <input
                required
                value={editing.title || ""}
                onChange={(e) =>
                  setEditing({ ...editing, title: e.target.value })
                }
                className="w-full border border-zinc-300 px-3 py-2 text-sm"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-zinc-700 mb-1">
                  Issuer / Organization
                </label>
                <input
                  value={editing.issuer || ""}
                  onChange={(e) =>
                    setEditing({ ...editing, issuer: e.target.value })
                  }
                  className="w-full border border-zinc-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-zinc-700 mb-1">
                  Reference URL
                </label>
                <input
                  type="url"
                  value={editing.url || ""}
                  onChange={(e) =>
                    setEditing({ ...editing, url: e.target.value })
                  }
                  placeholder="https://..."
                  className="w-full border border-zinc-300 px-3 py-2 text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-700 mb-1">
                Description
              </label>
              <textarea
                rows={3}
                value={editing.description || ""}
                onChange={(e) =>
                  setEditing({ ...editing, description: e.target.value })
                }
                className="w-full border border-zinc-300 px-3 py-2 text-sm"
              />
            </div>

            <div className="flex justify-end gap-2 pt-3 border-t border-zinc-200">
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="border border-zinc-300 px-4 py-2 text-sm"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="bg-zinc-950 px-4 py-2 text-sm text-white"
              >
                {saving ? "Saving..." : "Save"}
              </button>
            </div>
          </form>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Entry"
        description={`Remove "${deleteTarget?.title}"?`}
        isLoading={saving}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
