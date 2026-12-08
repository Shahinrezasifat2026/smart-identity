"use client";

import { useState } from "react";
import type { SiteSetting } from "@prisma/client";
import { KeyRound, Save } from "lucide-react";
import { updateSiteSettingAction } from "@/actions/settings";
import { changePasswordAction } from "@/actions/auth";
import { useToast } from "@/components/admin/AdminToast";

export function SettingsManager({
  siteSetting,
  profileSlug,
}: {
  siteSetting: SiteSetting | null;
  profileSlug: string;
}) {
  const { notify } = useToast();
  const [savingSite, setSavingSite] = useState(false);
  const [savingPass, setSavingPass] = useState(false);

  const [siteName, setSiteName] = useState(
    siteSetting?.siteName || "SMART IDENTITY"
  );
  const [defaultProfileSlug, setDefaultProfileSlug] = useState(
    siteSetting?.defaultProfileSlug || profileSlug
  );
  const [analyticsEnabled, setAnalyticsEnabled] = useState(
    siteSetting?.analyticsEnabled ?? true
  );

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSaveSite = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingSite(true);
    try {
      const res = await updateSiteSettingAction({
        siteName,
        defaultProfileSlug,
        analyticsEnabled,
      });
      notify(res.ok ? "success" : "error", res.message);
    } finally {
      setSavingSite(false);
    }
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingPass(true);
    try {
      const res = await changePasswordAction({
        currentPassword,
        newPassword,
        confirmPassword,
      });
      if (res.error) {
        notify("error", res.error);
      } else {
        notify("success", res.success || "Password updated.");
        setCurrentPassword("");
        setNewPassword("");
        setConfirmPassword("");
      }
    } finally {
      setSavingPass(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="border-b border-zinc-200 pb-6">
        <h1 className="text-2xl font-semibold tracking-tight">
          General & Security Settings
        </h1>
        <p className="mt-1 text-sm text-zinc-600">
          Platform configuration and administrator password management.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* General Platform Settings */}
        <form
          onSubmit={handleSaveSite}
          className="border border-zinc-200 bg-white p-6 space-y-5"
        >
          <h2 className="text-sm font-semibold text-zinc-950">
            Platform Settings
          </h2>

          <div>
            <label className="block text-xs font-medium text-zinc-700 mb-1.5">
              Platform Name
            </label>
            <input
              required
              value={siteName}
              onChange={(e) => setSiteName(e.target.value)}
              className="w-full border border-zinc-300 px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-zinc-700 mb-1.5">
              Default Root Profile Slug (for /)
            </label>
            <input
              value={defaultProfileSlug}
              onChange={(e) => setDefaultProfileSlug(e.target.value)}
              className="w-full border border-zinc-300 px-3 py-2 text-sm font-mono"
            />
          </div>

          <label className="inline-flex items-center gap-2 text-sm cursor-pointer">
            <input
              type="checkbox"
              checked={analyticsEnabled}
              onChange={(e) => setAnalyticsEnabled(e.target.checked)}
              className="h-4 w-4 accent-zinc-950"
            />
            <span>Enable privacy-conscious visitor analytics</span>
          </label>

          <div className="pt-3 border-t border-zinc-200">
            <button
              type="submit"
              disabled={savingSite}
              className="inline-flex items-center gap-2 bg-zinc-950 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800 disabled:opacity-50"
            >
              <Save className="w-4 h-4" />
              {savingSite ? "Saving..." : "Save Settings"}
            </button>
          </div>
        </form>

        {/* Password Change */}
        <form
          onSubmit={handleChangePassword}
          className="border border-zinc-200 bg-white p-6 space-y-5"
        >
          <div className="flex items-center gap-2">
            <KeyRound className="w-4 h-4 text-zinc-700" />
            <h2 className="text-sm font-semibold text-zinc-950">
              Change Admin Password
            </h2>
          </div>

          <div>
            <label className="block text-xs font-medium text-zinc-700 mb-1.5">
              Current Password
            </label>
            <input
              type="password"
              required
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              className="w-full border border-zinc-300 px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-zinc-700 mb-1.5">
              New Password (min 8 characters)
            </label>
            <input
              type="password"
              required
              minLength={8}
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="w-full border border-zinc-300 px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-zinc-700 mb-1.5">
              Confirm New Password
            </label>
            <input
              type="password"
              required
              minLength={8}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full border border-zinc-300 px-3 py-2 text-sm"
            />
          </div>

          <div className="pt-3 border-t border-zinc-200">
            <button
              type="submit"
              disabled={savingPass}
              className="inline-flex items-center gap-2 bg-zinc-950 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800 disabled:opacity-50"
            >
              {savingPass ? "Updating..." : "Update Password"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
