"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import type { GalleryImage } from "@prisma/client";
import {
  Plus,
  Trash2,
  Eye,
  EyeOff,
  ArrowUp,
  ArrowDown,
  Pencil,
  X,
} from "lucide-react";
import {
  deleteGalleryImageAction,
  reorderGalleryAction,
  upsertGalleryImageAction,
} from "@/actions/gallery";
import { ImageUploader } from "@/components/admin/ImageUploader";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
import { useToast } from "@/components/admin/AdminToast";

export function GalleryManager({
  profileId,
  images,
}: {
  profileId: string;
  images: GalleryImage[];
}) {
  const router = useRouter();
  const { notify } = useToast();
  const [editing, setEditing] = useState<Partial<GalleryImage> | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<GalleryImage | null>(null);
  const [saving, setSaving] = useState(false);

  const openNew = () => {
    setEditing({
      title: "",
      caption: "",
      url: "",
      isVisible: true,
      sortOrder: images.length,
    });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing || !editing.url) {
      notify("error", "Please upload an image first.");
      return;
    }
    setSaving(true);
    try {
      const res = await upsertGalleryImageAction(profileId, editing);
      notify(res.ok ? "success" : "error", res.message);
      if (res.ok) {
        setEditing(null);
        router.refresh();
      }
    } finally {
      setSaving(false);
    }
  };

  const handleToggle = async (img: GalleryImage) => {
    const res = await upsertGalleryImageAction(profileId, {
      ...img,
      isVisible: !img.isVisible,
    });
    notify(res.ok ? "success" : "error", res.message);
    router.refresh();
  };

  const handleMove = async (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= images.length) return;
    const copy = [...images];
    const [moved] = copy.splice(index, 1);
    copy.splice(target, 0, moved);
    const res = await reorderGalleryAction(
      profileId,
      copy.map((i) => i.id)
    );
    if (res.ok) router.refresh();
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setSaving(true);
    try {
      const res = await deleteGalleryImageAction(profileId, deleteTarget.id);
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
          <h1 className="text-2xl font-semibold tracking-tight">Gallery</h1>
          <p className="mt-1 text-sm text-zinc-600">
            Upload, caption, reorder, and manage public portfolio images.
          </p>
        </div>
        <button
          type="button"
          onClick={openNew}
          className="inline-flex items-center gap-2 bg-zinc-950 px-4 py-2.5 text-sm font-medium text-white hover:bg-zinc-800"
        >
          <Plus className="w-4 h-4" />
          Add Image
        </button>
      </div>

      {images.length === 0 ? (
        <div className="border border-dashed border-zinc-300 bg-white p-10 text-center">
          <p className="text-sm text-zinc-600">No gallery images uploaded yet.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {images.map((img, idx) => (
            <div
              key={img.id}
              className="border border-zinc-200 bg-white overflow-hidden flex flex-col"
            >
              <div className="relative aspect-[4/3] bg-zinc-100">
                <Image
                  src={img.url}
                  alt={img.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 320px"
                />
                {!img.isVisible && (
                  <span className="absolute left-2 top-2 border border-amber-200 bg-amber-50 px-2 py-0.5 text-[10px] font-medium text-amber-800">
                    Hidden
                  </span>
                )}
              </div>

              <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                <div>
                  <p className="text-sm font-medium text-zinc-950 truncate">
                    {img.title}
                  </p>
                  {img.caption && (
                    <p className="mt-0.5 text-xs text-zinc-500 line-clamp-2">
                      {img.caption}
                    </p>
                  )}
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-zinc-100">
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => handleMove(idx, -1)}
                      disabled={idx === 0}
                      className="p-1.5 border border-zinc-200 text-zinc-600 hover:bg-zinc-100 disabled:opacity-30"
                    >
                      <ArrowUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleMove(idx, 1)}
                      disabled={idx === images.length - 1}
                      className="p-1.5 border border-zinc-200 text-zinc-600 hover:bg-zinc-100 disabled:opacity-30"
                    >
                      <ArrowDown className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => handleToggle(img)}
                      className="p-1.5 border border-zinc-200 text-zinc-600 hover:bg-zinc-100"
                    >
                      {img.isVisible ? (
                        <Eye className="w-3.5 h-3.5" />
                      ) : (
                        <EyeOff className="w-3.5 h-3.5" />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditing(img)}
                      className="p-1.5 border border-zinc-200 text-zinc-600 hover:bg-zinc-100"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeleteTarget(img)}
                      className="p-1.5 border border-zinc-200 text-red-600 hover:bg-red-50"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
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
                {editing.id ? "Edit Gallery Image" : "Add Gallery Image"}
              </h2>
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="p-1 text-zinc-500 hover:text-zinc-950"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <ImageUploader
              label="Image File *"
              value={editing.url}
              onChange={(url, meta) =>
                setEditing({
                  ...editing,
                  url,
                  publicId: meta?.publicId ?? editing.publicId,
                  width: meta?.width ?? editing.width,
                  height: meta?.height ?? editing.height,
                })
              }
              folder="smart-identity/gallery"
              aspectClass="h-36 w-56"
            />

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

            <div>
              <label className="block text-xs font-medium text-zinc-700 mb-1">
                Caption (Optional)
              </label>
              <textarea
                rows={2}
                value={editing.caption || ""}
                onChange={(e) =>
                  setEditing({ ...editing, caption: e.target.value })
                }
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
                {saving ? "Saving..." : "Save Image"}
              </button>
            </div>
          </form>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Gallery Image"
        description={`Remove "${deleteTarget?.title}" from gallery?`}
        isLoading={saving}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
