"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  BadgeCheck,
  Download,
  MapPin,
  Phone,
  Share2,
  Sparkles,
  X,
  ZoomIn,
} from "lucide-react";
import type { FullProfile } from "@/types";
import { buildContactHref } from "@/lib/contact-schemes";
import { IconRenderer, getSocialBrandColor } from "@/components/ui/IconRenderer";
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
  showSocial?: boolean;
}

export function ProfileHeader({
  profile,
  profileUrl,
  isDark,
  accentColor,
  buttonRadiusClass,
  layoutVariant,
  typography,
  showSocial = true,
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

  // Resolve primary phone number from profile.primaryPhone or visible PHONE contact
  const phoneContact = profile.contactMethods.find(
    (c) => c.isVisible && c.type === "PHONE"
  );
  const phoneValue = profile.primaryPhone?.trim() || phoneContact?.value?.trim() || "";
  const callHref = phoneValue ? buildContactHref("PHONE", phoneValue) : "";

  const visibleSocials = showSocial
    ? profile.socialLinks.filter((s) => s.isVisible)
    : [];

  const radius =
    buttonRadiusClass === "rounded-none" ? "rounded-xl" : buttonRadiusClass;

  const portraitFrameClass = `relative overflow-hidden border-2 shadow-md ${
    isDark ? "border-zinc-700 bg-zinc-900" : "border-white bg-white"
  } ${
    layoutVariant === "compact"
      ? "h-36 w-36 sm:h-40 sm:w-40"
      : "h-40 w-40 sm:h-48 sm:w-48"
  } ${buttonRadiusClass === "rounded-full" ? "rounded-full" : "rounded-2xl"}`;

  return (
    <header className="relative pt-6 sm:pt-10 pb-8">
      <div className="mx-auto max-w-4xl px-4 sm:px-8">
        {/* Commercial Single-Color Hero Card */}
        <div
          className={`relative overflow-hidden rounded-2xl border p-6 sm:p-10 transition-colors ${
            isDark
              ? "border-zinc-800 bg-zinc-900/70"
              : "border-zinc-200/90 bg-white shadow-[0_8px_30px_rgb(0,0,0,0.04)]"
          }`}
          style={{
            borderTopWidth: "4px",
            borderTopColor: accentColor,
          }}
        >
          {/* Subtle single-color commercial wash */}
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.045]"
            style={{ backgroundColor: accentColor }}
          />

          {/* Top Micro-Bar */}
          <div className="relative flex items-center justify-between mb-7">
            <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.18em] opacity-70">
              <span
                className="h-2 w-2 rounded-full inline-block"
                style={{ backgroundColor: accentColor }}
              />
              <span>Verified Digital Card</span>
            </div>

            <button
              type="button"
              onClick={() => setShareOpen(true)}
              className={`inline-flex items-center gap-1.5 border px-3.5 py-1.5 text-xs font-medium transition-colors rounded-lg ${
                isDark
                  ? "border-zinc-700 bg-zinc-900 text-zinc-200 hover:bg-zinc-800"
                  : "border-zinc-200 bg-zinc-50 text-zinc-700 hover:bg-zinc-100"
              }`}
            >
              <Share2 className="w-3.5 h-3.5" />
              Share
            </button>
          </div>

          {/* Hero Content */}
          <div
            className={`relative flex flex-col ${
              isCentered
                ? "items-center text-center gap-7"
                : "md:flex-row md:items-center gap-8 md:gap-10"
            }`}
          >
            {/* Large Clickable Portrait */}
            <div className="relative shrink-0">
              {profile.profilePhotoUrl ? (
                <button
                  type="button"
                  onClick={() => setPhotoOpen(true)}
                  aria-label={`View ${profile.fullName} profile photo`}
                  className={`${portraitFrameClass} group block cursor-zoom-in focus:outline-none`}
                  style={{
                    boxShadow: `0 12px 28px -8px ${accentColor}30`,
                  }}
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
                <div
                  className={portraitFrameClass}
                  style={{
                    boxShadow: `0 12px 28px -8px ${accentColor}25`,
                  }}
                >
                  <div className="flex h-full w-full flex-col items-center justify-center gap-1">
                    <span
                      className="text-4xl sm:text-5xl font-serif tracking-tight"
                      style={{ color: accentColor }}
                    >
                      {initials || "ID"}
                    </span>
                    <span className="text-[10px] font-mono uppercase tracking-widest opacity-45">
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
                      ? "border-zinc-900 bg-zinc-950"
                      : "border-white bg-white"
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

            {/* Identity Details & Primary CTAs */}
            <div className={`flex-1 min-w-0 ${isCentered ? "max-w-xl" : ""}`}>
              {profile.organization && (
                <div
                  className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold mb-3"
                  style={{
                    backgroundColor: `${accentColor}14`,
                    color: isDark ? "#E4E4E7" : accentColor,
                  }}
                >
                  <Sparkles className="w-3 h-3" />
                  <span>{profile.organization}</span>
                </div>
              )}

              <h1
                className={`text-3xl sm:text-4xl md:text-[2.75rem] leading-[1.08] tracking-tight ${
                  typography === "editorial"
                    ? "font-serif font-normal"
                    : typography === "classic"
                    ? "font-serif font-semibold"
                    : "font-sans font-bold"
                }`}
              >
                {profile.fullName}
              </h1>

              <p
                className="mt-2 text-base sm:text-lg font-semibold"
                style={{ color: isDark ? "#E4E4E7" : accentColor }}
              >
                {profile.professionalTitle}
              </p>

              {(profile.designation || profile.location) && (
                <div
                  className={`mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm opacity-70 ${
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
                <p className="mt-3.5 text-sm sm:text-base leading-relaxed opacity-75">
                  {profile.shortIntro}
                </p>
              )}

              {/* Primary Commercial CTAs: Call Now + Save Contact */}
              <div
                className={`mt-6 flex flex-wrap items-center gap-3 ${
                  isCentered ? "justify-center" : ""
                }`}
              >
                {callHref && (
                  <a
                    href={callHref}
                    onClick={() =>
                      trackLinkClick({
                        profileId: profile.id,
                        targetType: "CONTACT",
                        targetId: phoneContact?.id || null,
                        targetSubtype: "PHONE",
                        label: "Call Now (Hero)",
                      })
                    }
                    style={{ backgroundColor: accentColor }}
                    className={`inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:opacity-90 active:scale-[0.99] ${radius}`}
                  >
                    <Phone className="w-4 h-4" />
                    <span>Call Now</span>
                    <span className="hidden sm:inline font-mono text-xs opacity-85">
                      · {phoneValue}
                    </span>
                  </a>
                )}

                <a
                  href={`/api/vcard/${profile.slug}`}
                  onClick={() =>
                    trackLinkClick({
                      profileId: profile.id,
                      targetType: "VCARD",
                      label: "Save Contact (.vcf)",
                    })
                  }
                  style={callHref ? undefined : { backgroundColor: accentColor }}
                  className={`inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold transition-all active:scale-[0.99] ${radius} ${
                    callHref
                      ? isDark
                        ? "border border-zinc-700 bg-zinc-900 text-zinc-100 hover:bg-zinc-800"
                        : "border border-zinc-300 bg-white text-zinc-900 hover:bg-zinc-50"
                      : "text-white shadow-sm hover:opacity-90"
                  }`}
                >
                  <Download className="w-4 h-4" />
                  Save Contact
                </a>
              </div>
            </div>
          </div>

          {/* Social Presence Strip — Right Under Profile in Original Brand Colors */}
          {visibleSocials.length > 0 && (
            <div
              className={`relative mt-8 pt-6 border-t flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                isDark ? "border-zinc-800" : "border-zinc-200/80"
              }`}
            >
              <span className="text-[11px] font-mono uppercase tracking-[0.16em] opacity-55">
                Social Presence
              </span>

              <div className="flex flex-wrap items-center gap-2.5">
                {visibleSocials.map((social) => {
                  const brandColor = getSocialBrandColor(
                    social.icon || social.platform
                  );
                  return (
                    <a
                      key={social.id}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={social.platform}
                      aria-label={social.platform}
                      onClick={() =>
                        trackLinkClick({
                          profileId: profile.id,
                          targetType: "SOCIAL",
                          targetId: social.id,
                          targetSubtype: social.platform,
                          label: social.platform,
                        })
                      }
                      className={`group inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-medium transition-all hover:-translate-y-0.5 ${
                        isDark
                          ? "border-zinc-800 bg-zinc-950/70 text-zinc-200 hover:border-zinc-600"
                          : "border-zinc-200 bg-white text-zinc-800 hover:border-zinc-300 hover:shadow-sm"
                      }`}
                    >
                      <IconRenderer
                        name={social.icon || social.platform}
                        className="w-4 h-4 shrink-0"
                        brandColored
                      />
                      <span
                        className="font-semibold"
                        style={{ color: isDark ? undefined : brandColor }}
                      >
                        {social.platform}
                      </span>
                    </a>
                  );
                })}
              </div>
            </div>
          )}
        </div>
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
