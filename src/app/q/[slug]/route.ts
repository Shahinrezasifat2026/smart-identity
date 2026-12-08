import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getPublicProfileBySlug } from "@/lib/profile-data";
import {
  createVisitorHash,
  detectDeviceCategory,
  extractReferrerDomain,
  recordProfileEvent,
} from "@/lib/analytics";

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  const profile = await getPublicProfileBySlug(slug);

  if (!profile) {
    return NextResponse.redirect(new URL("/", request.url), { status: 307 });
  }

  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "0.0.0.0";
  const ua = request.headers.get("user-agent");
  const ref = extractReferrerDomain(request.headers.get("referer"));

  await recordProfileEvent({
    profileId: profile.id,
    eventType: "QR_SCAN",
    deviceCategory: detectDeviceCategory(ua),
    referrer: ref,
    visitorHash: createVisitorHash(ip, ua),
  });

  return NextResponse.redirect(
    new URL(`/profile/${profile.slug}`, request.url),
    { status: 307 }
  );
}
