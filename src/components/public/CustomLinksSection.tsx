"use client";

import type { CustomLink } from "@prisma/client";
import { ArrowUpRight } from "lucide-react";
import { IconRenderer } from "@/components/ui/IconRenderer";
import { trackLinkClick } from "./ProfileTracker";

interface CustomLinksSectionProps {
  profileId: string;
  customLinks: CustomLink[];
  isDark: boolean;
  buttonRadiusClass: string;
  accentColor?: string;
}

export function CustomLinksSection({
  profileId,
  customLinks,
  isDark,
  buttonRadiusClass,
  accentColor = "#0F3D6E",
}: CustomLinksSectionProps) {
  const visible = customLinks.filter((l) => l.isVisible);
  if (visible.length === 0) return null;

  const radius =
    buttonRadiusClass === "rounded-none" ? "rounded-2xl" : buttonRadiusClass;

  return (
    <section aria-labelledby="links-heading" className="space-y-4">
      <div className="flex items-center gap-3">
        <span
          className="h-[2px] w-5 inline-block rounded-full"
          style={{ backgroundColor: accentColor }}
        />
        <h2
          id="links-heading"
          className="text-[11px] font-bold uppercase tracking-[0.2em] opacity-70"
        >
          Featured Links
        </h2>
      </div>

      <div className="space-y-2.5">
        {visible.map((link) => (
          <a
            key={link.id}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackLinkClick({
                profileId,
                targetType: "CUSTOM",
                targetId: link.id,
                label: link.title,
              })
            }
            className={`group flex items-center justify-between border px-4 py-3.5 backdrop-blur-md transition-all hover:-translate-y-0.5 ${radius} ${
              isDark
                ? "border-white/10 bg-white/[0.04] hover:bg-white/[0.08]"
                : "border-slate-200/75 bg-white/75 hover:bg-white hover:shadow-sm"
            }`}
          >
            <div className="flex items-center gap-3.5 min-w-0">
              <div
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl"
                style={{
                  backgroundColor: isDark
                    ? "rgba(255,255,255,0.08)"
                    : `${accentColor}12`,
                  color: isDark ? "#E4E4E7" : accentColor,
                }}
              >
                <IconRenderer
                  name={link.icon || "external-link"}
                  className="w-4 h-4"
                />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold truncate">{link.title}</p>
                {link.subtitle && (
                  <p className="text-xs opacity-60 truncate mt-0.5">
                    {link.subtitle}
                  </p>
                )}
              </div>
            </div>
            <ArrowUpRight className="w-4 h-4 shrink-0 opacity-40 group-hover:opacity-90 transition-opacity" />
          </a>
        ))}
      </div>
    </section>
  );
}
