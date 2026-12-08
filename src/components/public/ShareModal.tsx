"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Check, Copy, QrCode, Share2, X } from "lucide-react";
import { trackLinkClick } from "./ProfileTracker";

interface ShareModalProps {
  isOpen: boolean;
  onClose: () => void;
  profileId: string;
  slug: string;
  fullName: string;
  profileUrl: string;
  isDark: boolean;
}

export function ShareModal({
  isOpen,
  onClose,
  profileId,
  slug,
  fullName,
  profileUrl,
  isDark,
}: ShareModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || typeof document === "undefined") return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(profileUrl);
      setCopied(true);
      trackLinkClick({
        profileId,
        targetType: "SHARE",
        label: "Copy Profile Link",
      });
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored
    }
  };

  const handleNativeShare = async () => {
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({
          title: fullName,
          text: `Digital profile of ${fullName}`,
          url: profileUrl,
        });
        trackLinkClick({
          profileId,
          targetType: "SHARE",
          label: "Native Share",
        });
      } catch {
        // User cancelled
      }
    }
  };

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/55 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="share-modal-title"
      onClick={onClose}
    >
      <div
        className={`w-full max-w-md rounded-3xl border p-6 shadow-2xl backdrop-blur-2xl ${
          isDark
            ? "border-white/15 bg-zinc-900/95 text-zinc-100"
            : "border-white/85 bg-white/95 text-slate-900"
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b pb-4 border-current/10">
          <div className="flex items-center gap-2">
            <QrCode className="w-4 h-4 opacity-70" />
            <h2 id="share-modal-title" className="text-base font-semibold tracking-tight">
              Share &amp; Scan Profile
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close share dialog"
            className="rounded-full p-1.5 opacity-60 hover:opacity-100 hover:bg-black/5 transition-all"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="mt-5 space-y-5">
          {/* Instant Scannable QR Preview */}
          <div className="flex flex-col items-center">
            <div className="rounded-2xl border border-slate-200/80 bg-white p-3 shadow-sm">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`/api/qr/${slug}?format=png`}
                alt={`QR Code for ${fullName}`}
                className="h-44 w-44 object-contain"
              />
            </div>
            <p className="mt-2.5 text-xs opacity-60 text-center">
              Scan to open {fullName}&apos;s digital card
            </p>
          </div>

          <div
            className={`flex items-center gap-2 rounded-2xl border px-3 py-2 text-sm ${
              isDark
                ? "border-white/10 bg-zinc-950/60"
                : "border-slate-200/80 bg-slate-50/80"
            }`}
          >
            <input
              type="text"
              readOnly
              value={profileUrl}
              aria-label="Profile URL"
              className="w-full bg-transparent text-xs font-mono outline-none"
            />
            <button
              type="button"
              onClick={handleCopy}
              className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-medium transition-colors ${
                isDark
                  ? "bg-white text-zinc-950 hover:bg-zinc-200"
                  : "bg-[#0F3D6E] text-white hover:opacity-90"
              }`}
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  Copy
                </>
              )}
            </button>
          </div>

          {typeof navigator !== "undefined" && "share" in navigator && (
            <button
              type="button"
              onClick={handleNativeShare}
              className={`w-full inline-flex items-center justify-center gap-2 rounded-2xl border px-4 py-2.5 text-sm font-medium transition-colors ${
                isDark
                  ? "border-white/15 hover:bg-white/5"
                  : "border-slate-200 hover:bg-slate-50"
              }`}
            >
              <Share2 className="w-4 h-4" />
              Share via Device
            </button>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
}
