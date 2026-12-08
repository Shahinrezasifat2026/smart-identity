"use client";

import { useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import type { GalleryImage } from "@prisma/client";
import { X } from "lucide-react";

interface GallerySectionProps {
  images: GalleryImage[];
  isDark: boolean;
  accentColor?: string;
}

export function GallerySection({
  images,
  isDark,
  accentColor = "#0F3D6E",
}: GallerySectionProps) {
  const [selected, setSelected] = useState<GalleryImage | null>(null);
  const visible = images.filter((img) => img.isVisible);
  if (visible.length === 0) return null;

  return (
    <section aria-labelledby="gallery-heading" className="space-y-4">
      <div className="flex items-center gap-3">
        <span
          className="h-[2px] w-5 inline-block rounded-full"
          style={{ backgroundColor: accentColor }}
        />
        <h2
          id="gallery-heading"
          className="text-[11px] font-bold uppercase tracking-[0.2em] opacity-70"
        >
          Gallery
        </h2>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {visible.map((img) => (
          <button
            key={img.id}
            type="button"
            onClick={() => setSelected(img)}
            className={`group relative aspect-square overflow-hidden rounded-2xl border text-left ${
              isDark ? "border-white/10 bg-zinc-900" : "border-slate-200/70 bg-slate-100"
            }`}
          >
            <Image
              src={img.url}
              alt={img.title}
              fill
              loading="lazy"
              className="object-cover transition-transform duration-300 group-hover:scale-[1.04]"
              sizes="(max-width: 640px) 50vw, 240px"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent p-2.5 opacity-0 group-hover:opacity-100 transition-opacity">
              <p className="text-xs font-medium text-white truncate">{img.title}</p>
            </div>
          </button>
        ))}
      </div>

      {selected &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            onClick={() => setSelected(null)}
          >
            <div
              className="relative max-w-3xl w-full rounded-3xl bg-zinc-950 border border-white/15 overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close image preview"
                className="absolute right-3 top-3 z-10 rounded-full bg-black/70 p-2 text-white hover:bg-black"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="relative aspect-[16/10] w-full bg-black">
                <Image
                  src={selected.url}
                  alt={selected.title}
                  fill
                  className="object-contain"
                  sizes="(max-width: 1024px) 100vw, 768px"
                />
              </div>
              <div className="p-4 text-zinc-100 border-t border-white/10">
                <p className="text-sm font-medium">{selected.title}</p>
                {selected.caption && (
                  <p className="mt-1 text-xs text-zinc-400">{selected.caption}</p>
                )}
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
