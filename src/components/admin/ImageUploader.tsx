"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { Upload, X, Loader2 } from "lucide-react";
import { useToast } from "./AdminToast";

interface ImageUploaderProps {
  label: string;
  value: string | null | undefined;
  onChange: (url: string, meta?: { publicId?: string; width?: number; height?: number }) => void;
  folder?: string;
  aspectClass?: string;
}

export function ImageUploader({
  label,
  value,
  onChange,
  folder = "smart-identity",
  aspectClass = "h-32 w-32",
}: ImageUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const { notify } = useToast();

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("folder", folder);

      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      const json = await res.json();
      if (!res.ok) {
        throw new Error(json.error || "Upload failed");
      }

      onChange(json.url, {
        publicId: json.publicId,
        width: json.width,
        height: json.height,
      });
      notify("success", "Image uploaded.");
    } catch (err) {
      notify("error", err instanceof Error ? err.message : "Upload failed");
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  return (
    <div className="space-y-2">
      <span className="block text-xs font-medium text-zinc-700">{label}</span>
      <div className="flex flex-wrap items-start gap-4">
        <div
          className={`relative overflow-hidden border border-zinc-200 bg-zinc-100 flex items-center justify-center ${aspectClass}`}
        >
          {value ? (
            <>
              <Image
                src={value}
                alt={label}
                fill
                className="object-cover"
                sizes="200px"
              />
              <button
                type="button"
                onClick={() => onChange("")}
                aria-label={`Remove ${label}`}
                className="absolute right-1.5 top-1.5 bg-black/70 p-1 text-white hover:bg-black"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </>
          ) : (
            <span className="text-xs text-zinc-400">No image</span>
          )}
        </div>

        <div className="flex flex-col gap-2">
          <input
            ref={inputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp,image/avif"
            onChange={handleFileChange}
            className="hidden"
          />
          <button
            type="button"
            disabled={uploading}
            onClick={() => inputRef.current?.click()}
            className="inline-flex items-center gap-2 border border-zinc-300 bg-white px-3.5 py-2 text-xs font-medium text-zinc-800 hover:bg-zinc-50 disabled:opacity-50"
          >
            {uploading ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <Upload className="w-3.5 h-3.5" />
            )}
            {uploading ? "Uploading..." : "Upload Image"}
          </button>
          <p className="text-[11px] text-zinc-500">
            JPG, PNG, WebP or AVIF. Max 5 MB.
          </p>
        </div>
      </div>
    </div>
  );
}
