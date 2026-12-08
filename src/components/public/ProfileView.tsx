"use client";

import { motion, useReducedMotion } from "framer-motion";
import { DEFAULT_SECTION_VISIBILITY, type FullProfile, type SectionVisibilityMap } from "@/types";
import { parseJsonObject } from "@/lib/utils";
import { ProfileHeader } from "./ProfileHeader";
import { BiographySection } from "./BiographySection";
import { ContactSection } from "./ContactSection";
import { SocialLinksSection } from "./SocialLinksSection";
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
  const accentColor = theme?.accentColor || "#18181B";
  const backgroundColor =
    theme?.backgroundColor || (isDark ? "#09090B" : "#FAFAFA");
  const typography = theme?.typography || "editorial";
  const layoutVariant = theme?.layoutVariant || "asymmetric";
  const buttonStyle = theme?.buttonStyle || "sharp";

  const buttonRadiusClass =
    buttonStyle === "pill"
      ? "rounded-full"
      : buttonStyle === "soft"
      ? "rounded-lg"
      : "rounded-none";

  const visibility: SectionVisibilityMap = parseJsonObject<SectionVisibilityMap>(
    theme?.sectionVisibility as string | SectionVisibilityMap | null | undefined,
    DEFAULT_SECTION_VISIBILITY
  );

  return (
    <div
      className={`min-h-screen ${isDark ? "text-zinc-100" : "text-zinc-950"}`}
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
        />

        <main className="mx-auto max-w-4xl px-5 sm:px-8">
          {visibility.contacts && (
            <ContactSection
              profileId={profile.id}
              contacts={profile.contactMethods}
              isDark={isDark}
              buttonRadiusClass={buttonRadiusClass}
            />
          )}

          {visibility.biography && (
            <BiographySection biography={profile.biography} isDark={isDark} />
          )}

          {visibility.social && (
            <SocialLinksSection
              profileId={profile.id}
              socialLinks={profile.socialLinks}
              isDark={isDark}
              buttonRadiusClass={buttonRadiusClass}
            />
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
        </main>

        <footer className="mx-auto max-w-4xl px-5 sm:px-8 py-10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs opacity-50">
          <p>© {new Date().getFullYear()} {profile.fullName}</p>
          <p className="font-mono tracking-wider uppercase">SMART IDENTITY</p>
        </footer>
      </motion.div>
    </div>
  );
}
