"use client";

import { useState } from "react";
import type { Biography } from "@prisma/client";
import { Save } from "lucide-react";
import { updateBiographyAction } from "@/actions/profile";
import { parseStringArray } from "@/lib/utils";
import { useToast } from "@/components/admin/AdminToast";

interface BiographyManagerProps {
  profileId: string;
  biography: Biography | null;
}

export function BiographyManager({ profileId, biography }: BiographyManagerProps) {
  const { notify } = useToast();
  const [saving, setSaving] = useState(false);

  const [fullName, setFullName] = useState(biography?.fullName || "");
  const [nickname, setNickname] = useState(biography?.nickname || "");
  const [professionalTitle, setProfessionalTitle] = useState(
    biography?.professionalTitle || ""
  );
  const [shortBio, setShortBio] = useState(biography?.shortBio || "");
  const [detailedBio, setDetailedBio] = useState(biography?.detailedBio || "");
  const [dateOfBirth, setDateOfBirth] = useState(biography?.dateOfBirth || "");
  const [currentAddress, setCurrentAddress] = useState(
    biography?.currentAddress || ""
  );
  const [permanentAddress, setPermanentAddress] = useState(
    biography?.permanentAddress || ""
  );
  const [nationality, setNationality] = useState(biography?.nationality || "");
  const [languagesText, setLanguagesText] = useState(
    parseStringArray(biography?.languages).join(", ")
  );
  const [educationSummary, setEducationSummary] = useState(
    biography?.educationSummary || ""
  );
  const [profession, setProfession] = useState(biography?.profession || "");
  const [organization, setOrganization] = useState(
    biography?.organization || ""
  );
  const [designation, setDesignation] = useState(biography?.designation || "");
  const [interestsText, setInterestsText] = useState(
    parseStringArray(biography?.interests).join(", ")
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const languages = languagesText
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);
      const interests = interestsText
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);

      const res = await updateBiographyAction(profileId, {
        fullName,
        nickname,
        professionalTitle,
        shortBio,
        detailedBio,
        dateOfBirth,
        currentAddress,
        permanentAddress,
        nationality,
        languages,
        educationSummary,
        profession,
        organization,
        designation,
        interests,
      });

      notify(res.ok ? "success" : "error", res.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-zinc-200 pb-6">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Biography</h1>
          <p className="mt-1 text-sm text-zinc-600">
            Empty optional fields are automatically hidden on the public profile.
          </p>
        </div>
        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 bg-zinc-950 px-4 py-2.5 text-sm font-medium text-white hover:bg-zinc-800 disabled:opacity-50"
        >
          <Save className="w-4 h-4" />
          {saving ? "Saving..." : "Save Biography"}
        </button>
      </div>

      <div className="border border-zinc-200 bg-white p-6 space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="block text-xs font-medium text-zinc-700 mb-1.5">
              Full Name
            </label>
            <input
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full border border-zinc-300 px-3 py-2 text-sm outline-none focus:border-zinc-950"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-zinc-700 mb-1.5">
              Nickname / Known As
            </label>
            <input
              value={nickname}
              onChange={(e) => setNickname(e.target.value)}
              className="w-full border border-zinc-300 px-3 py-2 text-sm outline-none focus:border-zinc-950"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-zinc-700 mb-1.5">
              Profession
            </label>
            <input
              value={profession}
              onChange={(e) => setProfession(e.target.value)}
              className="w-full border border-zinc-300 px-3 py-2 text-sm outline-none focus:border-zinc-950"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-zinc-700 mb-1.5">
              Professional Title
            </label>
            <input
              value={professionalTitle}
              onChange={(e) => setProfessionalTitle(e.target.value)}
              className="w-full border border-zinc-300 px-3 py-2 text-sm outline-none focus:border-zinc-950"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-zinc-700 mb-1.5">
              Organization
            </label>
            <input
              value={organization}
              onChange={(e) => setOrganization(e.target.value)}
              className="w-full border border-zinc-300 px-3 py-2 text-sm outline-none focus:border-zinc-950"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-zinc-700 mb-1.5">
              Designation
            </label>
            <input
              value={designation}
              onChange={(e) => setDesignation(e.target.value)}
              className="w-full border border-zinc-300 px-3 py-2 text-sm outline-none focus:border-zinc-950"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-zinc-700 mb-1.5">
              Education Summary
            </label>
            <input
              value={educationSummary}
              onChange={(e) => setEducationSummary(e.target.value)}
              className="w-full border border-zinc-300 px-3 py-2 text-sm outline-none focus:border-zinc-950"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-zinc-700 mb-1.5">
              Date of Birth (Optional)
            </label>
            <input
              value={dateOfBirth}
              onChange={(e) => setDateOfBirth(e.target.value)}
              placeholder="e.g. 14 May 1990"
              className="w-full border border-zinc-300 px-3 py-2 text-sm outline-none focus:border-zinc-950"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-zinc-700 mb-1.5">
              Current Address
            </label>
            <input
              value={currentAddress}
              onChange={(e) => setCurrentAddress(e.target.value)}
              className="w-full border border-zinc-300 px-3 py-2 text-sm outline-none focus:border-zinc-950"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-zinc-700 mb-1.5">
              Permanent Address
            </label>
            <input
              value={permanentAddress}
              onChange={(e) => setPermanentAddress(e.target.value)}
              className="w-full border border-zinc-300 px-3 py-2 text-sm outline-none focus:border-zinc-950"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-zinc-700 mb-1.5">
              Nationality (Optional)
            </label>
            <input
              value={nationality}
              onChange={(e) => setNationality(e.target.value)}
              className="w-full border border-zinc-300 px-3 py-2 text-sm outline-none focus:border-zinc-950"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-zinc-700 mb-1.5">
              Languages (comma-separated)
            </label>
            <input
              value={languagesText}
              onChange={(e) => setLanguagesText(e.target.value)}
              placeholder="Bangla, English"
              className="w-full border border-zinc-300 px-3 py-2 text-sm outline-none focus:border-zinc-950"
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-xs font-medium text-zinc-700 mb-1.5">
              Personal Interests (comma-separated)
            </label>
            <input
              value={interestsText}
              onChange={(e) => setInterestsText(e.target.value)}
              placeholder="Literature, Education, Technology"
              className="w-full border border-zinc-300 px-3 py-2 text-sm outline-none focus:border-zinc-950"
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-xs font-medium text-zinc-700 mb-1.5">
              Short Bio
            </label>
            <textarea
              rows={2}
              value={shortBio}
              onChange={(e) => setShortBio(e.target.value)}
              className="w-full border border-zinc-300 px-3 py-2 text-sm outline-none focus:border-zinc-950"
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-xs font-medium text-zinc-700 mb-1.5">
              Detailed Biography
            </label>
            <textarea
              rows={6}
              value={detailedBio}
              onChange={(e) => setDetailedBio(e.target.value)}
              className="w-full border border-zinc-300 px-3 py-2 text-sm outline-none focus:border-zinc-950"
            />
          </div>
        </div>
      </div>
    </form>
  );
}
