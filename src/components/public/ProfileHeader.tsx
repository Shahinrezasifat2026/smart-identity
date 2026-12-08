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
    <header className="relative pt-6 sm:pt-10 pb-6">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        {/* Main Commercial Identity Card */}
        <div
          className={`relative overflow-hidden rounded-3xl border transition-colors ${
            isDark
              ? "border-zinc-800 bg-zinc-900 text-zinc-100 shadow-2xl"
              : "border-slate-200/90 bg-white text-slate-900 shadow-[0_24px_60px_-15px_rgba(15,61,110,0.12)]"
          }`}
        >
          {/* Subtle Top Deep-Navy Wave Accent */}
          <svg
            viewBox="0 0 1200 70"
            preserveAspectRatio="none"
            className="pointer-events-none absolute top-0 left-0 w-full h-10 sm:h-12"
            aria-hidden="true"
          >
            <path
              d="M0,0 L1200,0 L1200,26 C950,62 650,4 320,30 C160,42 60,22 0,44 Z"
              fill={accentColor}
              fillOpacity={isDark ? 0.35 : 0.95}
            />
            <path
              d="M0,0 L1200,0 L1200,14 C880,44 520,2 220,22 C110,30 40,16 0,28 Z"
              fill="#FFFFFF"
              fillOpacity={0.14}
            />
          </svg>

          {/* Subtle Bottom-Right Deep-Navy Wave Accent */}
          <svg
            viewBox="0 0 500 90"
            preserveAspectRatio="none"
            className="pointer-events-none absolute bottom-0 right-0 w-64 sm:w-96 h-14 sm:h-16"
            aria-hidden="true"
          >
            <path
              d="M500,90 L0,90 C130,85 210,55 310,45 C395,36 455,15 500,0 Z"
              fill={accentColor}
              fillOpacity={isDark ? 0.4 : 0.95}
            />
            <path
              d="M500,90 L110,90 C220,76 310,52 390,42 C445,35 478,20 500,10 Z"
              fill="#FFFFFF"
              fillOpacity={0.1}
            />
          </svg>

          <div className="relative px-6 pt-12 pb-6 sm:px-10 sm:pt-14 sm:pb-7">
            {/* Top Bar */}
            <div className="flex items-center justify-between gap-4 mb-8">
              <div className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] opacity-75">
                <span
                  className="h-2 w-2 rounded-full inline-block"
                  style={{ backgroundColor: accentColor }}
                />
                <span>Digital Identity</span>
              </div>

              <button
                type="button"
                onClick={() => setShareOpen(true)}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-medium shadow-xs transition-colors ${
                  isDark
                    ? "border-zinc-700 bg-zinc-800 text-zinc-100 hover:bg-zinc-700"
                    : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                }`}
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>Share Profile</span>
              </button>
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
                    className={`group relative block overflow-hidden rounded-2xl border-4 shadow-lg cursor-zoom-in focus:outline-none ${
                      isDark
                        ? "border-zinc-800 bg-zinc-950"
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
                    <span className="absolute bottom-2.5 left-2.5 flex h-7 w-7 items-center justify-center rounded-full bg-black/55 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                      <ZoomIn className="w-3.5 h-3.5" />
                    </span>
                  </button>
                ) : (
                  <div
                    className={`relative overflow-hidden rounded-2xl border-4 shadow-lg flex flex-col items-center justify-center ${
                      isDark
                        ? "border-zinc-800 bg-zinc-950"
                        : "border-white bg-slate-50"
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
                    className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-semibold mb-3.5"
                    style={{
                      backgroundColor: isDark
                        ? "rgba(255,255,255,0.08)"
                        : `${accentColor}12`,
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
                    className={`inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:opacity-90 active:scale-[0.99] ${
                      buttonRadiusClass === "rounded-none"
                        ? "rounded-xl"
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
                    className={`inline-flex items-center gap-2 border px-5 py-2.5 text-sm font-semibold transition-colors ${
                      buttonRadiusClass === "rounded-none"
                        ? "rounded-xl"
                        : buttonRadiusClass
                    } ${
                      isDark
                        ? "border-zinc-700 bg-zinc-800 text-zinc-100 hover:bg-zinc-700"
                        : "border-slate-200 bg-white text-slate-800 hover:bg-slate-50 shadow-xs"
                    }`}
                  >
                    <Phone className="w-4 h-4" style={{ color: isDark ? undefined : accentColor }} />
                    <span>{phoneValue ? `Call Now` : "Call Now"}</span>
                  </a>
                </div>
              </div>
            </div>

            {/* CONTACT INFORMATION (Inside Card) */}
            {visibleContacts.length > 0 && (
              <div
                id="contact-info"
                className={`mt-10 pt-7 border-t ${
                  isDark ? "border-zinc-800" : "border-slate-200/80"
                }`}
              >
                <div className="flex items-center gap-3 mb-4">
                  <span
                    className="h-[2px] w-6 inline-block"
                    style={{ backgroundColor: accentColor }}
                  />
                  <h2 className="text-[11px] font-bold uppercase tracking-[0.2em] opacity-75">
                    Contact Information
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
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
                        className={`group flex items-center justify-between rounded-2xl border p-3.5 transition-all hover:-translate-y-0.5 ${
                          isDark
                            ? "border-zinc-800 bg-zinc-950/50 hover:border-zinc-600"
                            : "border-slate-200/90 bg-white hover:border-slate-300 hover:shadow-sm"
                        }`}
                      >
                        <div className="flex items-center gap-3.5 min-w-0">
                          <div
                            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full"
                            style={{
                              backgroundColor: isDark
                                ? "rgba(255,255,255,0.07)"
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

            {/* SOCIAL PRESENCE (Inside Card, Original Brand Colors) */}
            {visibleSocials.length > 0 && (
              <div
                id="social-heading"
                className={`mt-7 pt-6 border-t flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                  isDark ? "border-zinc-800" : "border-slate-200/80"
                }`}
              >
                <div className="flex items-center gap-3">
                  <span
                    className="h-[2px] w-6 inline-block"
                    style={{ backgroundColor: accentColor }}
                  />
                  <h2 className="text-[11px] font-bold uppercase tracking-[0.2em] opacity-75">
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
                        className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition-all hover:-translate-y-0.5 ${
                          isDark
                            ? "border-zinc-700 bg-zinc-950 text-zinc-200 hover:border-zinc-500"
                            : "border-slate-200 bg-white text-slate-800 hover:border-slate-300 shadow-xs"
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
                isDark ? "border-zinc-800" : "border-slate-200/70"
              }`}
            >
              <div className="inline-flex items-center gap-1.5 font-medium uppercase tracking-wider opacity-60">
                <ShieldCheck className="w-3.5 h-3.5" style={{ color: accentColor }} />
                <span>Personal Digital Profile</span>
              </div>
              <p className="text-white/90 sm:pr-1 font-medium text-[11px] z-10 mix-blend-normal">
                <span className={isDark ? "text-zinc-300" : "text-slate-500 sm:text-white/90"}>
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
