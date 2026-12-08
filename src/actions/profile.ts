"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { biographyUpdateSchema, profileUpdateSchema } from "@/lib/validations";

export interface ActionResult {
  ok: boolean;
  message: string;
}

export async function revalidateAllProfilePaths(slug?: string) {
  revalidatePath("/");
  if (slug) {
    revalidatePath(`/profile/${slug}`);
  }
  revalidatePath("/admin", "layout");
}

export async function updateProfileAction(
  profileId: string,
  data: unknown
): Promise<ActionResult> {
  const admin = await requireAdmin();
  const parsed = profileUpdateSchema.safeParse(data);
  if (!parsed.success) {
    return { ok: false, message: parsed.error.issues[0]?.message || "Validation failed" };
  }

  const existing = await prisma.profile.findFirst({
    where: { id: profileId, adminId: admin.id },
  });
  if (!existing) {
    return { ok: false, message: "Profile not found" };
  }

  if (parsed.data.slug !== existing.slug) {
    const slugTaken = await prisma.profile.findUnique({
      where: { slug: parsed.data.slug },
    });
    if (slugTaken) {
      return { ok: false, message: "This profile slug is already in use." };
    }
  }

  await prisma.profile.update({
    where: { id: profileId },
    data: {
      slug: parsed.data.slug,
      fullName: parsed.data.fullName,
      professionalTitle: parsed.data.professionalTitle,
      designation: parsed.data.designation || null,
      organization: parsed.data.organization || null,
      shortIntro: parsed.data.shortIntro || null,
      profilePhotoUrl: parsed.data.profilePhotoUrl || null,
      coverPhotoUrl: parsed.data.coverPhotoUrl || null,
      isVerified: parsed.data.isVerified,
      isPublished: parsed.data.isPublished,
      primaryPhone: parsed.data.primaryPhone || null,
      primaryEmail: parsed.data.primaryEmail || null,
      websiteUrl: parsed.data.websiteUrl || null,
      location: parsed.data.location || null,
    },
  });

  if (existing.isDefault) {
    await prisma.siteSetting.upsert({
      where: { id: "default" },
      update: { defaultProfileSlug: parsed.data.slug },
      create: {
        id: "default",
        siteName: "SMART IDENTITY",
        defaultProfileSlug: parsed.data.slug,
      },
    });
  }

  await revalidateAllProfilePaths(parsed.data.slug);
  return { ok: true, message: "Profile updated successfully." };
}

export async function updateBiographyAction(
  profileId: string,
  data: unknown
): Promise<ActionResult> {
  const admin = await requireAdmin();
  const parsed = biographyUpdateSchema.safeParse(data);
  if (!parsed.success) {
    return { ok: false, message: parsed.error.issues[0]?.message || "Validation failed" };
  }

  const profile = await prisma.profile.findFirst({
    where: { id: profileId, adminId: admin.id },
    select: { id: true, slug: true },
  });
  if (!profile) {
    return { ok: false, message: "Profile not found" };
  }

  await prisma.biography.upsert({
    where: { profileId: profile.id },
    update: {
      fullName: parsed.data.fullName || null,
      nickname: parsed.data.nickname || null,
      professionalTitle: parsed.data.professionalTitle || null,
      shortBio: parsed.data.shortBio || null,
      detailedBio: parsed.data.detailedBio || null,
      dateOfBirth: parsed.data.dateOfBirth || null,
      currentAddress: parsed.data.currentAddress || null,
      permanentAddress: parsed.data.permanentAddress || null,
      nationality: parsed.data.nationality || null,
      languages: JSON.stringify(parsed.data.languages),
      educationSummary: parsed.data.educationSummary || null,
      profession: parsed.data.profession || null,
      organization: parsed.data.organization || null,
      designation: parsed.data.designation || null,
      interests: JSON.stringify(parsed.data.interests),
    },
    create: {
      profileId: profile.id,
      fullName: parsed.data.fullName || null,
      nickname: parsed.data.nickname || null,
      professionalTitle: parsed.data.professionalTitle || null,
      shortBio: parsed.data.shortBio || null,
      detailedBio: parsed.data.detailedBio || null,
      dateOfBirth: parsed.data.dateOfBirth || null,
      currentAddress: parsed.data.currentAddress || null,
      permanentAddress: parsed.data.permanentAddress || null,
      nationality: parsed.data.nationality || null,
      languages: JSON.stringify(parsed.data.languages),
      educationSummary: parsed.data.educationSummary || null,
      profession: parsed.data.profession || null,
      organization: parsed.data.organization || null,
      designation: parsed.data.designation || null,
      interests: JSON.stringify(parsed.data.interests),
    },
  });

  await revalidateAllProfilePaths(profile.slug);
  return { ok: true, message: "Biography saved." };
}
