"use server";

import { prisma } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import {
  achievementSchema,
  educationSchema,
  experienceSchema,
  skillSchema,
} from "@/lib/validations";
import { revalidateAllProfilePaths, type ActionResult } from "./profile";

async function verifyOwnership(profileId: string, adminId: string) {
  return prisma.profile.findFirst({
    where: { id: profileId, adminId },
    select: { id: true, slug: true },
  });
}

// --- EXPERIENCE ---

export async function upsertExperienceAction(
  profileId: string,
  data: unknown
): Promise<ActionResult> {
  const admin = await requireAdmin();
  const profile = await verifyOwnership(profileId, admin.id);
  if (!profile) return { ok: false, message: "Profile not found" };

  const parsed = experienceSchema.safeParse(data);
  if (!parsed.success) {
    return { ok: false, message: parsed.error.issues[0]?.message || "Invalid input" };
  }

  if (parsed.data.id) {
    await prisma.experience.updateMany({
      where: { id: parsed.data.id, profileId },
      data: {
        company: parsed.data.company,
        role: parsed.data.role,
        location: parsed.data.location || null,
        startDate: parsed.data.startDate,
        endDate: parsed.data.endDate || null,
        isCurrent: parsed.data.isCurrent,
        description: parsed.data.description || null,
        isVisible: parsed.data.isVisible,
        sortOrder: parsed.data.sortOrder,
      },
    });
  } else {
    const count = await prisma.experience.count({ where: { profileId } });
    await prisma.experience.create({
      data: {
        profileId,
        company: parsed.data.company,
        role: parsed.data.role,
        location: parsed.data.location || null,
        startDate: parsed.data.startDate,
        endDate: parsed.data.endDate || null,
        isCurrent: parsed.data.isCurrent,
        description: parsed.data.description || null,
        isVisible: parsed.data.isVisible,
        sortOrder: count,
      },
    });
  }

  await revalidateAllProfilePaths(profile.slug);
  return { ok: true, message: "Experience saved." };
}

export async function deleteExperienceAction(
  profileId: string,
  id: string
): Promise<ActionResult> {
  const admin = await requireAdmin();
  const profile = await verifyOwnership(profileId, admin.id);
  if (!profile) return { ok: false, message: "Profile not found" };

  await prisma.experience.deleteMany({ where: { id, profileId } });
  await revalidateAllProfilePaths(profile.slug);
  return { ok: true, message: "Experience deleted." };
}

// --- EDUCATION ---

export async function upsertEducationAction(
  profileId: string,
  data: unknown
): Promise<ActionResult> {
  const admin = await requireAdmin();
  const profile = await verifyOwnership(profileId, admin.id);
  if (!profile) return { ok: false, message: "Profile not found" };

  const parsed = educationSchema.safeParse(data);
  if (!parsed.success) {
    return { ok: false, message: parsed.error.issues[0]?.message || "Invalid input" };
  }

  if (parsed.data.id) {
    await prisma.education.updateMany({
      where: { id: parsed.data.id, profileId },
      data: {
        institution: parsed.data.institution,
        degree: parsed.data.degree,
        fieldOfStudy: parsed.data.fieldOfStudy || null,
        startYear: parsed.data.startYear || null,
        endYear: parsed.data.endYear || null,
        description: parsed.data.description || null,
        isVisible: parsed.data.isVisible,
        sortOrder: parsed.data.sortOrder,
      },
    });
  } else {
    const count = await prisma.education.count({ where: { profileId } });
    await prisma.education.create({
      data: {
        profileId,
        institution: parsed.data.institution,
        degree: parsed.data.degree,
        fieldOfStudy: parsed.data.fieldOfStudy || null,
        startYear: parsed.data.startYear || null,
        endYear: parsed.data.endYear || null,
        description: parsed.data.description || null,
        isVisible: parsed.data.isVisible,
        sortOrder: count,
      },
    });
  }

  await revalidateAllProfilePaths(profile.slug);
  return { ok: true, message: "Education saved." };
}

