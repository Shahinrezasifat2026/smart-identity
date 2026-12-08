import { z } from "zod";

export const loginSchema = z.object({
  username: z.string().trim().min(2, "Username is required").max(64),
  password: z.string().min(6, "Password must be at least 6 characters").max(128),
});

export const changePasswordSchema = z
  .object({
    currentPassword: z.string().min(1, "Current password is required"),
    newPassword: z
      .string()
      .min(8, "New password must be at least 8 characters")
      .max(128),
    confirmPassword: z.string().min(1, "Please confirm your new password"),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export const profileUpdateSchema = z.object({
  slug: z
    .string()
    .trim()
    .min(2, "Slug must be at least 2 characters")
    .max(80)
    .regex(/^[a-z0-9-]+$/, "Slug can only contain lowercase letters, numbers, and hyphens"),
  fullName: z.string().trim().min(2, "Full name is required").max(120),
  professionalTitle: z.string().trim().min(2, "Professional title is required").max(150),
  designation: z.string().trim().max(150).optional().nullable(),
  organization: z.string().trim().max(150).optional().nullable(),
  shortIntro: z.string().trim().max(500).optional().nullable(),
  profilePhotoUrl: z.string().trim().max(500).optional().nullable(),
  coverPhotoUrl: z.string().trim().max(500).optional().nullable(),
  isVerified: z.boolean().default(false),
  isPublished: z.boolean().default(true),
  primaryPhone: z.string().trim().max(40).optional().nullable(),
  primaryEmail: z
    .string()
    .trim()
    .email("Invalid email address")
    .or(z.literal(""))
    .optional()
    .nullable(),
  websiteUrl: z.string().trim().max(300).optional().nullable(),
  location: z.string().trim().max(150).optional().nullable(),
});

export const biographyUpdateSchema = z.object({
  fullName: z.string().trim().max(120).optional().nullable(),
  nickname: z.string().trim().max(80).optional().nullable(),
  professionalTitle: z.string().trim().max(150).optional().nullable(),
  shortBio: z.string().trim().max(600).optional().nullable(),
  detailedBio: z.string().trim().max(5000).optional().nullable(),
  dateOfBirth: z.string().trim().max(40).optional().nullable(),
  currentAddress: z.string().trim().max(250).optional().nullable(),
  permanentAddress: z.string().trim().max(250).optional().nullable(),
  nationality: z.string().trim().max(80).optional().nullable(),
  languages: z.array(z.string().trim().min(1).max(60)).default([]),
  educationSummary: z.string().trim().max(250).optional().nullable(),
  profession: z.string().trim().max(150).optional().nullable(),
  organization: z.string().trim().max(150).optional().nullable(),
  designation: z.string().trim().max(150).optional().nullable(),
  interests: z.array(z.string().trim().min(1).max(60)).default([]),
});

export const contactMethodSchema = z.object({
  id: z.string().optional(),
  type: z.enum([
    "PHONE",
    "WHATSAPP",
    "SMS",
    "EMAIL",
    "TELEGRAM",
    "MESSENGER",
    "WEBSITE",
    "MAPS",
    "CUSTOM_URL",
    "OTHER",
  ]),
  title: z.string().trim().min(1, "Label is required").max(80),
  value: z.string().trim().min(1, "Contact value is required").max(300),
  customUrl: z.string().trim().max(400).optional().nullable(),
  icon: z.string().trim().min(1).max(40).default("phone"),
  isVisible: z.boolean().default(true),
  sortOrder: z.number().int().min(0).default(0),
});

export const socialLinkSchema = z.object({
  id: z.string().optional(),
  platform: z.string().trim().min(1, "Platform is required").max(60),
  url: z.string().trim().url("Please enter a valid URL").max(400),
  icon: z.string().trim().min(1).max(40).default("globe"),
  isVisible: z.boolean().default(true),
  sortOrder: z.number().int().min(0).default(0),
});

export const customLinkSchema = z.object({
  id: z.string().optional(),
  title: z.string().trim().min(1, "Title is required").max(100),
  subtitle: z.string().trim().max(160).optional().nullable(),
  url: z.string().trim().url("Please enter a valid URL").max(400),
  icon: z.string().trim().max(40).optional().nullable(),
  isVisible: z.boolean().default(true),
  sortOrder: z.number().int().min(0).default(0),
});

export const galleryImageSchema = z.object({
  id: z.string().optional(),
  title: z.string().trim().min(1, "Title is required").max(120),
  caption: z.string().trim().max(300).optional().nullable(),
  url: z.string().trim().min(1, "Image URL is required").max(500),
  publicId: z.string().trim().max(250).optional().nullable(),
  width: z.number().int().positive().optional().nullable(),
  height: z.number().int().positive().optional().nullable(),
  isVisible: z.boolean().default(true),
  sortOrder: z.number().int().min(0).default(0),
});

export const experienceSchema = z.object({
  id: z.string().optional(),
  company: z.string().trim().min(1, "Company/Organization is required").max(150),
  role: z.string().trim().min(1, "Role is required").max(150),
  location: z.string().trim().max(120).optional().nullable(),
  startDate: z.string().trim().min(1, "Start date is required").max(40),
  endDate: z.string().trim().max(40).optional().nullable(),
  isCurrent: z.boolean().default(false),
  description: z.string().trim().max(2000).optional().nullable(),
  isVisible: z.boolean().default(true),
  sortOrder: z.number().int().min(0).default(0),
});

export const educationSchema = z.object({
  id: z.string().optional(),
  institution: z.string().trim().min(1, "Institution is required").max(150),
  degree: z.string().trim().min(1, "Degree is required").max(150),
  fieldOfStudy: z.string().trim().max(150).optional().nullable(),
  startYear: z.string().trim().max(20).optional().nullable(),
  endYear: z.string().trim().max(20).optional().nullable(),
  description: z.string().trim().max(1500).optional().nullable(),
  isVisible: z.boolean().default(true),
  sortOrder: z.number().int().min(0).default(0),
});

export const achievementSchema = z.object({
  id: z.string().optional(),
  category: z.enum([
    "ACHIEVEMENT",
    "AWARD",
    "CERTIFICATION",
    "ORGANIZATION",
    "PROJECT",
  ]),
  title: z.string().trim().min(1, "Title is required").max(150),
  issuer: z.string().trim().max(150).optional().nullable(),
  year: z.string().trim().max(20).optional().nullable(),
  url: z
    .string()
    .trim()
    .url("Invalid URL")
    .or(z.literal(""))
    .optional()
    .nullable(),
  description: z.string().trim().max(1500).optional().nullable(),
  isVisible: z.boolean().default(true),
  sortOrder: z.number().int().min(0).default(0),
});

export const skillSchema = z.object({
  id: z.string().optional(),
  name: z.string().trim().min(1, "Skill name is required").max(80),
  category: z.string().trim().max(80).optional().nullable(),
  proficiency: z.number().int().min(1).max(100).optional().nullable(),
  isVisible: z.boolean().default(true),
  sortOrder: z.number().int().min(0).default(0),
});

export const qrConfigSchema = z.object({
  foregroundColor: z.string().regex(/^#[0-9A-Fa-f]{6}$/, "Invalid hex color"),
  backgroundColor: z.string().regex(/^#[0-9A-Fa-f]{6}$/, "Invalid hex color"),
  errorCorrection: z.enum(["L", "M", "Q", "H"]).default("H"),
  margin: z.number().int().min(0).max(8).default(2),
  includeLogo: z.boolean().default(false),
  logoUrl: z.string().trim().max(500).optional().nullable(),
});

export const themeSettingSchema = z.object({
  mode: z.enum(["LIGHT", "DARK", "SYSTEM"]).default("LIGHT"),
  accentColor: z.string().regex(/^#[0-9A-Fa-f]{6}$/, "Invalid hex color"),
  backgroundColor: z.string().regex(/^#[0-9A-Fa-f]{6}$/, "Invalid hex color"),
  typography: z.enum(["editorial", "modern", "classic"]).default("editorial"),
  layoutVariant: z.enum(["asymmetric", "centered", "compact"]).default("asymmetric"),
  buttonStyle: z.enum(["sharp", "soft", "pill"]).default("sharp"),
  sectionVisibility: z.object({
    biography: z.boolean(),
    contacts: z.boolean(),
    social: z.boolean(),
    customLinks: z.boolean(),
    gallery: z.boolean(),
    experience: z.boolean(),
    education: z.boolean(),
    achievements: z.boolean(),
    skills: z.boolean(),
  }),
});

export const seoSettingSchema = z.object({
  metaTitle: z.string().trim().max(120).optional().nullable(),
  metaDescription: z.string().trim().max(320).optional().nullable(),
  ogImageUrl: z.string().trim().max(500).optional().nullable(),
  canonicalUrl: z
    .string()
    .trim()
    .url("Invalid canonical URL")
    .or(z.literal(""))
    .optional()
    .nullable(),
  allowIndexing: z.boolean().default(true),
});

export const siteSettingSchema = z.object({
  siteName: z.string().trim().min(1).max(80),
  defaultProfileSlug: z.string().trim().max(80).optional().nullable(),
  analyticsEnabled: z.boolean().default(true),
});
