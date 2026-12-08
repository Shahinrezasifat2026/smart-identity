import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { z } from "zod";
import {
  createVisitorHash,
  detectDeviceCategory,
  extractReferrerDomain,
  recordLinkEvent,
  recordProfileEvent,
} from "@/lib/analytics";

const trackSchema = z.discriminatedUnion("kind", [
  z.object({
    kind: z.literal("profile"),
    profileId: z.string().min(1),
    eventType: z.enum(["PAGE_VIEW", "QR_SCAN"]).default("PAGE_VIEW"),
  }),
  z.object({
    kind: z.literal("link"),
    profileId: z.string().min(1),
    targetType: z.enum(["CONTACT", "SOCIAL", "CUSTOM", "VCARD", "SHARE"]),
    targetId: z.string().optional().nullable(),
    targetSubtype: z.string().optional().nullable(),
    label: z.string().min(1).max(120),
  }),
]);

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = trackSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
    }

    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "0.0.0.0";
    const ua = request.headers.get("user-agent");
    const ref = extractReferrerDomain(request.headers.get("referer"));
    const deviceCategory = detectDeviceCategory(ua);
    const visitorHash = createVisitorHash(ip, ua);

    if (parsed.data.kind === "profile") {
      await recordProfileEvent({
        profileId: parsed.data.profileId,
        eventType: parsed.data.eventType,
        deviceCategory,
        referrer: ref,
        visitorHash,
      });
    } else {
      await recordLinkEvent({
        profileId: parsed.data.profileId,
        targetType: parsed.data.targetType,
        targetId: parsed.data.targetId,
        targetSubtype: parsed.data.targetSubtype,
        label: parsed.data.label,
        deviceCategory,
        referrer: ref,
        visitorHash,
      });
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Failed to track" }, { status: 500 });
  }
}
