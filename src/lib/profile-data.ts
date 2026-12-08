import { prisma } from "./db";
import type { FullProfile } from "@/types";

const profileInclude = {
  biography: true,
  contactMethods: { orderBy: { sortOrder: "asc" as const } },
  socialLinks: { orderBy: { sortOrder: "asc" as const } },
  customLinks: { orderBy: { sortOrder: "asc" as const } },
  galleryImages: { orderBy: { sortOrder: "asc" as const } },
  experiences: { orderBy: { sortOrder: "asc" as const } },
  educations: { orderBy: { sortOrder: "asc" as const } },
  achievements: { orderBy: { sortOrder: "asc" as const } },
  skills: { orderBy: { sortOrder: "asc" as const } },
  qrConfiguration: true,
  themeSetting: true,
  seoSetting: true,
};

export async function getPublicProfileBySlug(slug: string): Promise<FullProfile | null> {
  return prisma.profile.findFirst({
    where: { slug, isPublished: true },
    include: profileInclude,
  });
}

export async function getDefaultPublicProfile(): Promise<FullProfile | null> {
  const siteSetting = await prisma.siteSetting.findUnique({
    where: { id: "default" },
  });

  if (siteSetting?.defaultProfileSlug) {
    const bySetting = await prisma.profile.findFirst({
      where: { slug: siteSetting.defaultProfileSlug, isPublished: true },
      include: profileInclude,
    });
    if (bySetting) return bySetting;
  }

  const byDefaultFlag = await prisma.profile.findFirst({
    where: { isDefault: true, isPublished: true },
    include: profileInclude,
  });
  if (byDefaultFlag) return byDefaultFlag;

  return prisma.profile.findFirst({
    where: { isPublished: true },
    orderBy: { createdAt: "asc" },
    include: profileInclude,
  });
}

export async function getAdminPrimaryProfile(adminId: string): Promise<FullProfile | null> {
  const profile = await prisma.profile.findFirst({
    where: { adminId },
    orderBy: [{ isDefault: "desc" }, { createdAt: "asc" }],
    include: profileInclude,
  });
  return profile;
}

export async function getAllPublishedSlugs(): Promise<
  Array<{ slug: string; updatedAt: Date; allowIndexing: boolean }>
> {
  const profiles = await prisma.profile.findMany({
    where: { isPublished: true },
    select: {
      slug: true,
      updatedAt: true,
      seoSetting: { select: { allowIndexing: true } },
    },
  });

  return profiles.map((p) => ({
    slug: p.slug,
    updatedAt: p.updatedAt,
    allowIndexing: p.seoSetting?.allowIndexing ?? true,
  }));
}
