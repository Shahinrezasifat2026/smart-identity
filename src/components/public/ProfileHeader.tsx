"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { BadgeCheck, Download, MapPin, Share2, Sparkles, X, ZoomIn } from "lucide-react";
import type { FullProfile } from "@/types";
import { ShareModal } from "./ShareModal";
import { trackLinkClick } from "./ProfileTracker";

interface ProfileHeaderProps {
  profile: FullProfile;
  profileUrl: string;
  isDark: boolean;
  accentColor: string;
  buttonRadiusClass: string;
  layoutVariant: string;
  typography: string;
}

export function ProfileHeader({
  profile,
  profileUrl,
  isDark,
  accentColor,
  buttonRadiusClass,
  layoutVariant,
  typography,
}: ProfileHeaderProps) {
  const [shareOpen, setShareOpen] = useState(false);
  const [photoOpen, setPhotoOpen] = useState(false);
  const isCentered = layoutVariant === "centered";

  useEffect(() => {
    if (!photoOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPhotoOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [photoOpen]);

  const initials = profile.fullName
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join("");

  const portraitFrameClass = `relative overflow-hidden border-2 shadow-sm ${
    isDark ? "border-zinc-800 bg-zinc-900" : "border-zinc-200 bg-white"
  } ${
    layoutVariant === "compact"
      ? "h-36 w-36 sm:h-40 sm:w-40"
      : "h-40 w-40 sm:h-48 sm:w-48"
  } ${buttonRadiusClass === "rounded-full" ? "rounded-full" : "rounded-2xl"}`;

  return (
    <header className="relative pt-10 sm:pt-16 pb-12">
      <div
        className={`mx-auto max-w-4xl px-5 sm:px-8 pb-12 border-b ${
          isDark ? "border-zinc-800/80" : "border-zinc-200/90"
        }`}
      >
        {/* Top Micro-Bar */}
        <div className="flex items-center justify-between mb-8 sm:mb-10">
          <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.18em] opacity-60">
            <span
              className="h-2 w-2 rounded-full inline-block"
              style={{ backgroundColor: accentColor }}
            />
            <span>Digital Identity</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShareOpen(true)}
              className={`inline-flex items-center gap-1.5 border px-3 py-1.5 text-xs font-medium transition-colors ${buttonRadiusClass} ${
                isDark
                  ? "border-zinc-800 bg-zinc-900/70 text-zinc-200 hover:bg-zinc-800"
                  : "border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-100"
              }`}
            >
              <Share2 className="w-3.5 h-3.5" />
              Share
            </button>
          </div>
        </div>

        {/* Modern Hero Layout (No Cover Photo, Large Portrait) */}
        <div
          className={`flex flex-col ${
            isCentered
              ? "items-center text-center gap-7"
              : "md:flex-row md:items-center gap-8 md:gap-12"
          }`}
        >
          {/* Large Prominent Portrait (Click to Enlarge) */}
          <div className="relative shrink-0">
            {profile.profilePhotoUrl ? (
              <button
                type="button"
                onClick={() => setPhotoOpen(true)}
                aria-label={`View ${profile.fullName} profile photo`}
                className={`${portraitFrameClass} group block cursor-zoom-in focus:outline-none focus:ring-2 focus:ring-zinc-500`}
              >
                <Image
                  src={profile.profilePhotoUrl}
                  alt={profile.fullName}
                  fill
                  priority
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                  sizes="(max-width: 640px) 160px, 192px"
                />
                <span className="absolute bottom-2 left-2 flex h-7 w-7 items-center justify-center rounded-full bg-black/55 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                  <ZoomIn className="w-3.5 h-3.5" />
                </span>
              </button>
            ) : (
              <div className={portraitFrameClass}>
                <div className="flex h-full w-full flex-col items-center justify-center gap-1">
                  <span className="text-4xl sm:text-5xl font-serif tracking-tight opacity-80">
                    {initials || "ID"}
                  </span>
                  <span className="text-[10px] font-mono uppercase tracking-widest opacity-40">
                    Profile
                  </span>
                </div>
              </div>
            )}

            {profile.isVerified && (
              <div
                title="Verified Identity"
                className={`absolute -bottom-2 -right-2 flex h-9 w-9 items-center justify-center rounded-full border-2 shadow-sm ${
                  isDark
                    ? "border-zinc-950 bg-zinc-900"
                    : "border-zinc-50 bg-white"
                }`}
              >
                <BadgeCheck
                  className="w-5 h-5"
                  style={{ color: accentColor }}
                  aria-label="Verified Identity"
                />
              </div>
            )}
          </div>

          {/* Identity Copy & Primary Actions */}
          <div className={`flex-1 min-w-0 ${isCentered ? "max-w-xl" : ""}`}>
            {profile.organization && (
              <div
                className={`inline-flex items-center gap-1.5 border px-2.5 py-1 text-[11px] font-medium mb-3 ${
                  isDark
                    ? "border-zinc-800 bg-zinc-900/60 text-zinc-300"
                    : "border-zinc-200 bg-white text-zinc-700"
                }`}
              >
                <Sparkles className="w-3 h-3 opacity-60" />
                <span>{profile.organization}</span>
              </div>
            )}

            <h1
              className={`text-3xl sm:text-4xl md:text-5xl leading-[1.08] tracking-tight ${
                typography === "editorial"
                  ? "font-serif font-normal"
                  : typography === "classic"
                  ? "font-serif font-semibold"
                  : "font-sans font-bold"
              }`}
            >
              {profile.fullName}
            </h1>

            <p className="mt-2.5 text-base sm:text-lg font-medium opacity-85">
              {profile.professionalTitle}
            </p>

            {(profile.designation || profile.location) && (
              <div
                className={`mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm opacity-60 ${
                  isCentered ? "justify-center" : ""
                }`}
              >
                {profile.designation && <span>{profile.designation}</span>}
                {profile.designation && profile.location && (
                  <span aria-hidden="true">·</span>
                )}
                {profile.location && (
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" />
                    {profile.location}
                  </span>
                )}
              </div>
            )}

            {profile.shortIntro && (
              <p className="mt-4 text-sm sm:text-base leading-relaxed opacity-75">
                {profile.shortIntro}
              </p>
            )}

            {/* Effortless Primary Actions */}
            <div
              className={`mt-6 flex flex-wrap items-center gap-3 ${
                isCentered ? "justify-center" : ""
              }`}
            >
              <a
                href={`/api/vcard/${profile.slug}`}
                onClick={() =>
                  trackLinkClick({
                    profileId: profile.id,
                    targetType: "VCARD",
                    label: "Save Contact (.vcf)",
                  })
                }
                style={{ backgroundColor: accentColor }}
                className={`inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-white shadow-sm transition-all hover:opacity-90 active:scale-[0.99] ${
                  buttonRadiusClass === "rounded-none" ? "rounded-lg" : buttonRadiusClass
                }`}
              >
                <Download className="w-4 h-4" />
                Save Contact
              </a>

              <a
                href="#contact-heading"
                className={`inline-flex items-center gap-2 border px-5 py-3 text-sm font-medium transition-colors ${
                  buttonRadiusClass === "rounded-none" ? "rounded-lg" : buttonRadiusClass
                } ${
                  isDark
                    ? "border-zinc-700 bg-zinc-900 text-zinc-100 hover:bg-zinc-800"
                    : "border-zinc-300 bg-white text-zinc-900 hover:bg-zinc-100"
                }`}
              >
                Connect Now
              </a>
            </div>
          </div>
        </div>

        {/* Simple Quick-Jump Navigation */}
        <nav
          aria-label="Profile sections"
          className={`mt-10 flex flex-wrap gap-2 ${
            isCentered ? "justify-center" : ""
          }`}
        >
          {[
            { href: "#contact-heading", label: "Contact" },
            { href: "#bio-heading", label: "About" },
            { href: "#social-heading", label: "Social" },
            { href: "#exp-heading", label: "Experience" },
          ].map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`px-3 py-1.5 text-xs font-medium border transition-colors ${
                isDark
                  ? "border-zinc-800/80 text-zinc-400 hover:text-zinc-100 hover:border-zinc-700"
                  : "border-zinc-200 text-zinc-600 hover:text-zinc-950 hover:border-zinc-400 bg-white/70"
              } rounded-full`}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>

      {/* Enlarged Profile Photo Lightbox Modal */}
      {photoOpen && profile.profilePhotoUrl && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={`${profile.fullName} profile photo`}
          onClick={() => setPhotoOpen(false)}
        >
          <div
            className="relative max-w-xl w-full flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setPhotoOpen(false)}
              aria-label="Close photo preview"
              className="self-end mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/25 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative aspect-square w-full max-w-md overflow-hidden rounded-2xl border border-white/15 bg-zinc-950 shadow-2xl">
              <Image
                src={profile.profilePhotoUrl}
                alt={profile.fullName}
                fill
                className="object-cover"
                sizes="(max-width: 640px) 92vw, 448px"
              />
            </div>

            <p className="mt-3 text-sm font-medium text-white/85">
              {profile.fullName}
            </p>
          </div>
        </div>
      )}

      <ShareModal
        isOpen={shareOpen}
        onClose={() => setShareOpen(false)}
        profileId={profile.id}
        fullName={profile.fullName}
        profileUrl={profileUrl}
        isDark={isDark}
      />
    </header>
  );
}
