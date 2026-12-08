import type {
  Profile,
  Biography,
  ContactMethod,
  SocialLink,
  CustomLink,
  GalleryImage,
  Experience,
  Education,
  Achievement,
  Skill,
  QRConfiguration,
  ThemeSetting,
  SeoSetting,
} from "@prisma/client";

export type SectionVisibilityMap = {
  biography: boolean;
  contacts: boolean;
  social: boolean;
  customLinks: boolean;
  gallery: boolean;
  experience: boolean;
  education: boolean;
  achievements: boolean;
  skills: boolean;
};

export const DEFAULT_SECTION_VISIBILITY: SectionVisibilityMap = {
  biography: true,
  contacts: true,
  social: true,
  customLinks: true,
  gallery: true,
  experience: true,
  education: true,
  achievements: true,
  skills: true,
};

export type FullProfile = Profile & {
  biography: Biography | null;
  contactMethods: ContactMethod[];
  socialLinks: SocialLink[];
  customLinks: CustomLink[];
  galleryImages: GalleryImage[];
  experiences: Experience[];
  educations: Education[];
  achievements: Achievement[];
  skills: Skill[];
  qrConfiguration: QRConfiguration | null;
  themeSetting: ThemeSetting | null;
  seoSetting: SeoSetting | null;
};

export interface AnalyticsSummary {
  totalViews: number;
  qrScans: number;
  totalContactClicks: number;
  whatsappClicks: number;
  phoneClicks: number;
  emailClicks: number;
  socialClicks: number;
  customLinkClicks: number;
  vcardDownloads: number;
  recentEvents: Array<{
    id: string;
    kind: "profile" | "link";
    eventType: string;
    label: string;
    deviceCategory: string;
    createdAt: string;
  }>;
}
