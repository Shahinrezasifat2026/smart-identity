"use client";

import { useEffect, useRef } from "react";

export function trackLinkClick(params: {
  profileId: string;
  targetType: "CONTACT" | "SOCIAL" | "CUSTOM" | "VCARD" | "SHARE";
  targetId?: string | null;
  targetSubtype?: string | null;
  label: string;
}) {
  const payload = JSON.stringify({
    kind: "link",
    ...params,
  });

  if (typeof navigator !== "undefined" && navigator.sendBeacon) {
    const blob = new Blob([payload], { type: "application/json" });
    navigator.sendBeacon("/api/analytics/track", blob);
    return;
  }

  fetch("/api/analytics/track", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: payload,
    keepalive: true,
  }).catch(() => {});
}

export function ProfileTracker({ profileId }: { profileId: string }) {
  const tracked = useRef(false);

  useEffect(() => {
    if (tracked.current) return;
    tracked.current = true;

    fetch("/api/analytics/track", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        kind: "profile",
        profileId,
        eventType: "PAGE_VIEW",
      }),
      keepalive: true,
    }).catch(() => {});
  }, [profileId]);

  return null;
}
