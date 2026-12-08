"use server";

import { prisma } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { galleryImageSchema } from "@/lib/validations";
import { revalidateAllProfilePaths, type ActionResult } from "./profile";

export async function upsertGalleryImageAction(
  profileId: string,
  data: unknown
): Promise<ActionResult> {
  const admin = await requireAdmin();
  const profile = await prisma.profile.findFirst({
    where: { id: profileId, adminId: admin.id },
    select: { id: true, slug: true },
  });
  if (!profile) return { ok: false, message: "Profile not found" };

  const parsed = galleryImageSchema.safeParse(data);
  if (!parsed.success) {
    return { ok: false, message: parsed.error.issues[0]?.message || "Invalid image data" };
  }

  if (parsed.data.id) {
    await prisma.galleryImage.updateMany({
      where: { id: parsed.data.id, profileId },
      data: {
        title: parsed.data.title,
        caption: parsed.data.caption || null,
        url: parsed.data.url,
        isVisible: parsed.data.isVisible,
        sortOrder: parsed.data.sortOrder,
      },
    });
  } else {
    const count = await prisma.galleryImage.count({ where: { profileId } });
    await prisma.galleryImage.create({
      data: {
        profileId,
        title: parsed.data.title,
        caption: parsed.data.caption || null,
        url: parsed.data.url,
        publicId: parsed.data.publicId || null,
        width: parsed.data.width || null,
        height: parsed.data.height || null,
        isVisible: parsed.data.isVisible,
        sortOrder: count,
      },
    });
  }

  await revalidateAllProfilePaths(profile.slug);
  return { ok: true, message: "Gallery image saved." };
}

export async function deleteGalleryImageAction(
  profileId: string,
  imageId: string
): Promise<ActionResult> {
  const admin = await requireAdmin();
  const profile = await prisma.profile.findFirst({
    where: { id: profileId, adminId: admin.id },
    select: { id: true, slug: true },
  });
  if (!profile) return { ok: false, message: "Profile not found" };

  await prisma.galleryImage.deleteMany({ where: { id: imageId, profileId } });
  await revalidateAllProfilePaths(profile.slug);
  return { ok: true, message: "Image removed from gallery." };
}

export async function reorderGalleryAction(
  profileId: string,
  orderedIds: string[]
): Promise<ActionResult> {
  const admin = await requireAdmin();
  const profile = await prisma.profile.findFirst({
    where: { id: profileId, adminId: admin.id },
    select: { id: true, slug: true },
  });
  if (!profile) return { ok: false, message: "Profile not found" };

  await prisma.$transaction(
    orderedIds.map((id, index) =>
      prisma.galleryImage.updateMany({
        where: { id, profileId },
        data: { sortOrder: index },
      })
    )
  );

  await revalidateAllProfilePaths(profile.slug);
  return { ok: true, message: "Gallery order updated." };
}
