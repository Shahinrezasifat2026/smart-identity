import type { FullProfile } from "@/types";
import { getBaseUrl } from "./utils";

function escapeVCardValue(val: string): string {
  return val
    .replace(/\\/g, "\\\\")
    .replace(/\n/g, "\\n")
    .replace(/;/g, "\\;")
    .replace(/,/g, "\\,");
}

export function generateVCard(profile: FullProfile): string {
  const lines: string[] = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `FN:${escapeVCardValue(profile.fullName)}`,
  ];

  // Split fullName for N field (Last;First;;;)
  const parts = profile.fullName.trim().split(/\s+/);
  const firstName = parts.slice(0, -1).join(" ") || parts[0] || "";
  const lastName = parts.length > 1 ? parts[parts.length - 1] : "";
  lines.push(`N:${escapeVCardValue(lastName)};${escapeVCardValue(firstName)};;;`);

  if (profile.organization) {
    lines.push(`ORG:${escapeVCardValue(profile.organization)}`);
  }

  const title = profile.designation || profile.professionalTitle;
  if (title) {
    lines.push(`TITLE:${escapeVCardValue(title)}`);
  }

  // Collect phones from primaryPhone + PHONE/WHATSAPP contact methods
  const seenPhones = new Set<string>();
  if (profile.primaryPhone) {
    const clean = profile.primaryPhone.trim();
    seenPhones.add(clean);
    lines.push(`TEL;TYPE=CELL,VOICE:${clean}`);
  }
  for (const contact of profile.contactMethods) {
    if (!contact.isVisible) continue;
    if (contact.type === "PHONE" || contact.type === "WHATSAPP") {
      const val = contact.value.trim();
      if (!seenPhones.has(val) && !val.startsWith("http")) {
        seenPhones.add(val);
        lines.push(`TEL;TYPE=CELL:${val}`);
      }
    }
  }

  // Collect emails
  const seenEmails = new Set<string>();
  if (profile.primaryEmail) {
    const clean = profile.primaryEmail.trim();
    seenEmails.add(clean.toLowerCase());
    lines.push(`EMAIL;TYPE=INTERNET,WORK:${clean}`);
  }
  for (const contact of profile.contactMethods) {
    if (!contact.isVisible) continue;
    if (contact.type === "EMAIL") {
      const val = contact.value.trim();
      if (!seenEmails.has(val.toLowerCase())) {
        seenEmails.add(val.toLowerCase());
        lines.push(`EMAIL;TYPE=INTERNET:${val}`);
      }
    }
  }

  // Address
  const address =
    profile.biography?.currentAddress || profile.location || "";
  if (address) {
    lines.push(`ADR;TYPE=WORK:;;${escapeVCardValue(address)};;;;`);
  }

  // Website & Profile URL
  if (profile.websiteUrl) {
    lines.push(`URL:${profile.websiteUrl.trim()}`);
  }
  const profileUrl = `${getBaseUrl()}/profile/${profile.slug}`;
  lines.push(`URL;TYPE=Profile:${profileUrl}`);

  if (profile.shortIntro) {
    lines.push(`NOTE:${escapeVCardValue(profile.shortIntro)}`);
  }

  if (profile.profilePhotoUrl && profile.profilePhotoUrl.startsWith("http")) {
    lines.push(`PHOTO;VALUE=URI:${profile.profilePhotoUrl}`);
  }

  lines.push(`REV:${new Date().toISOString()}`);
  lines.push("END:VCARD");

  return lines.join("\r\n");
}
