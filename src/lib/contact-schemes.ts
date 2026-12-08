import type { ContactType } from "@prisma/client";

function sanitizeExternalUrl(url: string): string {
  const trimmed = url.trim();
  if (/^(javascript|data|vbscript):/i.test(trimmed)) {
    return "#";
  }
  if (/^https?:\/\//i.test(trimmed) || /^(tel|mailto|sms):/i.test(trimmed)) {
    return trimmed;
  }
  return `https://${trimmed}`;
}

export function buildContactHref(
  type: ContactType,
  value: string,
  customUrl?: string | null
): string {
  if (customUrl && customUrl.trim().length > 0) {
    return sanitizeExternalUrl(customUrl);
  }

  const trimmed = value.trim();

  switch (type) {
    case "PHONE": {
      const cleaned = trimmed.replace(/[^\d+]/g, "");
      return `tel:${cleaned}`;
    }
    case "WHATSAPP": {
      if (/^https?:\/\//i.test(trimmed)) return sanitizeExternalUrl(trimmed);
      const digits = trimmed.replace(/\D/g, "");
      return `https://wa.me/${digits}`;
    }
    case "SMS": {
      const cleaned = trimmed.replace(/[^\d+]/g, "");
      return `sms:${cleaned}`;
    }
    case "EMAIL": {
      return `mailto:${trimmed.replace(/^mailto:/i, "")}`;
    }
    case "TELEGRAM": {
      if (/^https?:\/\//i.test(trimmed)) return sanitizeExternalUrl(trimmed);
      const handle = trimmed.replace(/^@/, "");
      return `https://t.me/${encodeURIComponent(handle)}`;
    }
    case "MESSENGER": {
      if (/^https?:\/\//i.test(trimmed)) return sanitizeExternalUrl(trimmed);
      const handle = trimmed.replace(/^@/, "");
      return `https://m.me/${encodeURIComponent(handle)}`;
    }
    case "MAPS": {
      if (/^https?:\/\//i.test(trimmed)) return sanitizeExternalUrl(trimmed);
      return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(trimmed)}`;
    }
    case "WEBSITE":
    case "CUSTOM_URL":
    case "OTHER":
    default:
      return sanitizeExternalUrl(trimmed);
  }
}

export function isExternalContactType(type: ContactType): boolean {
  return ["WHATSAPP", "TELEGRAM", "MESSENGER", "WEBSITE", "MAPS", "CUSTOM_URL", "OTHER"].includes(
    type
  );
}
