import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { prisma } from "@/lib/db";
import { generateQRPngBuffer, generateQRSvgString } from "@/lib/qr";
import { getBaseUrl } from "@/lib/utils";

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  const profile = await prisma.profile.findUnique({
    where: { slug },
    include: { qrConfiguration: true },
  });

  if (!profile) {
    return NextResponse.json({ error: "Profile not found" }, { status: 404 });
  }

  const format = request.nextUrl.searchParams.get("format") || "png";
  const download = request.nextUrl.searchParams.get("download") === "1";
  const qrUrl = `${getBaseUrl()}/q/${profile.slug}`;
  const cfg = profile.qrConfiguration;

  const opts = {
    foregroundColor: cfg?.foregroundColor || "#09090B",
    backgroundColor: cfg?.backgroundColor || "#FFFFFF",
    errorCorrection: (cfg?.errorCorrection as "L" | "M" | "Q" | "H") || "H",
    margin: cfg?.margin ?? 2,
    width: 800,
  };

  if (format === "svg") {
    const svg = await generateQRSvgString(qrUrl, opts);
    return new NextResponse(svg, {
      status: 200,
      headers: {
        "Content-Type": "image/svg+xml; charset=utf-8",
        ...(download
          ? {
              "Content-Disposition": `attachment; filename="${profile.slug}-qr.svg"`,
            }
          : {}),
        "Cache-Control": "no-store",
      },
    });
  }

  const png = await generateQRPngBuffer(qrUrl, opts);
  return new NextResponse(new Uint8Array(png), {
    status: 200,
    headers: {
      "Content-Type": "image/png",
      ...(download
        ? {
            "Content-Disposition": `attachment; filename="${profile.slug}-qr.png"`,
          }
        : {}),
      "Cache-Control": "no-store",
    },
  });
}
