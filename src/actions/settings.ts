"use server";

import { prisma } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import {
  qrConfigSchema,
  seoSettingSchema,
  siteSettingSchema,
  themeSettingSchema,
} from "@/lib/validations";
import { revalidateAllProfilePaths, type ActionResult } from "./profile";

async function verifyOwnership(profileId: string, adminId: string) {
  return prisma.profile.findFirst({
    where: { id: profileId, adminId },
    select: { id: true, slug: true },
  });
}

export async function updateQRConfigAction(
  profileId: string,
  data: unknown
): Promise<ActionResult> {
  const admin = await requireAdmin();
  const profile = await verifyOwnership(profileId, admin.id);
  if (!profile) return { ok: false, message: "Profile not found" };

  const parsed = qrConfigSchema.safeParse(data);
  if (!parsed.success) {
    return { ok: false, message: parsed.error.issues[0]?.message || "Invalid QR config" };
  }

  await prisma.qRConfiguration.upsert({
    where: { profileId },
    update: {
      foregroundColor: parsed.data.foregroundColor,
      backgroundColor: parsed.data.backgroundColor,
      errorCorrection: parsed.data.errorCorrection,
      margin: parsed.data.margin,
      includeLogo: parsed.data.includeLogo,
      logoUrl: parsed.data.logoUrl || null,
    },
    create: {
      profileId,
      foregroundColor: parsed.data.foregroundColor,
      backgroundColor: parsed.data.backgroundColor,
      errorCorrection: parsed.data.errorCorrection,
      margin: parsed.data.margin,
      includeLogo: parsed.data.includeLogo,
      logoUrl: parsed.data.logoUrl || null,
    },
  });

  await revalidateAllProfilePaths(profile.slug);
  return { ok: true, message: "QR configuration saved." };
}

export async function updateThemeSettingAction(
  profileId: string,
  data: unknown
): Promise<ActionResult> {
  const admin = await requireAdmin();
  const profile = await verifyOwnership(profileId, admin.id);
  if (!profile) return { ok: false, message: "Profile not found" };

  const parsed = themeSettingSchema.safeParse(data);
  if (!parsed.success) {
    return { ok: false, message: parsed.error.issues[0]?.message || "Invalid theme settings" };
  }

  await prisma.themeSetting.upsert({
    where: { profileId },
    update: {
      mode: parsed.data.mode,
      accentColor: parsed.data.accentColor,
      backgroundColor: parsed.data.backgroundColor,
      typography: parsed.data.typography,
      layoutVariant: parsed.data.layoutVariant,
      buttonStyle: parsed.data.buttonStyle,
      sectionVisibility: JSON.stringify(parsed.data.sectionVisibility),
    },
    create: {
      profileId,
      mode: parsed.data.mode,
      accentColor: parsed.data.accentColor,
      backgroundColor: parsed.data.backgroundColor,
      typography: parsed.data.typography,
      layoutVariant: parsed.data.layoutVariant,
      buttonStyle: parsed.data.buttonStyle,
      sectionVisibility: JSON.stringify(parsed.data.sectionVisibility),
    },
  });

  await revalidateAllProfilePaths(profile.slug);
  return { ok: true, message: "Appearance settings updated." };
}

export async function updateSeoSettingAction(
  profileId: string,
  data: unknown
): Promise<ActionResult> {
  const admin = await requireAdmin();
  const profile = await verifyOwnership(profileId, admin.id);
  if (!profile) return { ok: false, message: "Profile not found" };

  const parsed = seoSettingSchema.safeParse(data);
  if (!parsed.success) {
    return { ok: false, message: parsed.error.issues[0]?.message || "Invalid SEO settings" };
  }

  await prisma.seoSetting.upsert({
    where: { profileId },
    update: {
      metaTitle: parsed.data.metaTitle || null,
      metaDescription: parsed.data.metaDescription || null,
      ogImageUrl: parsed.data.ogImageUrl || null,
      canonicalUrl: parsed.data.canonicalUrl || null,
      allowIndexing: parsed.data.allowIndexing,
    },
    create: {
      profileId,
      metaTitle: parsed.data.metaTitle || null,
      metaDescription: parsed.data.metaDescription || null,
      ogImageUrl: parsed.data.ogImageUrl || null,
      canonicalUrl: parsed.data.canonicalUrl || null,
      allowIndexing: parsed.data.allowIndexing,
    },
  });

  await revalidateAllProfilePaths(profile.slug);
  return { ok: true, message: "SEO settings saved." };
}

export async function updateSiteSettingAction(
  data: unknown
): Promise<ActionResult> {
  await requireAdmin();
  const parsed = siteSettingSchema.safeParse(data);
  if (!parsed.success) {
    return { ok: false, message: parsed.error.issues[0]?.message || "Invalid site settings" };
  }

  await prisma.siteSetting.upsert({
    where: { id: "default" },
    update: {
      siteName: parsed.data.siteName,
      defaultProfileSlug: parsed.data.defaultProfileSlug || null,
      analyticsEnabled: parsed.data.analyticsEnabled,
    },
    create: {
      id: "default",
      siteName: parsed.data.siteName,
      defaultProfileSlug: parsed.data.defaultProfileSlug || null,
      analyticsEnabled: parsed.data.analyticsEnabled,
    },
  });

  await revalidateAllProfilePaths(parsed.data.defaultProfileSlug || undefined);
  return { ok: true, message: "General settings updated." };
}