export async function deleteEducationAction(
  profileId: string,
  id: string
): Promise<ActionResult> {
  const admin = await requireAdmin();
  const profile = await verifyOwnership(profileId, admin.id);
  if (!profile) return { ok: false, message: "Profile not found" };

  await prisma.education.deleteMany({ where: { id, profileId } });
  await revalidateAllProfilePaths(profile.slug);
  return { ok: true, message: "Education deleted." };
}

// --- ACHIEVEMENTS / AWARDS / CERTIFICATIONS / ORGANIZATIONS / PROJECTS ---

export async function upsertAchievementAction(
  profileId: string,
  data: unknown
): Promise<ActionResult> {
  const admin = await requireAdmin();
  const profile = await verifyOwnership(profileId, admin.id);
  if (!profile) return { ok: false, message: "Profile not found" };

  const parsed = achievementSchema.safeParse(data);
  if (!parsed.success) {
    return { ok: false, message: parsed.error.issues[0]?.message || "Invalid input" };
  }

  if (parsed.data.id) {
    await prisma.achievement.updateMany({
      where: { id: parsed.data.id, profileId },
      data: {
        category: parsed.data.category,
        title: parsed.data.title,
        issuer: parsed.data.issuer || null,
        year: parsed.data.year || null,
        url: parsed.data.url || null,
        description: parsed.data.description || null,
        isVisible: parsed.data.isVisible,
        sortOrder: parsed.data.sortOrder,
      },
    });
  } else {
    const count = await prisma.achievement.count({ where: { profileId } });
    await prisma.achievement.create({
      data: {
        profileId,
        category: parsed.data.category,
        title: parsed.data.title,
        issuer: parsed.data.issuer || null,
        year: parsed.data.year || null,
        url: parsed.data.url || null,
        description: parsed.data.description || null,
        isVisible: parsed.data.isVisible,
        sortOrder: count,
      },
    });
  }

  await revalidateAllProfilePaths(profile.slug);
  return { ok: true, message: "Record saved." };
}

export async function deleteAchievementAction(
  profileId: string,
  id: string
): Promise<ActionResult> {
  const admin = await requireAdmin();
  const profile = await verifyOwnership(profileId, admin.id);
  if (!profile) return { ok: false, message: "Profile not found" };

  await prisma.achievement.deleteMany({ where: { id, profileId } });
  await revalidateAllProfilePaths(profile.slug);
  return { ok: true, message: "Record deleted." };
}

// --- SKILLS ---

export async function upsertSkillAction(
  profileId: string,
  data: unknown
): Promise<ActionResult> {
  const admin = await requireAdmin();
  const profile = await verifyOwnership(profileId, admin.id);
  if (!profile) return { ok: false, message: "Profile not found" };

  const parsed = skillSchema.safeParse(data);
  if (!parsed.success) {
    return { ok: false, message: parsed.error.issues[0]?.message || "Invalid input" };
  }

  if (parsed.data.id) {
    await prisma.skill.updateMany({
      where: { id: parsed.data.id, profileId },
      data: {
        name: parsed.data.name,
        category: parsed.data.category || null,
        proficiency: parsed.data.proficiency ?? null,
        isVisible: parsed.data.isVisible,
        sortOrder: parsed.data.sortOrder,
      },
    });
  } else {
    const count = await prisma.skill.count({ where: { profileId } });
    await prisma.skill.create({
      data: {
        profileId,
        name: parsed.data.name,
        category: parsed.data.category || null,
        proficiency: parsed.data.proficiency ?? null,
        isVisible: parsed.data.isVisible,
        sortOrder: count,
      },
    });
  }

  await revalidateAllProfilePaths(profile.slug);
  return { ok: true, message: "Skill saved." };
}

export async function deleteSkillAction(
  profileId: string,
  id: string
): Promise<ActionResult> {
  const admin = await requireAdmin();
  const profile = await verifyOwnership(profileId, admin.id);
  if (!profile) return { ok: false, message: "Profile not found" };

  await prisma.skill.deleteMany({ where: { id, profileId } });
  await revalidateAllProfilePaths(profile.slug);
  return { ok: true, message: "Skill deleted." };
}
