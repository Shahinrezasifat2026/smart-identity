"use client";

import { useState } from "react";
import type { SeoSetting } from "@prisma/client";
import { Save } from "lucide-react";
import { updateSeoSettingAction } from "@/actions/settings";
import { ImageUploader } from "@/components/admin/ImageUploader";
import { useToast } from "@/components/admin/AdminToast";

interface SeoManagerProps {
  profileId: string;
  profileName: string;
  profileTitle: string;
  profileUrl: string;
  seo: SeoSetting | null;
}

export function SeoManager({
  profileId,
  profileName,
  profileTitle,
  profileUrl,
  seo,
}: SeoManagerProps) {
  const { notify } = useToast();
  const [saving, setSaving] = useState(false);

  const [metaTitle, setMetaTitle] = useState(
    seo?.metaTitle || `${profileName} — ${profileTitle}`
  );
  const [metaDescription, setMetaDescription] = useState(
    seo?.metaDescription || ""
  );
  const [ogImageUrl, setOgImageUrl] = useState(seo?.ogImageUrl || "");
  const [canonicalUrl, setCanonicalUrl] = useState(seo?.canonicalUrl || "");
  const [allowIndexing, setAllowIndexing] = useState(
    seo?.allowIndexing ?? true
  );

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await updateSeoSettingAction(profileId, {
        metaTitle,
        metaDescription,
        ogImageUrl,
        canonicalUrl,
        allowIndexing,
      });
      notify(res.ok ? "success" : "error", res.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSave} className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-zinc-200 pb-6">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            SEO & Social Sharing
          </h1>
          <p className="mt-1 text-sm text-zinc-600">
            Configure search engine metadata, Open Graph cards, and indexing.
          </p>
        </div>
        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 bg-zinc-950 px-4 py-2.5 text-sm font-medium text-white hover:bg-zinc-800 disabled:opacity-50"
        >
          <Save className="w-4 h-4" />
          {saving ? "Saving..." : "Save SEO"}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 border border-zinc-200 bg-white p-6 space-y-5">
          <div>
            <label className="block text-xs font-medium text-zinc-700 mb-1.5">
              Meta Title
            </label>
            <input
              value={metaTitle}
              onChange={(e) => setMetaTitle(e.target.value)}
              maxLength={120}
              className="w-full border border-zinc-300 px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-zinc-700 mb-1.5">
              Meta Description
            </label>
            <textarea
              rows={3}
              value={metaDescription}
              onChange={(e) => setMetaDescription(e.target.value)}
              maxLength={320}
              className="w-full border border-zinc-300 px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-zinc-700 mb-1.5">
              Canonical URL (Optional)
            </label>
            <input
              type="url"
              value={canonicalUrl}
              onChange={(e) => setCanonicalUrl(e.target.value)}
              placeholder={profileUrl}
              className="w-full border border-zinc-300 px-3 py-2 text-sm font-mono"
            />
          </div>

          <ImageUploader
            label="Open Graph Share Image"
            value={ogImageUrl}
            onChange={(url) => setOgImageUrl(url)}
            folder="smart-identity/seo"
            aspectClass="h-28 w-52"
          />

          <label className="inline-flex items-center gap-2 text-sm cursor-pointer pt-2">
            <input
              type="checkbox"
              checked={allowIndexing}
              onChange={(e) => setAllowIndexing(e.target.checked)}
              className="h-4 w-4 accent-zinc-950"
            />
            <span>Allow search engines to index this profile</span>
          </label>
        </div>

        {/* Search & Social Preview */}
        <div className="lg:col-span-5 space-y-6">
          <div className="border border-zinc-200 bg-white p-6">
            <p className="text-[11px] font-mono uppercase tracking-wider text-zinc-400 mb-3">
              Search Result Preview
            </p>
            <p className="text-xs text-emerald-700 truncate font-mono">
              {canonicalUrl || profileUrl}
            </p>
            <p className="mt-1 text-base font-medium text-blue-700 line-clamp-1">
              {metaTitle || profileName}
            </p>
            <p className="mt-1 text-xs text-zinc-600 line-clamp-2">
              {metaDescription ||
                "Official digital profile, biography, and contact information."}
            </p>
          </div>
        </div>
      </div>
    </form>
  );
}
