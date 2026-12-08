"use client";

import { useEffect, useState } from "react";
import QRCode from "qrcode";
import type { QRConfiguration } from "@prisma/client";
import { Check, Copy, Download, Printer, Save } from "lucide-react";
import { updateQRConfigAction } from "@/actions/settings";
import { ImageUploader } from "@/components/admin/ImageUploader";
import { useToast } from "@/components/admin/AdminToast";

interface QRManagerProps {
  profileId: string;
  profileName: string;
  profileTitle: string;
  slug: string;
  qrUrl: string;
  profileUrl: string;
  config: QRConfiguration | null;
}

export function QRManager({
  profileId,
  profileName,
  profileTitle,
  slug,
  qrUrl,
  profileUrl,
  config,
}: QRManagerProps) {
  const { notify } = useToast();
  const [foregroundColor, setForegroundColor] = useState(
    config?.foregroundColor || "#09090B"
  );
  const [backgroundColor, setBackgroundColor] = useState(
    config?.backgroundColor || "#FFFFFF"
  );
  const [errorCorrection, setErrorCorrection] = useState<"L" | "M" | "Q" | "H">(
    (config?.errorCorrection as "L" | "M" | "Q" | "H") || "H"
  );
  const [margin, setMargin] = useState(config?.margin ?? 2);
  const [includeLogo, setIncludeLogo] = useState(config?.includeLogo ?? false);
  const [logoUrl, setLogoUrl] = useState(config?.logoUrl || "");
  const [previewDataUrl, setPreviewDataUrl] = useState<string>("");
  const [saving, setSaving] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    QRCode.toDataURL(qrUrl, {
      width: 480,
      margin,
      errorCorrectionLevel: errorCorrection,
      color: {
        dark: foregroundColor,
        light: backgroundColor,
      },
    })
      .then(setPreviewDataUrl)
      .catch(() => {});
  }, [qrUrl, foregroundColor, backgroundColor, errorCorrection, margin]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await updateQRConfigAction(profileId, {
        foregroundColor,
        backgroundColor,
        errorCorrection,
        margin,
        includeLogo,
        logoUrl,
      });
      notify(res.ok ? "success" : "error", res.message);
    } finally {
      setSaving(false);
    }
  };

  const handleCopyUrl = async () => {
    await navigator.clipboard.writeText(profileUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-8">
      <div className="no-print flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-zinc-200 pb-6">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            QR Code Management
          </h1>
          <p className="mt-1 text-sm text-zinc-600">
            Permanent QR code pointing to <code className="font-mono">/q/{slug}</code>.
            Editing your profile never invalidates printed QR codes.
          </p>
        </div>

        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center gap-2 border border-zinc-300 bg-white px-4 py-2 text-xs font-medium text-zinc-800 hover:bg-zinc-100"
        >
          <Printer className="w-3.5 h-3.5" />
          Print QR Sheet
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Preview & Downloads */}
        <div className="lg:col-span-5 border border-zinc-200 bg-white p-6 flex flex-col items-center text-center">
          <div className="relative p-4 border border-zinc-200 bg-white">
            {previewDataUrl ? (
              <div className="relative h-56 w-56">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={previewDataUrl}
                  alt={`QR Code for ${profileName}`}
                  className="h-full w-full object-contain"
                />
                {includeLogo && logoUrl && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="h-12 w-12 bg-white p-1 border border-zinc-200 shadow-sm">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={logoUrl}
                        alt="QR center logo"
                        className="h-full w-full object-contain"
                      />
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="h-56 w-56 bg-zinc-100 animate-pulse" />
            )}
          </div>

          <div className="mt-4">
            <p className="text-sm font-semibold text-zinc-950">{profileName}</p>
            <p className="text-xs text-zinc-500">{profileTitle}</p>
          </div>

          <div className="no-print mt-6 w-full space-y-2.5">
            <div className="grid grid-cols-2 gap-2.5">
              <a
                href={`/api/qr/${slug}?format=png&download=1`}
                className="inline-flex items-center justify-center gap-2 bg-zinc-950 px-4 py-2.5 text-xs font-medium text-white hover:bg-zinc-800"
              >
                <Download className="w-3.5 h-3.5" />
                Download PNG
              </a>
              <a
                href={`/api/qr/${slug}?format=svg&download=1`}
                className="inline-flex items-center justify-center gap-2 border border-zinc-300 bg-white px-4 py-2.5 text-xs font-medium text-zinc-800 hover:bg-zinc-50"
              >
                <Download className="w-3.5 h-3.5" />
                Download SVG
              </a>
            </div>

            <button
              type="button"
              onClick={handleCopyUrl}
              className="w-full inline-flex items-center justify-center gap-2 border border-zinc-200 bg-zinc-50 px-4 py-2 text-xs font-mono text-zinc-700 hover:bg-zinc-100"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  Profile URL Copied
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  Copy Profile URL
                </>
              )}
            </button>
          </div>
        </div>

        {/* Customization Form */}
        <form
          onSubmit={handleSave}
          className="no-print lg:col-span-7 border border-zinc-200 bg-white p-6 space-y-5"
        >
          <h2 className="text-sm font-semibold text-zinc-950">
            QR Design Configuration
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-medium text-zinc-700 mb-1.5">
                Foreground Color
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={foregroundColor}
                  onChange={(e) => setForegroundColor(e.target.value)}
                  className="h-9 w-12 border border-zinc-300 p-0.5 cursor-pointer"
                />
                <input
                  value={foregroundColor}
                  onChange={(e) => setForegroundColor(e.target.value)}
                  className="w-full border border-zinc-300 px-3 py-2 text-sm font-mono"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-700 mb-1.5">
                Background Color
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={backgroundColor}
                  onChange={(e) => setBackgroundColor(e.target.value)}
                  className="h-9 w-12 border border-zinc-300 p-0.5 cursor-pointer"
                />
                <input
                  value={backgroundColor}
                  onChange={(e) => setBackgroundColor(e.target.value)}
                  className="w-full border border-zinc-300 px-3 py-2 text-sm font-mono"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-700 mb-1.5">
                Error Correction Level
              </label>
              <select
                value={errorCorrection}
                onChange={(e) =>
                  setErrorCorrection(e.target.value as "L" | "M" | "Q" | "H")
                }
                className="w-full border border-zinc-300 px-3 py-2 text-sm bg-white"
              >
                <option value="L">L (7%)</option>
                <option value="M">M (15%)</option>
                <option value="Q">Q (25%)</option>
                <option value="H">H (30% — Recommended with Logo)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-700 mb-1.5">
                Quiet Zone Margin ({margin})
              </label>
              <input
                type="range"
                min={0}
                max={6}
                value={margin}
                onChange={(e) => setMargin(Number(e.target.value))}
                className="w-full accent-zinc-950"
              />
            </div>
          </div>

          <div className="pt-3 border-t border-zinc-200 space-y-4">
            <label className="inline-flex items-center gap-2 text-sm cursor-pointer">
              <input
                type="checkbox"
                checked={includeLogo}
                onChange={(e) => setIncludeLogo(e.target.checked)}
                className="h-4 w-4 accent-zinc-950"
              />
              <span>Overlay center logo on QR preview</span>
            </label>

            {includeLogo && (
              <ImageUploader
                label="Center Logo Image"
                value={logoUrl}
                onChange={(url) => setLogoUrl(url)}
                folder="smart-identity/qr"
                aspectClass="h-20 w-20"
              />
            )}
          </div>

          <div className="pt-3 border-t border-zinc-200 flex justify-end">
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 bg-zinc-950 px-4 py-2.5 text-sm font-medium text-white hover:bg-zinc-800 disabled:opacity-50"
            >
              <Save className="w-4 h-4" />
              {saving ? "Saving..." : "Save QR Settings"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
