"use server";

import { prisma } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import {
  contactMethodSchema,
  customLinkSchema,
  socialLinkSchema,
} from "@/lib/validations";
import { revalidateAllProfilePaths, type ActionResult } from "./profile";

async function verifyProfileOwnership(profileId: string, adminId: string) {
  return prisma.profile.findFirst({
    where: { id: profileId, adminId },
    select: { id: true, slug: true },
  });
}

// --- CONTACT METHODS ---

export async function upsertContactAction(
  profileId: string,
  data: unknown
): Promise<ActionResult> {
  const admin = await requireAdmin();
  const profile = await verifyProfileOwnership(profileId, admin.id);
  if (!profile) return { ok: false, message: "Profile not found" };

  const parsed = contactMethodSchema.safeParse(data);
  if (!parsed.success) {
    return { ok: false, message: parsed.error.issues[0]?.message || "Invalid contact" };
  }

  if (parsed.data.id) {
    await prisma.contactMethod.updateMany({
      where: { id: parsed.data.id, profileId },
      data: {
        type: parsed.data.type,
        title: parsed.data.title,
        value: parsed.data.value,
        customUrl: parsed.data.customUrl || null,
        icon: parsed.data.icon,
        isVisible: parsed.data.isVisible,
        sortOrder: parsed.data.sortOrder,
      },
    });
  } else {
    const count = await prisma.contactMethod.count({ where: { profileId } });
    await prisma.contactMethod.create({
      data: {
        profileId,
        type: parsed.data.type,
        title: parsed.data.title,
        value: parsed.data.value,
        customUrl: parsed.data.customUrl || null,
        icon: parsed.data.icon,
        isVisible: parsed.data.isVisible,
        sortOrder: count,
      },
    });
  }

  await revalidateAllProfilePaths(profile.slug);
  return { ok: true, message: "Contact method saved." };
}

export async function deleteContactAction(
  profileId: string,
  contactId: string
): Promise<ActionResult> {
  const admin = await requireAdmin();
  const profile = await verifyProfileOwnership(profileId, admin.id);
  if (!profile) return { ok: false, message: "Profile not found" };

  await prisma.contactMethod.deleteMany({ where: { id: contactId, profileId } });
  await revalidateAllProfilePaths(profile.slug);
  return { ok: true, message: "Contact method deleted." };
}

export async function reorderContactsAction(
  profileId: string,
  orderedIds: string[]
): Promise<ActionResult> {
  const admin = await requireAdmin();
  const profile = await verifyProfileOwnership(profileId, admin.id);
  if (!profile) return { ok: false, message: "Profile not found" };

  await prisma.$transaction(
    orderedIds.map((id, index) =>
      prisma.contactMethod.updateMany({
        where: { id, profileId },
        data: { sortOrder: index },
      })
    )
  );

  await revalidateAllProfilePaths(profile.slug);
  return { ok: true, message: "Order updated." };
}

// --- SOCIAL LINKS ---

export async function upsertSocialAction(
  profileId: string,
  data: unknown
): Promise<ActionResult> {
  const admin = await requireAdmin();
  const profile = await verifyProfileOwnership(profileId, admin.id);
  if (!profile) return { ok: false, message: "Profile not found" };

  const parsed = socialLinkSchema.safeParse(data);
  if (!parsed.success) {
    return { ok: false, message: parsed.error.issues[0]?.message || "Invalid social link" };
  }

  if (parsed.data.id) {
    await prisma.socialLink.updateMany({
      where: { id: parsed.data.id, profileId },
      data: {
        platform: parsed.data.platform,
        url: parsed.data.url,
        icon: parsed.data.icon,
        isVisible: parsed.data.isVisible,
        sortOrder: parsed.data.sortOrder,
      },
    });
  } else {
    const count = await prisma.socialLink.count({ where: { profileId } });
    await prisma.socialLink.create({
      data: {
        profileId,
        platform: parsed.data.platform,
        url: parsed.data.url,
        icon: parsed.data.icon,
        isVisible: parsed.data.isVisible,
        sortOrder: count,
      },
    });
  }

  await revalidateAllProfilePaths(profile.slug);
  return { ok: true, message: "Social link saved." };
}

export async function deleteSocialAction(
  profileId: string,
  socialId: string
): Promise<ActionResult> {
  const admin = await requireAdmin();
  const profile = await verifyProfileOwnership(profileId, admin.id);
  if (!profile) return { ok: false, message: "Profile not found" };

  await prisma.socialLink.deleteMany({ where: { id: socialId, profileId } });
  await revalidateAllProfilePaths(profile.slug);
  return { ok: true, message: "Social link deleted." };
}

export async function reorderSocialsAction(
  profileId: string,
  orderedIds: string[]
): Promise<ActionResult> {
  const admin = await requireAdmin();
  const profile = await verifyProfileOwnership(profileId, admin.id);
  if (!profile) return { ok: false, message: "Profile not found" };

  await prisma.$transaction(
    orderedIds.map((id, index) =>
      prisma.socialLink.updateMany({
        where: { id, profileId },
        data: { sortOrder: index },
      })
    )
  );

  await revalidateAllProfilePaths(profile.slug);
  return { ok: true, message: "Order updated." };
}

// --- CUSTOM LINKS ---

export async function upsertCustomLinkAction(
  profileId: string,
  data: unknown
): Promise<ActionResult> {
  const admin = await requireAdmin();
  const profile = await verifyProfileOwnership(profileId, admin.id);
  if (!profile) return { ok: false, message: "Profile not found" };

  const parsed = customLinkSchema.safeParse(data);
  if (!parsed.success) {
    return { ok: false, message: parsed.error.issues[0]?.message || "Invalid custom link" };
  }

  if (parsed.data.id) {
    await prisma.customLink.updateMany({
      where: { id: parsed.data.id, profileId },
      data: {
        title: parsed.data.title,
        subtitle: parsed.data.subtitle || null,
        url: parsed.data.url,
        icon: parsed.data.icon || "external-link",
        isVisible: parsed.data.isVisible,
        sortOrder: parsed.data.sortOrder,
      },
    });
  } else {
    const count = await prisma.customLink.count({ where: { profileId } });
    await prisma.customLink.create({
      data: {
        profileId,
        title: parsed.data.title,
        subtitle: parsed.data.subtitle || null,
        url: parsed.data.url,
        icon: parsed.data.icon || "external-link",
        isVisible: parsed.data.isVisible,
        sortOrder: count,
      },
    });
  }

  await revalidateAllProfilePaths(profile.slug);
  return { ok: true, message: "Custom link saved." };
}

export async function deleteCustomLinkAction(
  profileId: string,
  linkId: string
): Promise<ActionResult> {
  const admin = await requireAdmin();
  const profile = await verifyProfileOwnership(profileId, admin.id);
  if (!profile) return { ok: false, message: "Profile not found" };

  await prisma.customLink.deleteMany({ where: { id: linkId, profileId } });
  await revalidateAllProfilePaths(profile.slug);
  return { ok: true, message: "Custom link deleted." };
}

export async function reorderCustomLinksAction(
  profileId: string,
  orderedIds: string[]
): Promise<ActionResult> {
  const admin = await requireAdmin();
  const profile = await verifyProfileOwnership(profileId, admin.id);
  if (!profile) return { ok: false, message: "Profile not found" };

  await prisma.$transaction(
    orderedIds.map((id, index) =>
      prisma.customLink.updateMany({
        where: { id, profileId },
        data: { sortOrder: index },
      })
    )
  );

  await revalidateAllProfilePaths(profile.slug);
  return { ok: true, message: "Order updated." };
}
