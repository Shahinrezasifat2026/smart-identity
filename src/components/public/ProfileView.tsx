"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { DEFAULT_SECTION_VISIBILITY, type FullProfile, type SectionVisibilityMap } from "@/types";
import { parseJsonObject } from "@/lib/utils";
import { buildContactHref, isExternalContactType } from "@/lib/contact-schemes";
import { IconRenderer } from "@/components/ui/IconRenderer";
import { ProfileHeader } from "./ProfileHeader";
import { BiographySection } from "./BiographySection";
import { CustomLinksSection } from "./CustomLinksSection";
import { GallerySection } from "./GallerySection";
import { ProfessionalSection } from "./ProfessionalSection";
import { ProfileTracker, trackLinkClick } from "./ProfileTracker";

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
      : "#EBF1F8";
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

  const visibleContacts = visibility.contacts
    ? profile.contactMethods.filter((c) => c.isVisible)
    : [];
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

  const glassCardClass = `rounded-[2rem] border p-6 sm:p-8 backdrop-blur-2xl ${
    isDark
      ? "border-white/15 bg-zinc-900/65 text-zinc-100 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.6)] ring-1 ring-inset ring-white/10"
      : "border-white/85 bg-white/75 text-slate-900 shadow-[0_16px_44px_-15px_rgba(15,61,110,0.09)] ring-1 ring-inset ring-white"
  }`;

  return (
    <div
      className={`relative min-h-screen overflow-x-hidden ${
        isDark ? "text-zinc-100" : "text-slate-900"
      }`}
      style={{ backgroundColor }}
    >
      {/* Subtle Single-Color Ambient Depth Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 overflow-hidden"
      >
        <div
          className="absolute -top-40 -left-32 h-[480px] w-[480px] rounded-full blur-3xl opacity-[0.16]"
          style={{ backgroundColor: accentColor }}
        />
        <div
          className="absolute bottom-0 -right-40 h-[520px] w-[520px] rounded-full blur-3xl opacity-[0.12]"
          style={{ backgroundColor: accentColor }}
        />
      </div>

      <ProfileTracker profileId={profile.id} />

      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
        className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-6 sm:py-10 lg:py-12"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left Sticky Identity Card (PC) / Top Card (Mobile) */}
          <div className="lg:col-span-5 lg:sticky lg:top-8">
            <ProfileHeader
              profile={profile}
              profileUrl={profileUrl}
              isDark={isDark}
              accentColor={accentColor}
              buttonRadiusClass={buttonRadiusClass}
              layoutVariant={layoutVariant}
              typography={typography}
              showSocial={visibility.social}
            />
          </div>

          {/* Right Content Stack */}
          <main className="lg:col-span-7 space-y-6">
            {/* Direct Contact Glass Card */}
            {visibleContacts.length > 0 && (
              <section id="contact-info" className={glassCardClass}>
                <div className="flex items-center gap-3 mb-5">
                  <span
                    className="h-[2px] w-5 inline-block rounded-full"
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
                            : "border-slate-200/70 bg-white/75 hover:bg-white hover:shadow-sm"
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div
                            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full"
                            style={{
                              backgroundColor: isDark
                                ? "rgba(255,255,255,0.08)"
                                : `${accentColor}12`,
                              color: isDark ? "#E4E4E7" : accentColor,
                            }}
                          >
                            <IconRenderer name={contact.icon} className="w-4 h-4" />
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
              </section>
            )}

            {/* Biography Glass Card */}
            {hasBiography && (
              <div className={glassCardClass}>
                <BiographySection
                  biography={profile.biography}
                  isDark={isDark}
                  accentColor={accentColor}
                />
              </div>
            )}

            {/* Featured Links Glass Card */}
            {hasCustomLinks && (
              <div className={glassCardClass}>
                <CustomLinksSection
                  profileId={profile.id}
                  customLinks={profile.customLinks}
                  isDark={isDark}
                  buttonRadiusClass={buttonRadiusClass}
                  accentColor={accentColor}
                />
              </div>
            )}

            {/* Career & Credentials Glass Card */}
            {(hasExperience || hasEducation || hasAchievements || hasSkills) && (
              <div className={glassCardClass}>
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
                  accentColor={accentColor}
                />
              </div>
            )}

            {/* Gallery Glass Card */}
            {hasGallery && (
              <div className={glassCardClass}>
                <GallerySection
                  images={profile.galleryImages}
                  isDark={isDark}
                  accentColor={accentColor}
                />
              </div>
            )}
          </main>
        </div>
      </motion.div>
    </div>
  );
}
