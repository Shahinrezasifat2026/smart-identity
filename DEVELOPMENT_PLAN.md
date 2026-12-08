# SMART IDENTITY — Master Development Plan

## 1. Project Overview
**SMART IDENTITY** is a production-quality digital personal profile and QR identity management platform. It provides:
1. **Public Digital Identity Website**: A bespoke, editorial-grade personal portfolio and digital business card accessible via `/profile/[slug]` (and `/` for the primary/default profile) or via a permanent QR code (`/q/[slug]`).
2. **Private Admin Dashboard**: A secure, single-owner (multi-profile ready) administration suite under `/admin/*` for managing every aspect of the profile, biography, contact methods, social/custom links, gallery, professional history, QR styling, appearance, SEO, analytics, and security settings.

---

## 2. Design & Visual Direction
- **Public Profile Aesthetic**: Editorial personal portfolio meets digital business card. Strong typographic hierarchy, asymmetric header/content composition, generous whitespace, monochrome foundation (`#FAFAFA` / `#09090B`) with restrained customizable accent colors, crisp borders, and subtle Framer Motion transitions.
- **Typography (English + Bangla)**:
  - Primary UI & English: `Plus Jakarta Sans` + `Instrument Serif` (editorial display accents)
  - Bangla Support: `Hind Siliguri` / `Noto Sans Bengali` loaded via `next/font/google` with seamless fallback so bilingual profiles render crisply.
- **Admin Dashboard Aesthetic**: Clean, functional SaaS interface with persistent sidebar navigation, top bar with breadcrumbs, quick profile preview link, responsive mobile drawer, clear data tables, inline validation, confirmation dialogs, and toast notifications.
- **Strict Exclusions**: No generic AI-template rounded-card grids, no excessive gradients, no unnecessary glassmorphism, no emoji as UI icons (Lucide React icons exclusively), and no non-functional decorative buttons.

---

## 3. Technology Stack
| Layer | Technology |
| :--- | :--- |
| Framework | Next.js (Latest Stable, App Router, Server Components by default) |
| Language | TypeScript (strict mode) |
| Styling | Tailwind CSS + selective `shadcn/ui` primitives |
| Motion | Framer Motion (subtle, accessible, respects `prefers-reduced-motion`) |
| Database & ORM | PostgreSQL + Prisma ORM |
| Authentication | Secure custom session with `jose` (signed HTTP-only cookies) + `bcryptjs` / Argon2 password hashing + rate limiting |
| Validation & Forms | Zod + React Hook Form |
| Icons | Lucide React |
| QR Generation | `qrcode` (server & client PNG/SVG generation with optional center logo) |
| Contact Export | Custom RFC-compliant vCard 3.0/4.0 `.vcf` generator (iOS, Android, Desktop compatible) |
| Media Storage | Cloudinary (signed/server-validated upload) with local `/public/uploads` fallback for development |

---

## 4. Application Route Architecture

### A. Public Routes (Unauthenticated)
| Route | Purpose |
| :--- | :--- |
| `/` | Renders the default/primary published profile (or a clean landing/fallback if none published) |
| `/profile/[slug]` | Canonical public profile page (metadata, Open Graph, JSON-LD, dynamic theme, full profile sections) |
| `/q/[slug]` | Permanent QR destination: records a deduplicated `QR_SCAN` event server-side and redirects (`307`) to `/profile/[slug]` |
| `/api/vcard/[slug]` | Generates and streams a downloadable `.vcf` file for the profile |
| `/api/analytics/track` | Privacy-conscious endpoint for recording link clicks and page views |
| `/api/health` | Health check endpoint (app + database connectivity) |
| `/sitemap.xml` | Dynamic XML sitemap of indexable public profiles |
| `/robots.txt` | Dynamic robots directives |

### B. Private Admin Routes (Authenticated)
| Route | Purpose |
| :--- | :--- |
| `/admin/login` | Admin sign-in page (rate-limited, no public registration) |
| `/admin/dashboard` | Analytics overview, view/click metrics, recent activity, publication status |
| `/admin/profile` | Core identity fields, slug, photos, verification badge, publication toggle |
| `/admin/biography` | Detailed biography, personal details, languages, interests |
| `/admin/contacts` | Dynamic CRUD + ordering + visibility for phone, WhatsApp, SMS, email, Telegram, Messenger, Maps, URLs |
| `/admin/social-links` | Dynamic CRUD + ordering + visibility for social platforms |
| `/admin/custom-links` | Unlimited custom portfolio/business/document links |
| `/admin/gallery` | Multi-image upload, captions, sorting, visibility, preview, delete |
| `/admin/experience` | Work experience, education, and skills management |
| `/admin/achievements` | Achievements, awards, certifications, organizations, and projects |
| `/admin/qr-code` | Permanent QR preview, customization, PNG/SVG download, print-ready sheet, URL copy |
| `/admin/appearance` | Light/dark mode, accent & background colors, typography, layout variant, button styles, section visibility |
| `/admin/seo` | Meta title, description, OG image, canonical URL, search indexing toggle, social preview |
| `/admin/settings` | General site settings, default profile selection, admin password change, logout |

---

## 5. QR & Analytics Architecture
- **Permanent QR URL**: QR codes encode `<APP_URL>/q/<profile-slug>`. Because the slug-based `/q/[slug]` route is permanent, editing profile details never invalidates printed QR codes.
- **Scan Measurement & Limitations**: Purely static URLs cannot distinguish a camera QR scan from a typed URL. By encoding `/q/[slug]` specifically in generated QR codes, visits through `/q/[slug]` are reliably classified as `QR_SCAN` before redirecting to `/profile/[slug]`.
- **Privacy & Deduplication**: No raw IP addresses or cookies are stored for visitors. A daily rotating SHA-256 hash of `(salt + date + userAgent + ipPrefix)` is used only to prevent rapid duplicate event inflation within a short window.

---

## 6. Phased Development Checklist
- [x] **Phase 1 — Planning**: Architecture, routes, database schema, project structure, and planning docs.
- [ ] **Phase 2 — Foundation**: Next.js, TypeScript, Tailwind CSS, Prisma + PostgreSQL, `.env`, migrations, admin seed.
- [ ] **Phase 3 — Public Website**: Profile header, biography, contact methods (correct URI schemes), social & custom links, gallery, professional sections, vCard `.vcf` download, Web Share / copy link.
- [ ] **Phase 4 — Authentication**: `/admin/login`, password hashing, HTTP-only session, middleware + server-side auth guards, rate limiting, logout, password change.
- [ ] **Phase 5 — Admin Dashboard**: Sidebar/topbar layout, CRUD managers for all profile sections, image uploads, theme manager, SEO manager.
- [ ] **Phase 6 — QR System**: Permanent QR generator, customization, PNG/SVG downloads, print view, `/q/[slug]` redirect.
- [ ] **Phase 7 — Analytics**: Event tracking API, deduplication, real database-backed dashboard metrics & recent activity.
- [ ] **Phase 8 — Testing & Optimization**: CRUD verification, auth checks, responsive checks (360px–1440px+), vCard & QR verification, TypeScript & production build checks.
- [ ] **Phase 9 — Deployment**: Production env docs, build verification, backup & deployment guide.
