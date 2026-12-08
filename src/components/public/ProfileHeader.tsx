"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import {
  ArrowUpRight,
  BadgeCheck,
  Download,
  MapPin,
  Mic,
  Phone,
  QrCode,
  Share2,
  ShieldCheck,
  Star,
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
  typography,
  showSocial = true,
}: ProfileHeaderProps) {
  const [shareOpen, setShareOpen] = useState(false);
  const [photoOpen, setPhotoOpen] = useState(false);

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

  const phoneContact = profile.contactMethods.find(
    (c) => c.isVisible && c.type === "PHONE"
  );
  const phoneValue =
    profile.primaryPhone?.trim() || phoneContact?.value?.trim() || "";
  const callHref = phoneValue ? buildContactHref("PHONE", phoneValue) : "";

  const visibleSocials = showSocial
    ? profile.socialLinks.filter((s) => s.isVisible)
    : [];

  const ctaRadius =
    buttonRadiusClass === "rounded-none" ? "rounded-2xl" : buttonRadiusClass;

  return (
    <aside aria-label="Identity Summary">
      {/* iOS Frosted Glass Identity Card */}
      <div
        className={`relative overflow-hidden rounded-[2rem] border p-6 sm:p-8 backdrop-blur-2xl transition-all ${
          isDark
            ? "border-white/15 bg-zinc-900/65 text-zinc-100 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.65)] ring-1 ring-inset ring-white/10"
            : "border-white/85 bg-white/75 text-slate-900 shadow-[0_20px_50px_-15px_rgba(15,61,110,0.12)] ring-1 ring-inset ring-white"
        }`}
      >
        {/* Top Minimal Header */}
        <div className="flex items-center justify-between gap-3 mb-7">
          <div className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] opacity-65">
            <span
              className="h-2 w-2 rounded-full inline-block"
              style={{ backgroundColor: accentColor }}
            />
            <span>Digital Identity</span>
          </div>

          <button
            type="button"
            onClick={() => setShareOpen(true)}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium backdrop-blur-md transition-all ${
              isDark
                ? "border-white/15 bg-white/10 text-zinc-100 hover:bg-white/15"
                : "border-slate-200/80 bg-white/80 text-slate-700 hover:bg-white shadow-xs"
            }`}
          >
            <QrCode className="w-3.5 h-3.5 opacity-75" />
            <Share2 className="w-3.5 h-3.5" />
            <span>Share</span>
          </button>
        </div>

        {/* Portrait + Identity Stack */}
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
          <div className="relative mb-6">
            {profile.profilePhotoUrl ? (
              <button
                type="button"
                onClick={() => setPhotoOpen(true)}
                aria-label={`View ${profile.fullName} profile photo`}
                className={`group relative block h-40 w-40 sm:h-44 sm:w-44 overflow-hidden rounded-3xl border-[3px] shadow-xl cursor-zoom-in focus:outline-none ${
                  isDark
                    ? "border-white/20 bg-zinc-950"
                    : "border-white bg-slate-100"
                }`}
              >
                <Image
                  src={profile.profilePhotoUrl}
                  alt={profile.fullName}
                  fill
                  priority
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                  sizes="176px"
                />
                <span className="absolute bottom-2.5 left-2.5 flex h-7 w-7 items-center justify-center rounded-full bg-black/50 backdrop-blur-md text-white opacity-0 group-hover:opacity-100 transition-opacity">
                  <ZoomIn className="w-3.5 h-3.5" />
                </span>
              </button>
            ) : (
              <div
                className={`relative h-40 w-40 sm:h-44 sm:w-44 overflow-hidden rounded-3xl border-[3px] shadow-lg flex flex-col items-center justify-center backdrop-blur-md ${
                  isDark
                    ? "border-white/20 bg-zinc-950/60"
                    : "border-white bg-white/90"
                }`}
              >
                <span
                  className="text-5xl font-serif tracking-tight"
                  style={{ color: isDark ? "#E4E4E7" : accentColor }}
                >
                  {initials || "ID"}
                </span>
                <span className="mt-1 text-[10px] font-mono uppercase tracking-widest opacity-45">
                  Profile Photo
                </span>
              </div>
            )}

            {profile.isVerified && (
              <div
                title="Verified Identity"
                className={`absolute -bottom-2 -right-2 flex h-9 w-9 items-center justify-center rounded-full border-2 shadow-md ${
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

          {profile.organization && (
            <div
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold mb-3 backdrop-blur-md"
              style={{
                backgroundColor: isDark
                  ? "rgba(255,255,255,0.1)"
                  : `${accentColor}12`,
                color: isDark ? "#E4E4E7" : accentColor,
              }}
            >
              <Star className="w-3 h-3 fill-current" />
              <span>{profile.organization}</span>
            </div>
          )}

          <h1
            className={`text-3xl sm:text-4xl leading-[1.1] tracking-tight ${
              typography === "modern"
                ? "font-sans font-bold"
                : typography === "classic"
                ? "font-serif font-semibold"
                : "font-serif font-normal"
            }`}
            style={{ color: isDark ? "#FFFFFF" : "#0B2440" }}
          >
            {profile.fullName}
          </h1>

          <p
            className="mt-2 text-base font-semibold"
            style={{ color: isDark ? "#D4D4D8" : accentColor }}
          >
            {profile.professionalTitle}
          </p>

          <div className="mt-3 space-y-1.5 text-xs sm:text-sm opacity-75">
            {profile.designation && (
              <p className="inline-flex items-center gap-2">
                <Mic className="w-3.5 h-3.5 shrink-0 opacity-70" />
                <span>{profile.designation}</span>
              </p>
            )}
            {profile.location && (
              <p className="flex items-center justify-center lg:justify-start gap-2">
                <MapPin className="w-3.5 h-3.5 shrink-0 opacity-70" />
                <span>{profile.location}</span>
              </p>
            )}
          </div>

          {profile.shortIntro && (
            <p className="mt-4 text-sm leading-relaxed opacity-75">
              {profile.shortIntro}
            </p>
          )}

          {/* Primary Actions */}
          <div className="mt-6 w-full grid grid-cols-1 sm:grid-cols-2 gap-2.5">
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
              className={`inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:opacity-90 active:scale-[0.98] ${ctaRadius}`}
            >
              <Download className="w-4 h-4" />
              <span>Save Contact</span>
            </a>

            <a
              href={callHref || "#contact-info"}
              onClick={() => {
                if (callHref) {
                  trackLinkClick({
                    profileId: profile.id,
                    targetType: "CONTACT",
                    targetId: phoneContact?.id || null,
                    targetSubtype: "PHONE",
                    label: "Call Now (Hero)",
                  });
                }
              }}
              className={`inline-flex items-center justify-center gap-2 border px-4 py-3 text-sm font-semibold backdrop-blur-md transition-all active:scale-[0.98] ${ctaRadius} ${
                isDark
                  ? "border-white/15 bg-white/10 text-zinc-100 hover:bg-white/15"
                  : "border-slate-200/90 bg-white/85 text-slate-800 hover:bg-white shadow-xs"
              }`}
            >
              <Phone
                className="w-4 h-4"
                style={{ color: isDark ? undefined : accentColor }}
              />
              <span>Call Now</span>
            </a>
          </div>
        </div>

        {/* Social Presence (Original Brand Colors) */}
        {visibleSocials.length > 0 && (
          <div
            id="social-heading"
            className={`mt-7 pt-6 border-t ${
              isDark ? "border-white/10" : "border-slate-900/[0.06]"
            }`}
          >
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] opacity-55 mb-3 text-center lg:text-left">
              Social Presence
            </p>
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2">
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
                    onClick={() =>
                      trackLinkClick({
                        profileId: profile.id,
                        targetType: "SOCIAL",
                        targetId: social.id,
                        targetSubtype: social.platform,
                        label: social.platform,
                      })
                    }
                    className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-semibold backdrop-blur-md transition-all hover:-translate-y-0.5 ${
                      isDark
                        ? "border-white/15 bg-white/[0.06] text-zinc-200 hover:bg-white/[0.12]"
                        : "border-slate-200/80 bg-white/85 text-slate-800 hover:bg-white shadow-xs"
                    }`}
                  >
                    <IconRenderer
                      name={social.icon || social.platform}
                      className="w-4 h-4 shrink-0"
                      brandColored
                    />
                    <span style={{ color: isDark ? undefined : brandColor }}>
                      {social.platform}
                    </span>
                    <ArrowUpRight className="w-3 h-3 opacity-40" />
                  </a>
                );
              })}
            </div>
          </div>
        )}

        {/* Minimal Footer Badge */}
        <div
          className={`mt-6 pt-4 border-t flex items-center justify-between text-[11px] opacity-55 ${
            isDark ? "border-white/10" : "border-slate-900/[0.06]"
          }`}
        >
          <span className="inline-flex items-center gap-1.5 font-medium">
            <ShieldCheck className="w-3.5 h-3.5" style={{ color: accentColor }} />
            Verified Profile
          </span>
          <span>© {new Date().getFullYear()}</span>
        </div>
      </div>

      {/* Enlarged Profile Photo Lightbox Modal (Portal to document.body) */}
      {photoOpen &&
        profile.profilePhotoUrl &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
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
                className="self-end mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative aspect-square w-full max-w-md overflow-hidden rounded-3xl border border-white/20 bg-zinc-950 shadow-2xl">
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
          </div>,
          document.body
        )}

      <ShareModal
        isOpen={shareOpen}
        onClose={() => setShareOpen(false)}
        profileId={profile.id}
        slug={profile.slug}
        fullName={profile.fullName}
        profileUrl={profileUrl}
        isDark={isDark}
      />
    </aside>
  );
}
