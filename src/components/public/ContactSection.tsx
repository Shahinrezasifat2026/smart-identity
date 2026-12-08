"use client";

import type { ContactMethod } from "@prisma/client";
import { ArrowUpRight } from "lucide-react";
import { buildContactHref, isExternalContactType } from "@/lib/contact-schemes";
import { IconRenderer } from "@/components/ui/IconRenderer";
import { trackLinkClick } from "./ProfileTracker";

interface ContactSectionProps {
  profileId: string;
  contacts: ContactMethod[];
  isDark: boolean;
  buttonRadiusClass: string;
}

export function ContactSection({
  profileId,
  contacts,
  isDark,
  buttonRadiusClass,
}: ContactSectionProps) {
  const visible = contacts.filter((c) => c.isVisible);
  if (visible.length === 0) return null;

  return (
    <section aria-labelledby="contact-heading" className="py-10 border-b border-current/10">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        <div className="md:col-span-4">
          <h2
            id="contact-heading"
            className="text-xs font-semibold uppercase tracking-[0.16em] opacity-55"
          >
            Direct Contact
          </h2>
          <p className="mt-2 text-sm opacity-65">
            Reach out directly via your preferred channel.
          </p>
        </div>

        <div className="md:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
          {visible.map((contact) => {
            const href = buildContactHref(contact.type, contact.value, contact.customUrl);
            const external = isExternalContactType(contact.type);

            return (
              <a
                key={contact.id}
                href={href}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
                onClick={() =>
                  trackLinkClick({
                    profileId,
                    targetType: "CONTACT",
                    targetId: contact.id,
                    targetSubtype: contact.type,
                    label: contact.title,
                  })
                }
                className={`group flex items-center justify-between border p-3.5 transition-colors ${buttonRadiusClass} ${
                  isDark
                    ? "border-zinc-800 bg-zinc-900/40 hover:border-zinc-700 hover:bg-zinc-900"
                    : "border-zinc-200 bg-white hover:border-zinc-400 hover:bg-zinc-50"
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className={`flex h-9 w-9 shrink-0 items-center justify-center border ${
                      isDark
                        ? "border-zinc-800 bg-zinc-950 text-zinc-200"
                        : "border-zinc-200 bg-zinc-50 text-zinc-800"
                    }`}
                  >
                    <IconRenderer name={contact.icon} className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-medium truncate">{contact.title}</p>
                    <p className="text-xs opacity-60 truncate">{contact.value}</p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 shrink-0 opacity-40 group-hover:opacity-90 transition-opacity" />
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
