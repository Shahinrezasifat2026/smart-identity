import type { MetadataRoute } from "next";
import { getAllPublishedSlugs } from "@/lib/profile-data";
import { getBaseUrl } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = getBaseUrl();
  let profiles: Array<{ slug: string; updatedAt: Date; allowIndexing: boolean }> =
    [];

  try {
    profiles = await getAllPublishedSlugs();
  } catch {
    profiles = [];
  }

  const entries: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
  ];

  for (const p of profiles) {
    if (!p.allowIndexing) continue;
    entries.push({
      url: `${baseUrl}/profile/${p.slug}`,
      lastModified: p.updatedAt,
      changeFrequency: "weekly",
      priority: 0.9,
    });
  }

  return entries;
}
