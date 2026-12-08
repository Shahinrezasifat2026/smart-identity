"use client";

import type { SocialLink } from "@prisma/client";
import { IconRenderer } from "@/components/ui/IconRenderer";
import { trackLinkClick } from "./ProfileTracker";

interface SocialLinksSectionProps {
  profileId: string;
  socialLinks: SocialLink[];
  isDark: boolean;
  buttonRadiusClass: string;
}

export function SocialLinksSection({
  profileId,
  socialLinks,
  isDark,
  buttonRadiusClass,
}: SocialLinksSectionProps) {
  const visible = socialLinks.filter((s) => s.isVisible);
  if (visible.length === 0) return null;

  return (
    <section aria-labelledby="social-heading" className="py-10 border-b border-current/10">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        <div className="md:col-span-4">
          <h2
            id="social-heading"
            className="text-xs font-semibold uppercase tracking-[0.16em] opacity-55"
          >
            Social Presence
          </h2>
        </div>

        <div className="md:col-span-8 flex flex-wrap gap-2.5">
          {visible.map((social) => (
            <a
              key={social.id}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackLinkClick({
                  profileId,
                  targetType: "SOCIAL",
                  targetId: social.id,
                  targetSubtype: social.platform,
                  label: social.platform,
                })
              }
              className={`inline-flex items-center gap-2 border px-4 py-2.5 text-sm font-medium transition-colors ${buttonRadiusClass} ${
                isDark
                  ? "border-zinc-800 bg-zinc-900/40 hover:border-zinc-700 hover:bg-zinc-900"
                  : "border-zinc-200 bg-white hover:border-zinc-400 hover:bg-zinc-50"
              }`}
            >
              <IconRenderer name={social.icon} className="w-4 h-4 opacity-80" />
              <span>{social.platform}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
