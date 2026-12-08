"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { Profile } from "@prisma/client";
import { Save } from "lucide-react";
import { profileUpdateSchema } from "@/lib/validations";
import { updateProfileAction } from "@/actions/profile";
import { useToast } from "@/components/admin/AdminToast";
import { ImageUploader } from "@/components/admin/ImageUploader";
import type { z } from "zod";

type FormValues = z.input<typeof profileUpdateSchema>;

export function ProfileManager({ profile }: { profile: Profile }) {
  const { notify } = useToast();
  const [saving, setSaving] = useState(false);

  const form = useForm<FormValues>({
    resolver: zodResolver(profileUpdateSchema),
    defaultValues: {
      slug: profile.slug,
      fullName: profile.fullName,
      professionalTitle: profile.professionalTitle,
      designation: profile.designation || "",
      organization: profile.organization || "",
      shortIntro: profile.shortIntro || "",
      profilePhotoUrl: profile.profilePhotoUrl || "",
      coverPhotoUrl: profile.coverPhotoUrl || "",
      isVerified: profile.isVerified,
      isPublished: profile.isPublished,
      primaryPhone: profile.primaryPhone || "",
      primaryEmail: profile.primaryEmail || "",
      websiteUrl: profile.websiteUrl || "",
      location: profile.location || "",
    },
  });

  const onSubmit = async (values: FormValues) => {
    setSaving(true);
    try {
      const res = await updateProfileAction(profile.id, values);
      notify(res.ok ? "success" : "error", res.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-zinc-200 pb-6">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            Profile Management
          </h1>
          <p className="mt-1 text-sm text-zinc-600">
            Manage core identity details, photos, and publication status.
          </p>
        </div>
        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 bg-zinc-950 px-4 py-2.5 text-sm font-medium text-white hover:bg-zinc-800 disabled:opacity-50"
        >
          <Save className="w-4 h-4" />
          {saving ? "Saving..." : "Save Changes"}
        </button>
      </div>

      {/* Photos */}
      <div className="border border-zinc-200 bg-white p-6 grid grid-cols-1 md:grid-cols-2 gap-8">
        <ImageUploader
          label="Profile Photo"
          value={form.watch("profilePhotoUrl")}
          onChange={(url) => form.setValue("profilePhotoUrl", url)}
          aspectClass="h-32 w-32"
        />
        <ImageUploader
          label="Cover Photo"
          value={form.watch("coverPhotoUrl")}
          onChange={(url) => form.setValue("coverPhotoUrl", url)}
          aspectClass="h-32 w-56"
        />
      </div>

      {/* Core Fields */}
      <div className="border border-zinc-200 bg-white p-6 space-y-5">
        <h2 className="text-sm font-semibold text-zinc-950">
          Identity Details
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="block text-xs font-medium text-zinc-700 mb-1.5">
              Full Name *
            </label>
            <input
              {...form.register("fullName")}
              className="w-full border border-zinc-300 px-3 py-2 text-sm outline-none focus:border-zinc-950"
            />
            {form.formState.errors.fullName && (
              <p className="mt-1 text-xs text-red-600">
                {form.formState.errors.fullName.message}
              </p>
            )}
          </div>

          <div>
            <label className="block text-xs font-medium text-zinc-700 mb-1.5">
              Public URL Slug *
            </label>
            <div className="flex items-center border border-zinc-300 focus-within:border-zinc-950">
              <span className="bg-zinc-50 px-2.5 py-2 text-xs font-mono text-zinc-500 border-r border-zinc-300">
                /profile/
              </span>
              <input
                {...form.register("slug")}
                className="w-full px-3 py-2 text-sm font-mono outline-none"
              />
            </div>
            {form.formState.errors.slug && (
              <p className="mt-1 text-xs text-red-600">
                {form.formState.errors.slug.message}
              </p>
            )}
          </div>

          <div>
            <label className="block text-xs font-medium text-zinc-700 mb-1.5">
              Professional Title *
            </label>
            <input
              {...form.register("professionalTitle")}
              className="w-full border border-zinc-300 px-3 py-2 text-sm outline-none focus:border-zinc-950"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-zinc-700 mb-1.5">
              Designation
            </label>
            <input
              {...form.register("designation")}
              className="w-full border border-zinc-300 px-3 py-2 text-sm outline-none focus:border-zinc-950"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-zinc-700 mb-1.5">
              Organization
            </label>
            <input
              {...form.register("organization")}
              className="w-full border border-zinc-300 px-3 py-2 text-sm outline-none focus:border-zinc-950"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-zinc-700 mb-1.5">
              Location
            </label>
            <input
              {...form.register("location")}
              placeholder="Dhaka, Bangladesh"
              className="w-full border border-zinc-300 px-3 py-2 text-sm outline-none focus:border-zinc-950"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-zinc-700 mb-1.5">
              Primary Phone (for vCard)
            </label>
            <input
              {...form.register("primaryPhone")}
              className="w-full border border-zinc-300 px-3 py-2 text-sm outline-none focus:border-zinc-950"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-zinc-700 mb-1.5">
              Primary Email (for vCard)
            </label>
            <input
              {...form.register("primaryEmail")}
              className="w-full border border-zinc-300 px-3 py-2 text-sm outline-none focus:border-zinc-950"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-xs font-medium text-zinc-700 mb-1.5">
              Website URL
            </label>
            <input
              {...form.register("websiteUrl")}
              placeholder="https://example.com"
              className="w-full border border-zinc-300 px-3 py-2 text-sm outline-none focus:border-zinc-950"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-xs font-medium text-zinc-700 mb-1.5">
              Short Introduction
            </label>
            <textarea
              rows={3}
              {...form.register("shortIntro")}
              className="w-full border border-zinc-300 px-3 py-2 text-sm outline-none focus:border-zinc-950"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-6 pt-3 border-t border-zinc-200">
          <label className="inline-flex items-center gap-2 text-sm cursor-pointer">
            <input
              type="checkbox"
              {...form.register("isPublished")}
              className="h-4 w-4 accent-zinc-950"
            />
            <span>Publish profile publicly</span>
          </label>

          <label className="inline-flex items-center gap-2 text-sm cursor-pointer">
            <input
              type="checkbox"
              {...form.register("isVerified")}
              className="h-4 w-4 accent-zinc-950"
            />
            <span>Show verified identity badge</span>
          </label>
        </div>
      </div>
    </form>
  );
}
