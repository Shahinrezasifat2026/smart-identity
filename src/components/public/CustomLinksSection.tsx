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
}

export function CustomLinksSection({
  profileId,
  customLinks,
  isDark,
  buttonRadiusClass,
}: CustomLinksSectionProps) {
  const visible = customLinks.filter((l) => l.isVisible);
  if (visible.length === 0) return null;

  return (
    <section aria-labelledby="links-heading" className="py-10 border-b border-current/10">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        <div className="md:col-span-4">
          <h2
            id="links-heading"
            className="text-xs font-semibold uppercase tracking-[0.16em] opacity-55"
          >
            Featured Links
          </h2>
        </div>

        <div className="md:col-span-8 space-y-2.5">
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
              className={`group flex items-center justify-between border px-4 py-3.5 transition-colors ${buttonRadiusClass} ${
                isDark
                  ? "border-zinc-800 bg-zinc-900/40 hover:border-zinc-700 hover:bg-zinc-900"
                  : "border-zinc-200 bg-white hover:border-zinc-400 hover:bg-zinc-50"
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <IconRenderer
                  name={link.icon || "external-link"}
                  className="w-4 h-4 shrink-0 opacity-65"
                />
                <div className="min-w-0">
                  <p className="text-sm font-medium truncate">{link.title}</p>
                  {link.subtitle && (
                    <p className="text-xs opacity-60 truncate mt-0.5">{link.subtitle}</p>
                  )}
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 shrink-0 opacity-40 group-hover:opacity-90 transition-opacity" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
