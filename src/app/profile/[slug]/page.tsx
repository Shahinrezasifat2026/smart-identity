import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPublicProfileBySlug } from "@/lib/profile-data";
import { getBaseUrl } from "@/lib/utils";
import { ProfileView } from "@/components/public/ProfileView";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const profile = await getPublicProfileBySlug(slug);

  if (!profile) {
    return {
      title: "Profile Not Found",
    };
  }

  const seo = profile.seoSetting;
  const title =
    seo?.metaTitle || `${profile.fullName} — ${profile.professionalTitle}`;
  const description =
    seo?.metaDescription ||
    profile.shortIntro ||
    `Official digital profile and contact details of ${profile.fullName}.`;
  const ogImage = seo?.ogImageUrl || profile.profilePhotoUrl || undefined;
  const canonical = seo?.canonicalUrl || `${getBaseUrl()}/profile/${profile.slug}`;
  const allowIndexing = seo?.allowIndexing ?? true;

  return {
    title,
    description,
    alternates: {
      canonical,
    },
    robots: allowIndexing
      ? { index: true, follow: true }
      : { index: false, follow: false },
    openGraph: {
      title,
      description,
      url: canonical,
      type: "profile",
      images: ogImage ? [{ url: ogImage }] : undefined,
    },
    twitter: {
      card: ogImage ? "summary_large_image" : "summary",
      title,
      description,
      images: ogImage ? [ogImage] : undefined,
    },
  };
}

export default async function PublicProfilePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const profile = await getPublicProfileBySlug(slug);

  if (!profile) {
    notFound();
  }

  const profileUrl = `${getBaseUrl()}/profile/${profile.slug}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.fullName,
    jobTitle: profile.designation || profile.professionalTitle,
    worksFor: profile.organization
      ? { "@type": "Organization", name: profile.organization }
      : undefined,
    url: profileUrl,
    image: profile.profilePhotoUrl || undefined,
    description: profile.shortIntro || undefined,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ProfileView profile={profile} profileUrl={profileUrl} />
    </>
  );
}
