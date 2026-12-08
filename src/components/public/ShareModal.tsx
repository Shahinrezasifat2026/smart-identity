"use client";

import { useState } from "react";
import { Check, Copy, Share2, X } from "lucide-react";
import { trackLinkClick } from "./ProfileTracker";

interface ShareModalProps {
  isOpen: boolean;
  onClose: () => void;
  profileId: string;
  fullName: string;
  profileUrl: string;
  isDark: boolean;
}

export function ShareModal({
  isOpen,
  onClose,
  profileId,
  fullName,
  profileUrl,
  isDark,
}: ShareModalProps) {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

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

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="share-modal-title"
      onClick={onClose}
    >
      <div
        className={`w-full max-w-md border p-6 shadow-xl ${
          isDark
            ? "border-zinc-800 bg-zinc-950 text-zinc-100"
            : "border-zinc-200 bg-white text-zinc-950"
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b pb-4 border-current/10">
          <h2 id="share-modal-title" className="text-base font-semibold tracking-tight">
            Share Profile
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close share dialog"
            className="p-1.5 opacity-60 hover:opacity-100 transition-opacity"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="mt-5 space-y-4">
          <p className="text-sm opacity-70">
            Share {fullName}&apos;s digital identity using the permanent link below.
          </p>

          <div
            className={`flex items-center gap-2 border px-3 py-2 text-sm ${
              isDark ? "border-zinc-800 bg-zinc-900" : "border-zinc-200 bg-zinc-50"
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
              className={`inline-flex shrink-0 items-center gap-1.5 px-3 py-1.5 text-xs font-medium transition-colors ${
                isDark
                  ? "bg-zinc-100 text-zinc-950 hover:bg-zinc-200"
                  : "bg-zinc-950 text-zinc-50 hover:bg-zinc-800"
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
              className={`w-full inline-flex items-center justify-center gap-2 border px-4 py-2.5 text-sm font-medium transition-colors ${
                isDark
                  ? "border-zinc-800 hover:bg-zinc-900"
                  : "border-zinc-200 hover:bg-zinc-100"
              }`}
            >
              <Share2 className="w-4 h-4" />
              Share via Device
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
