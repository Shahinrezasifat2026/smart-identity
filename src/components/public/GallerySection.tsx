"use client";

import { useState } from "react";
import Image from "next/image";
import type { GalleryImage } from "@prisma/client";
import { X } from "lucide-react";

interface GallerySectionProps {
  images: GalleryImage[];
  isDark: boolean;
}

export function GallerySection({ images, isDark }: GallerySectionProps) {
  const [selected, setSelected] = useState<GalleryImage | null>(null);
  const visible = images.filter((img) => img.isVisible);
  if (visible.length === 0) return null;

  return (
    <section aria-labelledby="gallery-heading" className="py-10 border-b border-current/10">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        <div className="md:col-span-4">
          <h2
            id="gallery-heading"
            className="text-xs font-semibold uppercase tracking-[0.16em] opacity-55"
          >
            Gallery
          </h2>
        </div>

        <div className="md:col-span-8 grid grid-cols-2 sm:grid-cols-3 gap-3">
          {visible.map((img) => (
            <button
              key={img.id}
              type="button"
              onClick={() => setSelected(img)}
              className={`group relative aspect-square overflow-hidden border text-left ${
                isDark ? "border-zinc-800 bg-zinc-900" : "border-zinc-200 bg-zinc-100"
              }`}
            >
              <Image
                src={img.url}
                alt={img.title}
                fill
                loading="lazy"
                className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                sizes="(max-width: 640px) 50vw, 240px"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent p-2.5 opacity-0 group-hover:opacity-100 transition-opacity">
                <p className="text-xs font-medium text-white truncate">{img.title}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setSelected(null)}
        >
          <div
            className="relative max-w-3xl w-full bg-zinc-950 border border-zinc-800 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close image preview"
              className="absolute right-3 top-3 z-10 bg-black/70 p-2 text-white hover:bg-black"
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
            <div className="p-4 text-zinc-100 border-t border-zinc-800">
              <p className="text-sm font-medium">{selected.title}</p>
              {selected.caption && (
                <p className="mt-1 text-xs text-zinc-400">{selected.caption}</p>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
