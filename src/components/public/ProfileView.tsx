"use client";

import { motion, useReducedMotion } from "framer-motion";
import { DEFAULT_SECTION_VISIBILITY, type FullProfile, type SectionVisibilityMap } from "@/types";
import { parseJsonObject } from "@/lib/utils";
import { ProfileHeader } from "./ProfileHeader";
import { BiographySection } from "./BiographySection";
import { CustomLinksSection } from "./CustomLinksSection";
import { GallerySection } from "./GallerySection";
import { ProfessionalSection } from "./ProfessionalSection";
import { ProfileTracker } from "./ProfileTracker";

interface ProfileViewProps {
  profile: FullProfile;
  profileUrl: string;
}

export function ProfileView({ profile, profileUrl }: ProfileViewProps) {
  const prefersReducedMotion = useReducedMotion();
  const theme = profile.themeSetting;

  const isDark = theme?.mode === "DARK";
  const rawAccent = theme?.accentColor;
  const accentColor =
    !rawAccent ||
    rawAccent.toUpperCase() === "#18181B" ||
    rawAccent.toUpperCase() === "#163A5F"
      ? "#0F3D6E"
      : rawAccent;
  const backgroundColor =
    theme?.backgroundColor && theme.backgroundColor.toUpperCase() !== "#FAFAFA"
      ? theme.backgroundColor
      : isDark
      ? "#090B10"
      : "#E9F0F8";
  const typography = theme?.typography || "editorial";
  const layoutVariant = theme?.layoutVariant || "asymmetric";
  const buttonStyle = theme?.buttonStyle || "soft";

  const buttonRadiusClass =
    buttonStyle === "pill"
      ? "rounded-full"
      : buttonStyle === "sharp"
      ? "rounded-none"
      : "rounded-2xl";

  const visibility: SectionVisibilityMap = parseJsonObject<SectionVisibilityMap>(
    theme?.sectionVisibility as string | SectionVisibilityMap | null | undefined,
    DEFAULT_SECTION_VISIBILITY
  );

  const hasBiography = Boolean(visibility.biography && profile.biography);
  const hasCustomLinks = Boolean(
    visibility.customLinks && profile.customLinks.some((l) => l.isVisible)
  );
  const hasGallery = Boolean(
    visibility.gallery && profile.galleryImages.some((g) => g.isVisible)
  );
  const hasExperience = Boolean(
    visibility.experience && profile.experiences.some((e) => e.isVisible)
  );
  const hasEducation = Boolean(
    visibility.education && profile.educations.some((e) => e.isVisible)
  );
  const hasAchievements = Boolean(
    visibility.achievements && profile.achievements.some((a) => a.isVisible)
  );
  const hasSkills = Boolean(
    visibility.skills && profile.skills.some((s) => s.isVisible)
  );

  const hasLowerSections =
    hasBiography ||
    hasCustomLinks ||
    hasGallery ||
    hasExperience ||
    hasEducation ||
    hasAchievements ||
    hasSkills;

  return (
    <div
      className={`relative min-h-screen overflow-x-hidden ${
        isDark ? "text-zinc-100" : "text-slate-900"
      }`}
      style={{ backgroundColor }}
    >
      {/* iOS Ambient Background Depth Glows (Single Brand Color) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 overflow-hidden"
      >
        <div
          className="absolute -top-32 -left-32 h-[420px] w-[420px] rounded-full blur-3xl opacity-20"
          style={{ backgroundColor: accentColor }}
        />
        <div
          className="absolute top-1/3 -right-40 h-[460px] w-[460px] rounded-full blur-3xl opacity-15"
          style={{ backgroundColor: accentColor }}
        />
      </div>

      <ProfileTracker profileId={profile.id} />

      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
        className="relative z-10"
      >
        <ProfileHeader
          profile={profile}
          profileUrl={profileUrl}
          isDark={isDark}
          accentColor={accentColor}
          buttonRadiusClass={buttonRadiusClass}
          layoutVariant={layoutVariant}
          typography={typography}
          showSocial={visibility.social}
          showContacts={visibility.contacts}
        />

        {hasLowerSections && (
          <main className="mx-auto max-w-4xl px-4 sm:px-6 pb-12">
            <div
              className={`rounded-[2rem] border px-6 sm:px-10 divide-y backdrop-blur-2xl ${
                isDark
                  ? "border-white/15 bg-zinc-900/65 divide-white/10 ring-1 ring-inset ring-white/10"
                  : "border-white/80 bg-white/75 divide-slate-900/[0.07] shadow-[0_16px_48px_-15px_rgba(15,61,110,0.09)] ring-1 ring-inset ring-white/90"
              }`}
            >
              {hasBiography && (
                <BiographySection biography={profile.biography} isDark={isDark} />
              )}

              {hasCustomLinks && (
                <CustomLinksSection
                  profileId={profile.id}
                  customLinks={profile.customLinks}
                  isDark={isDark}
                  buttonRadiusClass={buttonRadiusClass}
                />
              )}

              {hasGallery && (
                <GallerySection images={profile.galleryImages} isDark={isDark} />
              )}

              <ProfessionalSection
                experiences={profile.experiences}
                educations={profile.educations}
                achievements={profile.achievements}
                skills={profile.skills}
                showExperience={hasExperience}
                showEducation={hasEducation}
                showAchievements={hasAchievements}
                showSkills={hasSkills}
                isDark={isDark}
              />
            </div>
          </main>
        )}
      </motion.div>
    </div>
  );
}
