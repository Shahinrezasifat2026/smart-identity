import crypto from "crypto";
import { prisma } from "./db";
import type { LinkTargetType, ProfileEventType } from "@prisma/client";
import type { AnalyticsSummary } from "@/types";

export function detectDeviceCategory(userAgent: string | null): string {
  if (!userAgent) return "unknown";
  const ua = userAgent.toLowerCase();
  if (/ipad|tablet|playbook|silk|(android(?!.*mobi))/i.test(ua)) {
    return "tablet";
  }
  if (/mobile|iphone|ipod|android|blackberry|opera mini|iemobile/i.test(ua)) {
    return "mobile";
  }
  return "desktop";
}

export function createVisitorHash(ip: string, userAgent: string | null): string {
  const salt = process.env.ANALYTICS_SALT || "smart-identity-default-salt";
  const day = new Date().toISOString().slice(0, 10);
  const ipPrefix = ip.split(".").slice(0, 3).join(".");
  return crypto
    .createHash("sha256")
    .update(`${salt}:${day}:${ipPrefix}:${userAgent || ""}`)
    .digest("hex")
    .slice(0, 24);
}

export function extractReferrerDomain(referrer: string | null): string | null {
  if (!referrer) return null;
  try {
    const url = new URL(referrer);
    return url.hostname.slice(0, 120);
  } catch {
    return null;
  }
}

export async function recordProfileEvent(params: {
  profileId: string;
  eventType: ProfileEventType;
  deviceCategory: string;
  referrer: string | null;
  visitorHash: string;
}) {
  try {
    const site = await prisma.siteSetting.findUnique({ where: { id: "default" } });
    if (site && !site.analyticsEnabled) return;

    const thirtyMinutesAgo = new Date(Date.now() - 30 * 60 * 1000);
    const recentDuplicate = await prisma.profileAnalytics.findFirst({
      where: {
        profileId: params.profileId,
        eventType: params.eventType,
        visitorHash: params.visitorHash,
        createdAt: { gte: thirtyMinutesAgo },
      },
      select: { id: true },
    });

    if (recentDuplicate) return;

    await prisma.profileAnalytics.create({
      data: {
        profileId: params.profileId,
        eventType: params.eventType,
        deviceCategory: params.deviceCategory,
        referrer: params.referrer,
        visitorHash: params.visitorHash,
      },
    });
  } catch (err) {
    console.error("Analytics profile event error:", err);
  }
}

export async function recordLinkEvent(params: {
  profileId: string;
  targetType: LinkTargetType;
  targetId?: string | null;
  targetSubtype?: string | null;
  label: string;
  deviceCategory: string;
  referrer: string | null;
  visitorHash: string;
}) {
  try {
    const site = await prisma.siteSetting.findUnique({ where: { id: "default" } });
    if (site && !site.analyticsEnabled) return;

    const fiveSecondsAgo = new Date(Date.now() - 5000);
    const burst = await prisma.linkAnalytics.findFirst({
      where: {
        profileId: params.profileId,
        targetType: params.targetType,
        targetId: params.targetId ?? null,
        visitorHash: params.visitorHash,
        createdAt: { gte: fiveSecondsAgo },
      },
      select: { id: true },
    });

    if (burst) return;

    await prisma.linkAnalytics.create({
      data: {
        profileId: params.profileId,
        targetType: params.targetType,
        targetId: params.targetId ?? null,
        targetSubtype: params.targetSubtype ?? null,
        label: params.label.slice(0, 120),
        deviceCategory: params.deviceCategory,
        referrer: params.referrer,
        visitorHash: params.visitorHash,
      },
    });
  } catch (err) {
    console.error("Analytics link event error:", err);
  }
}

export async function getAnalyticsSummary(profileId: string): Promise<AnalyticsSummary> {
  const [
    totalViews,
    qrScans,
    totalContactClicks,
    whatsappClicks,
    phoneClicks,
    emailClicks,
    socialClicks,
    customLinkClicks,
    vcardDownloads,
    recentProfileEvents,
    recentLinkEvents,
  ] = await Promise.all([
    prisma.profileAnalytics.count({ where: { profileId, eventType: "PAGE_VIEW" } }),
    prisma.profileAnalytics.count({ where: { profileId, eventType: "QR_SCAN" } }),
    prisma.linkAnalytics.count({ where: { profileId, targetType: "CONTACT" } }),
    prisma.linkAnalytics.count({
      where: { profileId, targetType: "CONTACT", targetSubtype: "WHATSAPP" },
    }),
    prisma.linkAnalytics.count({
      where: { profileId, targetType: "CONTACT", targetSubtype: "PHONE" },
    }),
    prisma.linkAnalytics.count({
      where: { profileId, targetType: "CONTACT", targetSubtype: "EMAIL" },
    }),
    prisma.linkAnalytics.count({ where: { profileId, targetType: "SOCIAL" } }),
    prisma.linkAnalytics.count({ where: { profileId, targetType: "CUSTOM" } }),
    prisma.linkAnalytics.count({ where: { profileId, targetType: "VCARD" } }),
    prisma.profileAnalytics.findMany({
      where: { profileId },
      orderBy: { createdAt: "desc" },
      take: 10,
    }),
    prisma.linkAnalytics.findMany({
      where: { profileId },
      orderBy: { createdAt: "desc" },
      take: 10,
    }),
  ]);

  const combined = [
    ...recentProfileEvents.map((e) => ({
      id: e.id,
      kind: "profile" as const,
      eventType: e.eventType,
      label: e.eventType === "QR_SCAN" ? "QR Code Scan" : "Profile Page View",
      deviceCategory: e.deviceCategory,
      createdAt: e.createdAt.toISOString(),
    })),
    ...recentLinkEvents.map((e) => ({
      id: e.id,
      kind: "link" as const,
      eventType: e.targetType,
      label: e.label,
      deviceCategory: e.deviceCategory,
      createdAt: e.createdAt.toISOString(),
    })),
  ]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 12);

  return {
    totalViews,
    qrScans,
    totalContactClicks,
    whatsappClicks,
    phoneClicks,
    emailClicks,
    socialClicks,
    customLinkClicks,
    vcardDownloads,
    recentEvents: combined,
  };
}
