"use client";

import { useState } from "react";
import type { ThemeMode, ThemeSetting } from "@prisma/client";
import { Save } from "lucide-react";
import { updateThemeSettingAction } from "@/actions/settings";
import {
  DEFAULT_SECTION_VISIBILITY,
  type SectionVisibilityMap,
} from "@/types";
import { parseJsonObject } from "@/lib/utils";
import { useToast } from "@/components/admin/AdminToast";

export function AppearanceManager({
  profileId,
  theme,
}: {
  profileId: string;
  theme: ThemeSetting | null;
}) {
  const { notify } = useToast();
  const [saving, setSaving] = useState(false);

  const [mode, setMode] = useState<ThemeMode>(theme?.mode || "LIGHT");
  const [accentColor, setAccentColor] = useState(
    theme?.accentColor || "#18181B"
  );
  const [backgroundColor, setBackgroundColor] = useState(
    theme?.backgroundColor || "#FAFAFA"
  );
  const [typography, setTypography] = useState<
    "editorial" | "modern" | "classic"
  >((theme?.typography as "editorial" | "modern" | "classic") || "editorial");
  const [layoutVariant, setLayoutVariant] = useState<
    "asymmetric" | "centered" | "compact"
  >(
    (theme?.layoutVariant as "asymmetric" | "centered" | "compact") ||
      "asymmetric"
  );
  const [buttonStyle, setButtonStyle] = useState<"sharp" | "soft" | "pill">(
    (theme?.buttonStyle as "sharp" | "soft" | "pill") || "sharp"
  );
  const [visibility, setVisibility] = useState<SectionVisibilityMap>(() =>
    parseJsonObject<SectionVisibilityMap>(
      theme?.sectionVisibility as string | SectionVisibilityMap | null | undefined,
      DEFAULT_SECTION_VISIBILITY
    )
  );

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await updateThemeSettingAction(profileId, {
        mode,
        accentColor,
        backgroundColor,
        typography,
        layoutVariant,
        buttonStyle,
        sectionVisibility: visibility,
      });
      notify(res.ok ? "success" : "error", res.message);
    } finally {
      setSaving(false);
    }
  };

  const toggleSection = (key: keyof SectionVisibilityMap) => {
    setVisibility((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <form onSubmit={handleSave} className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-zinc-200 pb-6">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            Appearance & Theme
          </h1>
          <p className="mt-1 text-sm text-zinc-600">
            Customize public profile colors, typography, layout, and visible sections.
          </p>
        </div>
        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 bg-zinc-950 px-4 py-2.5 text-sm font-medium text-white hover:bg-zinc-800 disabled:opacity-50"
        >
          <Save className="w-4 h-4" />
          {saving ? "Saving..." : "Save Appearance"}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="border border-zinc-200 bg-white p-6 space-y-5">
          <h2 className="text-sm font-semibold text-zinc-950">
            Theme & Palette
          </h2>

          <div>
            <label className="block text-xs font-medium text-zinc-700 mb-1.5">
              Color Mode
            </label>
            <select
              value={mode}
              onChange={(e) => {
                const next = e.target.value as ThemeMode;
                setMode(next);
                if (next === "DARK" && backgroundColor === "#FAFAFA") {
                  setBackgroundColor("#09090B");
                } else if (next === "LIGHT" && backgroundColor === "#09090B") {
                  setBackgroundColor("#FAFAFA");
                }
              }}
              className="w-full border border-zinc-300 px-3 py-2 text-sm bg-white"
            >
              <option value="LIGHT">Light Theme</option>
              <option value="DARK">Dark Theme</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-zinc-700 mb-1.5">
              Accent Color
            </label>
            <div className="flex items-center gap-2">
              <input
                type="color"
                value={accentColor}
                onChange={(e) => setAccentColor(e.target.value)}
                className="h-9 w-12 border border-zinc-300 p-0.5 cursor-pointer"
              />
              <input
                value={accentColor}
                onChange={(e) => setAccentColor(e.target.value)}
                className="w-full border border-zinc-300 px-3 py-2 text-sm font-mono"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-zinc-700 mb-1.5">
              Background Color
            </label>
            <div className="flex items-center gap-2">
              <input
                type="color"
                value={backgroundColor}
                onChange={(e) => setBackgroundColor(e.target.value)}
                className="h-9 w-12 border border-zinc-300 p-0.5 cursor-pointer"
              />
              <input
                value={backgroundColor}
                onChange={(e) => setBackgroundColor(e.target.value)}
                className="w-full border border-zinc-300 px-3 py-2 text-sm font-mono"
              />
            </div>
          </div>
        </div>

        <div className="border border-zinc-200 bg-white p-6 space-y-5">
          <h2 className="text-sm font-semibold text-zinc-950">
            Typography & Layout
          </h2>

          <div>
            <label className="block text-xs font-medium text-zinc-700 mb-1.5">
              Typography Style
            </label>
            <select
              value={typography}
              onChange={(e) =>
                setTypography(
                  e.target.value as "editorial" | "modern" | "classic"
                )
              }
              className="w-full border border-zinc-300 px-3 py-2 text-sm bg-white"
            >
              <option value="editorial">Editorial (Instrument Serif + Sans)</option>
              <option value="modern">Modern (Plus Jakarta Sans)</option>
              <option value="classic">Classic Serif</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-zinc-700 mb-1.5">
              Header Layout
            </label>
            <select
              value={layoutVariant}
              onChange={(e) =>
                setLayoutVariant(
                  e.target.value as "asymmetric" | "centered" | "compact"
                )
              }
              className="w-full border border-zinc-300 px-3 py-2 text-sm bg-white"
            >
              <option value="asymmetric">Asymmetric Editorial</option>
              <option value="centered">Centered Portrait</option>
              <option value="compact">Compact Card</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-zinc-700 mb-1.5">
              Button Style
            </label>
            <select
              value={buttonStyle}
              onChange={(e) =>
                setButtonStyle(e.target.value as "sharp" | "soft" | "pill")
              }
              className="w-full border border-zinc-300 px-3 py-2 text-sm bg-white"
            >
              <option value="sharp">Sharp Architectural</option>
              <option value="soft">Soft Rounded</option>
              <option value="pill">Pill</option>
            </select>
          </div>
        </div>
      </div>

      <div className="border border-zinc-200 bg-white p-6">
        <h2 className="text-sm font-semibold text-zinc-950 mb-4">
          Section Visibility
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {(Object.keys(visibility) as Array<keyof SectionVisibilityMap>).map(
            (key) => (
              <label
                key={key}
                className="flex items-center gap-2.5 text-sm cursor-pointer capitalize"
              >
                <input
                  type="checkbox"
                  checked={visibility[key]}
                  onChange={() => toggleSection(key)}
                  className="h-4 w-4 accent-zinc-950"
                />
                <span>{key.replace(/([A-Z])/g, " $1")}</span>
              </label>
            )
          )}
        </div>
      </div>
    </form>
  );
}
