import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getPublicProfileBySlug } from "@/lib/profile-data";
import { generateVCard } from "@/lib/vcard";
import {
  createVisitorHash,
  detectDeviceCategory,
  extractReferrerDomain,
  recordLinkEvent,
} from "@/lib/analytics";

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  const profile = await getPublicProfileBySlug(slug);

  if (!profile) {
    return NextResponse.json({ error: "Profile not found" }, { status: 404 });
  }

  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "0.0.0.0";
  const ua = request.headers.get("user-agent");
  const ref = extractReferrerDomain(request.headers.get("referer"));

  await recordLinkEvent({
    profileId: profile.id,
    targetType: "VCARD",
    label: "Save Contact (.vcf)",
    deviceCategory: detectDeviceCategory(ua),
    referrer: ref,
    visitorHash: createVisitorHash(ip, ua),
  });

  const vcfContent = generateVCard(profile);

  return new NextResponse(vcfContent, {
    status: 200,
    headers: {
      "Content-Type": "text/vcard; charset=utf-8",
      "Content-Disposition": `attachment; filename="${profile.slug}.vcf"`,
      "Cache-Control": "no-store",
    },
  });
}
