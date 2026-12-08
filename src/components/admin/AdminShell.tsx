"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  User,
  FileText,
  Phone,
  Share2,
  Link2,
  Image as ImageIcon,
  Briefcase,
  Award,
  QrCode,
  Palette,
  Search,
  Settings,
  LogOut,
  ExternalLink,
  Menu,
  X,
  ChevronRight,
} from "lucide-react";
import { logoutAction } from "@/actions/auth";
import { ToastProvider } from "./AdminToast";

interface AdminShellProps {
  adminUsername: string;
  profileSlug: string | null;
  profilePublished: boolean;
  children: React.ReactNode;
}

const NAV_ITEMS = [
  { href: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/profile", label: "Profile", icon: User },
  { href: "/admin/biography", label: "Biography", icon: FileText },
  { href: "/admin/contacts", label: "Contacts", icon: Phone },
  { href: "/admin/social-links", label: "Social Links", icon: Share2 },
  { href: "/admin/custom-links", label: "Custom Links", icon: Link2 },
  { href: "/admin/gallery", label: "Gallery", icon: ImageIcon },
  { href: "/admin/experience", label: "Experience & Edu", icon: Briefcase },
  { href: "/admin/achievements", label: "Achievements", icon: Award },
  { href: "/admin/qr-code", label: "QR Code", icon: QrCode },
  { href: "/admin/appearance", label: "Appearance", icon: Palette },
  { href: "/admin/seo", label: "SEO", icon: Search },
  { href: "/admin/settings", label: "Settings", icon: Settings },
];

export function AdminShell({
  adminUsername,
  profileSlug,
  profilePublished,
  children,
}: AdminShellProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const currentNav =
    NAV_ITEMS.find((item) => pathname.startsWith(item.href)) || NAV_ITEMS[0];

  const SidebarContent = (
    <div className="flex h-full flex-col justify-between bg-white border-r border-zinc-200">
      <div>
        <div className="flex items-center justify-between h-14 px-5 border-b border-zinc-200">
          <Link href="/admin/dashboard" className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 bg-zinc-950 inline-block" />
            <span className="text-xs font-mono font-semibold uppercase tracking-[0.18em] text-zinc-950">
              SMART IDENTITY
            </span>
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            className="lg:hidden p-1 text-zinc-500 hover:text-zinc-950"
            aria-label="Close navigation"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <nav className="p-3 space-y-0.5" aria-label="Admin Navigation">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center gap-2.5 px-3 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "bg-zinc-950 text-white"
                    : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950"
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="border-t border-zinc-200 p-4 space-y-3">
        <div className="flex items-center justify-between text-xs">
          <span className="text-zinc-500">Signed in as</span>
          <span className="font-mono font-medium text-zinc-900">
            {adminUsername}
          </span>
        </div>
        <form action={logoutAction}>
          <button
            type="submit"
            className="w-full flex items-center justify-center gap-2 border border-zinc-300 bg-white px-3 py-2 text-xs font-medium text-zinc-700 hover:bg-zinc-100 transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            Sign Out
          </button>
        </form>
      </div>
    </div>
  );

  return (
    <ToastProvider>
      <div className="min-h-screen bg-zinc-50 text-zinc-950 flex">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:block w-60 shrink-0 sticky top-0 h-screen">
          {SidebarContent}
        </aside>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex">
            <div
              className="fixed inset-0 bg-black/40"
              onClick={() => setMobileOpen(false)}
            />
            <aside className="relative z-10 w-64 h-full">
              {SidebarContent}
            </aside>
          </div>
        )}

        {/* Main Content Column */}
        <div className="flex-1 flex flex-col min-w-0">
          <header className="sticky top-0 z-30 h-14 bg-white border-b border-zinc-200 px-4 sm:px-6 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                className="lg:hidden p-1.5 border border-zinc-200 text-zinc-700 hover:bg-zinc-100"
                aria-label="Open menu"
              >
                <Menu className="w-4 h-4" />
              </button>

              <nav
                aria-label="Breadcrumb"
                className="flex items-center gap-1.5 text-xs text-zinc-500 truncate"
              >
                <span>Admin</span>
                <ChevronRight className="w-3.5 h-3.5 shrink-0" />
                <span className="font-medium text-zinc-950 truncate">
                  {currentNav.label}
                </span>
              </nav>
            </div>

            <div className="flex items-center gap-3">
              <span
                className={`hidden sm:inline-flex items-center gap-1.5 border px-2 py-0.5 text-[11px] font-medium ${
                  profilePublished
                    ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                    : "border-amber-200 bg-amber-50 text-amber-700"
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    profilePublished ? "bg-emerald-500" : "bg-amber-500"
                  }`}
                />
                {profilePublished ? "Published" : "Draft"}
              </span>

              {profileSlug && (
                <Link
                  href={`/profile/${profileSlug}`}
                  target="_blank"
                  className="inline-flex items-center gap-1.5 border border-zinc-300 bg-white px-3 py-1.5 text-xs font-medium text-zinc-800 hover:bg-zinc-100 transition-colors"
                >
                  <span>View Profile</span>
                  <ExternalLink className="w-3 h-3" />
                </Link>
              )}
            </div>
          </header>

          <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-6xl w-full mx-auto">
            {children}
          </main>
        </div>
      </div>
    </ToastProvider>
  );
}
