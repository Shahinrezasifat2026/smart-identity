import Link from "next/link";
import {
  Eye,
  QrCode,
  MousePointerClick,
  Download,
  Phone,
  Mail,
  MessageCircle,
  Share2,
  ArrowUpRight,
} from "lucide-react";
import { requireAdmin } from "@/lib/auth";
import { getAdminPrimaryProfile } from "@/lib/profile-data";
import { getAnalyticsSummary } from "@/lib/analytics";
import { getBaseUrl, formatDate } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const admin = await requireAdmin();
  const profile = await getAdminPrimaryProfile(admin.id);

  if (!profile) {
    return (
      <div className="border border-zinc-200 bg-white p-8">
        <h1 className="text-xl font-semibold">No Profile Found</h1>
        <p className="mt-2 text-sm text-zinc-600">
          Run the database seed script to initialize your primary profile.
        </p>
      </div>
    );
  }

  const stats = await getAnalyticsSummary(profile.id);
  const publicUrl = `${getBaseUrl()}/profile/${profile.slug}`;
  const qrUrl = `${getBaseUrl()}/q/${profile.slug}`;

  const primaryMetrics = [
    { label: "Total Profile Views", value: stats.totalViews, icon: Eye },
    { label: "QR Code Scans", value: stats.qrScans, icon: QrCode },
    { label: "Contact Clicks", value: stats.totalContactClicks, icon: MousePointerClick },
    { label: "vCard Saves", value: stats.vcardDownloads, icon: Download },
  ];

  const channelBreakdown = [
    { label: "WhatsApp Clicks", value: stats.whatsappClicks, icon: MessageCircle },
    { label: "Phone Clicks", value: stats.phoneClicks, icon: Phone },
    { label: "Email Clicks", value: stats.emailClicks, icon: Mail },
    { label: "Social Link Clicks", value: stats.socialClicks, icon: Share2 },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-zinc-200 pb-6">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-zinc-950">
            Overview
          </h1>
          <p className="mt-1 text-sm text-zinc-600">
            Real-time analytics and identity status for{" "}
            <span className="font-medium text-zinc-900">{profile.fullName}</span>.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            href="/admin/qr-code"
            className="inline-flex items-center gap-2 border border-zinc-300 bg-white px-3.5 py-2 text-xs font-medium text-zinc-800 hover:bg-zinc-100"
          >
            <QrCode className="w-3.5 h-3.5" />
            Manage QR
          </Link>
          <Link
            href="/admin/profile"
            className="inline-flex items-center gap-2 bg-zinc-950 px-3.5 py-2 text-xs font-medium text-white hover:bg-zinc-800"
          >
            Edit Profile
          </Link>
        </div>
      </div>

      {/* Primary KPI Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {primaryMetrics.map((m) => {
          const Icon = m.icon;
          return (
            <div
              key={m.label}
              className="border border-zinc-200 bg-white p-5 flex items-start justify-between"
            >
              <div>
                <p className="text-xs font-medium text-zinc-500">{m.label}</p>
                <p className="mt-2 text-3xl font-semibold tracking-tight text-zinc-950 font-mono">
                  {m.value}
                </p>
              </div>
              <div className="p-2 border border-zinc-200 bg-zinc-50 text-zinc-700">
                <Icon className="w-4 h-4" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Channel Breakdown */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {channelBreakdown.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.label}
              className="border border-zinc-200 bg-white px-4 py-3.5 flex items-center justify-between"
            >
              <div>
                <p className="text-[11px] font-medium text-zinc-500 uppercase tracking-wider">
                  {item.label}
                </p>
                <p className="mt-1 text-xl font-semibold font-mono text-zinc-900">
                  {item.value}
                </p>
              </div>
              <Icon className="w-4 h-4 text-zinc-400" />
            </div>
          );
        })}
      </div>

      {/* Two-Column Status + Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Identity & QR Summary */}
        <div className="lg:col-span-5 border border-zinc-200 bg-white p-6 space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-zinc-950">
              Identity Endpoints
            </h2>
            <span
              className={`border px-2 py-0.5 text-[11px] font-medium ${
                profile.isPublished
                  ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                  : "border-amber-200 bg-amber-50 text-amber-700"
              }`}
            >
              {profile.isPublished ? "Live & Public" : "Unpublished"}
            </span>
          </div>

          <div className="space-y-3 text-xs">
            <div className="border border-zinc-200 bg-zinc-50 p-3">
              <p className="text-zinc-500 uppercase tracking-wider text-[10px] font-medium">
                Public Profile URL
              </p>
              <a
                href={publicUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 flex items-center justify-between font-mono text-zinc-900 hover:underline"
              >
                <span className="truncate">{publicUrl}</span>
                <ArrowUpRight className="w-3.5 h-3.5 shrink-0 ml-2" />
              </a>
            </div>

            <div className="border border-zinc-200 bg-zinc-50 p-3">
              <p className="text-zinc-500 uppercase tracking-wider text-[10px] font-medium">
                Permanent QR Redirect URL
              </p>
              <p className="mt-1 font-mono text-zinc-900 truncate">{qrUrl}</p>
            </div>
          </div>

          <p className="text-xs text-zinc-500 leading-relaxed">
            <strong>Measurement note:</strong> Raw camera QR scans cannot be
            distinguished from typed URLs on static links. Generated QR codes
            point to <code className="font-mono">/q/{profile.slug}</code>, which
            logs a deduplicated scan event before redirecting to your profile.
          </p>
        </div>

        {/* Recent Activity */}
        <div className="lg:col-span-7 border border-zinc-200 bg-white p-6">
          <h2 className="text-sm font-semibold text-zinc-950 mb-4">
            Recent Activity
          </h2>

          {stats.recentEvents.length === 0 ? (
            <div className="border border-dashed border-zinc-200 p-8 text-center">
              <p className="text-sm text-zinc-500">
                No visitor events recorded yet.
              </p>
              <p className="mt-1 text-xs text-zinc-400">
                Views, QR scans, and link clicks will appear here in real time.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-zinc-200 text-zinc-500">
                    <th className="pb-2.5 font-medium">Event</th>
                    <th className="pb-2.5 font-medium">Device</th>
                    <th className="pb-2.5 font-medium text-right">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100">
                  {stats.recentEvents.map((ev) => (
                    <tr key={`${ev.kind}-${ev.id}`}>
                      <td className="py-2.5 font-medium text-zinc-900">
                        {ev.label}
                      </td>
                      <td className="py-2.5 capitalize text-zinc-500">
                        {ev.deviceCategory}
                      </td>
                      <td className="py-2.5 text-right font-mono text-zinc-500">
                        {formatDate(ev.createdAt)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
