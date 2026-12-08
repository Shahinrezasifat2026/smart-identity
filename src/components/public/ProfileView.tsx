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
  // Single commercial Deep Navy accent (#0F3D6E)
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
      ? "#09090B"
      : "#EDF2F8";
  const typography = theme?.typography || "editorial";
  const layoutVariant = theme?.layoutVariant || "asymmetric";
  const buttonStyle = theme?.buttonStyle || "soft";

  const buttonRadiusClass =
    buttonStyle === "pill"
      ? "rounded-full"
      : buttonStyle === "sharp"
      ? "rounded-none"
      : "rounded-xl";

  const visibility: SectionVisibilityMap = parseJsonObject<SectionVisibilityMap>(
    theme?.sectionVisibility as string | SectionVisibilityMap | null | undefined,
    DEFAULT_SECTION_VISIBILITY
  );

  return (
    <div
      className={`min-h-screen ${isDark ? "text-zinc-100" : "text-slate-900"}`}
      style={{ backgroundColor }}
    >
      <ProfileTracker profileId={profile.id} />

      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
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

        <main className="mx-auto max-w-4xl px-4 sm:px-6 pb-12 space-y-6">
          {(visibility.biography ||
            visibility.customLinks ||
            visibility.gallery ||
            visibility.experience ||
            visibility.education ||
            visibility.achievements ||
            visibility.skills) && (
            <div
              className={`rounded-3xl border px-6 sm:px-10 divide-y ${
                isDark
                  ? "border-zinc-800 bg-zinc-900/70 divide-zinc-800"
                  : "border-slate-200/90 bg-white divide-slate-200/80 shadow-[0_12px_40px_-15px_rgba(15,61,110,0.07)]"
              }`}
            >
              {visibility.biography && (
                <BiographySection biography={profile.biography} isDark={isDark} />
              )}

              {visibility.customLinks && (
                <CustomLinksSection
                  profileId={profile.id}
                  customLinks={profile.customLinks}
                  isDark={isDark}
                  buttonRadiusClass={buttonRadiusClass}
                />
              )}

              {visibility.gallery && (
                <GallerySection images={profile.galleryImages} isDark={isDark} />
              )}

              <ProfessionalSection
                experiences={profile.experiences}
                educations={profile.educations}
                achievements={profile.achievements}
                skills={profile.skills}
                showExperience={visibility.experience}
                showEducation={visibility.education}
                showAchievements={visibility.achievements}
                showSkills={visibility.skills}
                isDark={isDark}
              />
            </div>
          )}
        </main>
      </motion.div>
    </div>
  );
}
