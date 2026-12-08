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

const ACTION_HINT: Record<string, string> = {
  PHONE: "Tap to call",
  WHATSAPP: "Chat on WhatsApp",
  SMS: "Send SMS",
  EMAIL: "Send email",
  TELEGRAM: "Message on Telegram",
  MESSENGER: "Open Messenger",
  WEBSITE: "Visit website",
  MAPS: "Open in Maps",
  CUSTOM_URL: "Open link",
  OTHER: "Connect",
};

export function ContactSection({
  profileId,
  contacts,
  isDark,
  buttonRadiusClass,
}: ContactSectionProps) {
  const visible = contacts.filter((c) => c.isVisible);
  if (visible.length === 0) return null;

  const cardRadius =
    buttonRadiusClass === "rounded-none" ? "rounded-xl" : buttonRadiusClass;

  return (
    <section aria-labelledby="contact-heading" className="py-10 border-b border-current/10">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        <div className="md:col-span-4">
          <p className="text-[11px] font-mono uppercase tracking-[0.18em] opacity-40 mb-1.5">
            01
          </p>
          <h2
            id="contact-heading"
            className="text-sm font-semibold uppercase tracking-[0.12em] opacity-80"
          >
            Direct Contact
          </h2>
          <p className="mt-2 text-sm opacity-60 leading-relaxed">
            One-tap ways to reach out directly.
          </p>
        </div>

        <div className="md:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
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
                className={`group flex items-center justify-between border p-4 transition-all hover:-translate-y-0.5 ${cardRadius} ${
                  isDark
                    ? "border-zinc-800 bg-zinc-900/50 hover:border-zinc-600 hover:bg-zinc-900"
                    : "border-zinc-200 bg-white hover:border-zinc-400 hover:shadow-sm"
                }`}
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border ${
                      isDark
                        ? "border-zinc-800 bg-zinc-950 text-zinc-200"
                        : "border-zinc-200 bg-zinc-50 text-zinc-900"
                    }`}
                  >
                    <IconRenderer name={contact.icon} className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold truncate">{contact.title}</p>
                    <p className="text-xs opacity-55 truncate mt-0.5">
                      {ACTION_HINT[contact.type] || contact.value}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 shrink-0 opacity-35 group-hover:opacity-90 transition-opacity" />
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
