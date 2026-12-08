"use client";

import { useState } from "react";
import Image from "next/image";
import { BadgeCheck, Download, MapPin, Share2 } from "lucide-react";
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
  const isCentered = layoutVariant === "centered";

  const initials = profile.fullName
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join("");

  return (
    <header className="relative">
      {/* Cover Band */}
      <div
        className={`relative w-full overflow-hidden border-b ${
          isDark ? "border-zinc-800 bg-zinc-900" : "border-zinc-200 bg-zinc-200/70"
        } ${layoutVariant === "compact" ? "h-40 sm:h-48" : "h-48 sm:h-64 md:h-72"}`}
      >
        {profile.coverPhotoUrl ? (
          <Image
            src={profile.coverPhotoUrl}
            alt={`${profile.fullName} cover`}
            fill
            priority
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 1024px"
          />
        ) : (
          <div
            className="h-full w-full"
            style={{
              backgroundImage: isDark
                ? "radial-gradient(circle at 20% 30%, rgba(255,255,255,0.06), transparent 60%)"
                : "radial-gradient(circle at 20% 30%, rgba(0,0,0,0.04), transparent 60%)",
            }}
          />
        )}
      </div>

      {/* Identity Block */}
      <div
        className={`mx-auto max-w-4xl px-5 sm:px-8 pb-10 border-b ${
          isDark ? "border-zinc-800/80" : "border-zinc-200/80"
        }`}
      >
        <div
          className={`flex flex-col ${
            isCentered
              ? "items-center text-center -mt-16 sm:-mt-20"
              : "sm:flex-row sm:items-end sm:justify-between gap-6 -mt-14 sm:-mt-16"
          }`}
        >
          {/* Portrait */}
          <div
            className={`relative shrink-0 overflow-hidden border-4 ${
              isDark
                ? "border-zinc-950 bg-zinc-900"
                : "border-zinc-50 bg-zinc-100"
            } ${
              layoutVariant === "compact"
                ? "h-24 w-24 sm:h-28 sm:w-28"
                : "h-28 w-28 sm:h-36 sm:w-36"
            }`}
          >
            {profile.profilePhotoUrl ? (
              <Image
                src={profile.profilePhotoUrl}
                alt={profile.fullName}
                fill
                priority
                className="object-cover"
                sizes="144px"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-2xl sm:text-3xl font-semibold tracking-tight opacity-70">
                {initials || "ID"}
              </div>
            )}
          </div>

          {/* Primary Actions */}
          <div
            className={`flex flex-wrap items-center gap-2.5 ${
              isCentered ? "mt-5 justify-center" : "mt-4 sm:mt-0 sm:pb-2"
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
              className={`inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-90 ${buttonRadiusClass}`}
            >
              <Download className="w-4 h-4" />
              Save Contact
            </a>

            <button
              type="button"
              onClick={() => setShareOpen(true)}
              className={`inline-flex items-center gap-2 border px-4 py-2.5 text-sm font-medium transition-colors ${buttonRadiusClass} ${
                isDark
                  ? "border-zinc-700 bg-zinc-900 text-zinc-100 hover:bg-zinc-800"
                  : "border-zinc-300 bg-white text-zinc-900 hover:bg-zinc-100"
              }`}
            >
              <Share2 className="w-4 h-4" />
              Share
            </button>
          </div>
        </div>

        {/* Name & Title Hierarchy */}
        <div className={`mt-6 ${isCentered ? "mx-auto max-w-2xl" : "max-w-2xl"}`}>
          <div
            className={`flex items-center gap-2 ${
              isCentered ? "justify-center" : ""
            }`}
          >
            <h1
              className={`text-3xl sm:text-4xl md:text-[2.65rem] leading-[1.12] tracking-tight ${
                typography === "editorial"
                  ? "font-serif font-normal"
                  : typography === "classic"
                  ? "font-serif font-semibold"
                  : "font-sans font-bold"
              }`}
            >
              {profile.fullName}
            </h1>
            {profile.isVerified && (
              <BadgeCheck
                className="w-5 h-5 shrink-0"
                style={{ color: accentColor }}
                aria-label="Verified Identity"
              />
            )}
          </div>

          <p className="mt-2 text-base sm:text-lg font-medium opacity-90">
            {profile.professionalTitle}
          </p>

          {(profile.designation || profile.organization || profile.location) && (
            <div
              className={`mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm opacity-65 ${
                isCentered ? "justify-center" : ""
              }`}
            >
              {profile.designation && <span>{profile.designation}</span>}
              {profile.designation && profile.organization && (
                <span aria-hidden="true">·</span>
              )}
              {profile.organization && <span>{profile.organization}</span>}
              {profile.location && (
                <>
                  {(profile.designation || profile.organization) && (
                    <span aria-hidden="true">·</span>
                  )}
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" />
                    {profile.location}
                  </span>
                </>
              )}
            </div>
          )}

          {profile.shortIntro && (
            <p className="mt-4 text-sm sm:text-base leading-relaxed opacity-80">
              {profile.shortIntro}
            </p>
          )}
        </div>
      </div>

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
