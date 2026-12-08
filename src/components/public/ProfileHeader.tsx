"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  BadgeCheck,
  ChevronRight,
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
import { buildContactHref, isExternalContactType } from "@/lib/contact-schemes";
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
  showContacts?: boolean;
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
  showContacts = true,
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

  const phoneContact = profile.contactMethods.find(
    (c) => c.isVisible && c.type === "PHONE"
  );
  const phoneValue =
    profile.primaryPhone?.trim() || phoneContact?.value?.trim() || "";
  const callHref = phoneValue ? buildContactHref("PHONE", phoneValue) : "";

  const visibleContacts = showContacts
    ? profile.contactMethods.filter((c) => c.isVisible)
    : [];
  const visibleSocials = showSocial
    ? profile.socialLinks.filter((s) => s.isVisible)
    : [];

  return (
    <header className="relative pt-5 sm:pt-10 pb-5">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        {/* iPhone-Style Frosted Glass Identity Card */}
        <div
          className={`relative overflow-hidden rounded-[2rem] border backdrop-blur-2xl transition-all ${
            isDark
              ? "border-white/15 bg-zinc-900/65 text-zinc-100 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.65)] ring-1 ring-inset ring-white/10"
              : "border-white/80 bg-white/75 text-slate-900 shadow-[0_24px_60px_-15px_rgba(15,61,110,0.14)] ring-1 ring-inset ring-white/90"
          }`}
        >
          {/* Subtle Single-Color Top Wave Accent */}
          <svg
            viewBox="0 0 1200 70"
            preserveAspectRatio="none"
            className="pointer-events-none absolute top-0 left-0 w-full h-9 sm:h-11"
            aria-hidden="true"
          >
            <path
              d="M0,0 L1200,0 L1200,24 C950,60 650,4 320,28 C160,40 60,20 0,42 Z"
              fill={accentColor}
              fillOpacity={isDark ? 0.45 : 0.92}
            />
            <path
              d="M0,0 L1200,0 L1200,12 C880,42 520,2 220,20 C110,28 40,14 0,26 Z"
              fill="#FFFFFF"
              fillOpacity={0.16}
            />
          </svg>

          {/* Subtle Bottom-Right Single-Color Wave Accent */}
          <svg
            viewBox="0 0 500 90"
            preserveAspectRatio="none"
            className="pointer-events-none absolute bottom-0 right-0 w-60 sm:w-88 h-12 sm:h-14"
            aria-hidden="true"
          >
            <path
              d="M500,90 L0,90 C130,85 210,55 310,45 C395,36 455,15 500,0 Z"
              fill={accentColor}
              fillOpacity={isDark ? 0.45 : 0.92}
            />
          </svg>

          <div className="relative px-5 pt-11 pb-6 sm:px-10 sm:pt-14 sm:pb-7">
            {/* Top Bar */}
            <div className="flex items-center justify-between gap-3 mb-7">
              <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] opacity-70">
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
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium backdrop-blur-md transition-all ${
                    isDark
                      ? "border-white/15 bg-white/10 text-zinc-100 hover:bg-white/15"
                      : "border-slate-200/80 bg-white/80 text-slate-700 hover:bg-white shadow-xs"
                  }`}
                >
                  <QrCode className="w-3.5 h-3.5 opacity-75" />
                  <Share2 className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Share & QR</span>
                </button>
              </div>
            </div>

            {/* Hero Split: Large Portrait + Identity */}
            <div
              className={`flex flex-col ${
                isCentered
                  ? "items-center text-center gap-7"
                  : "md:flex-row md:items-start gap-7 md:gap-10"
              }`}
            >
              {/* Large Clickable Portrait */}
              <div className="relative shrink-0 self-start mx-auto md:mx-0">
                {profile.profilePhotoUrl ? (
                  <button
                    type="button"
                    onClick={() => setPhotoOpen(true)}
                    aria-label={`View ${profile.fullName} profile photo`}
                    className={`group relative block overflow-hidden rounded-3xl border-[3px] shadow-xl cursor-zoom-in focus:outline-none ${
                      isDark
                        ? "border-white/20 bg-zinc-950"
                        : "border-white bg-slate-100"
                    } ${
                      layoutVariant === "compact"
                        ? "h-40 w-36 sm:h-44 sm:w-40"
                        : "h-48 w-44 sm:h-52 sm:w-48"
                    }`}
                  >
                    <Image
                      src={profile.profilePhotoUrl}
                      alt={profile.fullName}
                      fill
                      priority
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                      sizes="(max-width: 640px) 176px, 192px"
                    />
                    <span className="absolute bottom-2.5 left-2.5 flex h-7 w-7 items-center justify-center rounded-full bg-black/50 backdrop-blur-md text-white opacity-0 group-hover:opacity-100 transition-opacity">
                      <ZoomIn className="w-3.5 h-3.5" />
                    </span>
                  </button>
                ) : (
                  <div
                    className={`relative overflow-hidden rounded-3xl border-[3px] shadow-lg flex flex-col items-center justify-center backdrop-blur-md ${
                      isDark
                        ? "border-white/20 bg-zinc-950/60"
                        : "border-white bg-white/85"
                    } h-48 w-44 sm:h-52 sm:w-48`}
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
                      className="w-6 h-6"
                      style={{ color: "#1D63DC" }}
                      aria-label="Verified Identity"
                    />
                  </div>
                )}
              </div>

              {/* Right Column: Info & Buttons */}
              <div className={`flex-1 min-w-0 ${isCentered ? "max-w-xl" : ""}`}>
                {profile.organization && (
                  <div
                    className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-semibold mb-3.5 backdrop-blur-md"
                    style={{
                      backgroundColor: isDark
                        ? "rgba(255,255,255,0.1)"
                        : `${accentColor}14`,
                      color: isDark ? "#E4E4E7" : accentColor,
                    }}
                  >
                    <Star className="w-3 h-3 fill-current" />
                    <span>{profile.organization}</span>
                  </div>
                )}

                <h1
                  className={`text-3xl sm:text-4xl md:text-[2.65rem] leading-[1.08] tracking-tight ${
                    typography === "modern"
                      ? "font-sans font-bold"
                      : typography === "classic"
                      ? "font-serif font-semibold"
                      : "font-serif font-normal"
                  }`}
                  style={{ color: isDark ? "#FFFFFF" : "#0D2B4B" }}
                >
                  {profile.fullName}
                </h1>

                <p
                  className="mt-2 text-base sm:text-lg font-semibold"
                  style={{ color: isDark ? "#D4D4D8" : accentColor }}
                >
                  {profile.professionalTitle}
                </p>

                <div
                  className={`mt-3 space-y-1.5 text-xs sm:text-sm opacity-75 ${
                    isCentered ? "flex flex-col items-center" : ""
                  }`}
                >
                  {profile.designation && (
                    <p className="inline-flex items-center gap-2">
                      <Mic className="w-3.5 h-3.5 shrink-0 opacity-70" />
                      <span>{profile.designation}</span>
                    </p>
                  )}
                  {profile.location && (
                    <p className="flex items-center gap-2">
                      <MapPin className="w-3.5 h-3.5 shrink-0 opacity-70" />
                      <span>{profile.location}</span>
                    </p>
                  )}
                </div>

                {profile.shortIntro && (
                  <p className="mt-4 text-sm leading-relaxed opacity-75 max-w-xl">
                    {profile.shortIntro}
                  </p>
                )}

                {/* Primary Buttons: Save Contact + Call Now */}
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
                    className={`inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white shadow-md transition-all hover:opacity-90 active:scale-[0.98] ${
                      buttonRadiusClass === "rounded-none"
                        ? "rounded-2xl"
                        : buttonRadiusClass
                    }`}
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
                    className={`inline-flex items-center gap-2 border px-5 py-2.5 text-sm font-semibold backdrop-blur-md transition-all active:scale-[0.98] ${
                      buttonRadiusClass === "rounded-none"
                        ? "rounded-2xl"
                        : buttonRadiusClass
                    } ${
                      isDark
                        ? "border-white/15 bg-white/10 text-zinc-100 hover:bg-white/15"
                        : "border-slate-200/90 bg-white/80 text-slate-800 hover:bg-white shadow-xs"
                    }`}
                  >
                    <Phone
                      className="w-4 h-4"
                      style={{ color: isDark ? undefined : accentColor }}
                    />
                    <span>{phoneValue ? `Call Now` : "Contact"}</span>
                  </a>
                </div>
              </div>
            </div>

            {/* CONTACT INFORMATION (Inside Glass Card) */}
            {visibleContacts.length > 0 && (
              <div
                id="contact-info"
                className={`mt-9 pt-7 border-t ${
                  isDark ? "border-white/10" : "border-slate-900/[0.07]"
                }`}
              >
                <div className="flex items-center gap-3 mb-4">
                  <span
                    className="h-[2px] w-6 inline-block rounded-full"
                    style={{ backgroundColor: accentColor }}
                  />
                  <h2 className="text-[11px] font-bold uppercase tracking-[0.2em] opacity-70">
                    Contact Information
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {visibleContacts.map((contact) => {
                    const href = buildContactHref(
                      contact.type,
                      contact.value,
                      contact.customUrl
                    );
                    const external = isExternalContactType(contact.type);

                    return (
                      <a
                        key={contact.id}
                        href={href}
                        target={external ? "_blank" : undefined}
                        rel={external ? "noopener noreferrer" : undefined}
                        onClick={() =>
                          trackLinkClick({
                            profileId: profile.id,
                            targetType: "CONTACT",
                            targetId: contact.id,
                            targetSubtype: contact.type,
                            label: contact.title,
                          })
                        }
                        className={`group flex items-center justify-between rounded-2xl border p-3.5 backdrop-blur-md transition-all hover:-translate-y-0.5 ${
                          isDark
                            ? "border-white/10 bg-white/[0.04] hover:bg-white/[0.08]"
                            : "border-slate-200/70 bg-white/70 hover:bg-white hover:shadow-sm"
                        }`}
                      >
                        <div className="flex items-center gap-3.5 min-w-0">
                          <div
                            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full"
                            style={{
                              backgroundColor: isDark
                                ? "rgba(255,255,255,0.08)"
                                : `${accentColor}12`,
                              color: isDark ? "#E4E4E7" : accentColor,
                            }}
                          >
                            <IconRenderer
                              name={contact.icon}
                              className="w-5 h-5"
                            />
                          </div>
                          <div className="min-w-0">
                            <p className="text-[10px] font-semibold uppercase tracking-wider opacity-55 truncate">
                              {contact.title}
                            </p>
                            <p className="text-sm font-semibold truncate mt-0.5">
                              {contact.value}
                            </p>
                          </div>
                        </div>
                        <ChevronRight className="w-4 h-4 shrink-0 opacity-40 group-hover:opacity-90 transition-opacity" />
                      </a>
                    );
                  })}
                </div>
              </div>
            )}

            {/* SOCIAL PRESENCE (Inside Glass Card, Original Brand Colors) */}
            {visibleSocials.length > 0 && (
              <div
                id="social-heading"
                className={`mt-7 pt-6 border-t flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                  isDark ? "border-white/10" : "border-slate-900/[0.07]"
                }`}
              >
                <div className="flex items-center gap-3">
                  <span
                    className="h-[2px] w-6 inline-block rounded-full"
                    style={{ backgroundColor: accentColor }}
                  />
                  <h2 className="text-[11px] font-bold uppercase tracking-[0.2em] opacity-70">
                    Social Presence
                  </h2>
                </div>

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
                        onClick={() =>
                          trackLinkClick({
                            profileId: profile.id,
                            targetType: "SOCIAL",
                            targetId: social.id,
                            targetSubtype: social.platform,
                            label: social.platform,
                          })
                        }
                        className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold backdrop-blur-md transition-all hover:-translate-y-0.5 ${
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
                        <ArrowUpRight className="w-3.5 h-3.5 opacity-45" />
                      </a>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Card Footer Strip */}
            <div
              className={`mt-7 pt-4 border-t flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px] ${
                isDark ? "border-white/10" : "border-slate-900/[0.07]"
              }`}
            >
              <div className="inline-flex items-center gap-1.5 font-medium uppercase tracking-wider opacity-60">
                <ShieldCheck className="w-3.5 h-3.5" style={{ color: accentColor }} />
                <span>Personal Digital Profile</span>
              </div>
              <p className="font-medium text-[11px] z-10">
                <span className={isDark ? "text-zinc-300" : "text-slate-500 sm:text-white/95"}>
                  © {new Date().getFullYear()} · All Rights Reserved
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Enlarged Profile Photo Lightbox Modal */}
      {photoOpen && profile.profilePhotoUrl && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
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
        </div>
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
    </header>
  );
}
