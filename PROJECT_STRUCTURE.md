# SMART IDENTITY — Project Structure

```text
.
├── prisma/
│   ├── schema.prisma              # Normalized PostgreSQL schema
│   ├── migrations/                # Prisma database migrations
│   └── seed.ts                    # Secure initial admin & sample profile seed
├── public/
│   └── uploads/                   # Local fallback image storage (dev)
├── src/
│   ├── app/
│   │   ├── layout.tsx             # Root layout (English + Bangla fonts, metadata)
│   │   ├── globals.css            # Tailwind CSS + design tokens
│   │   ├── page.tsx               # Public root route (default profile)
│   │   ├── not-found.tsx          # Custom 404 page
│   │   ├── sitemap.ts             # Dynamic sitemap.xml
│   │   ├── robots.ts              # Dynamic robots.txt
│   │   ├── profile/
│   │   │   └── [slug]/
│   │   │       ├── page.tsx       # Public profile Server Component + dynamic SEO
│   │   │       └── loading.tsx    # Profile skeleton state
│   │   ├── q/
│   │   │   └── [slug]/
│   │   │       └── route.ts       # Permanent QR redirect + QR_SCAN logger
│   │   ├── admin/
│   │   │   ├── login/page.tsx     # Admin login page
│   │   │   └── (protected)/       # Authenticated admin layout group
│   │   │       ├── layout.tsx     # Server-side auth check + Sidebar/Topbar shell
│   │   │       ├── dashboard/page.tsx
│   │   │       ├── profile/page.tsx
│   │   │       ├── biography/page.tsx
│   │   │       ├── contacts/page.tsx
│   │   │       ├── social-links/page.tsx
│   │   │       ├── custom-links/page.tsx
│   │   │       ├── gallery/page.tsx
│   │   │       ├── experience/page.tsx
│   │   │       ├── achievements/page.tsx
│   │   │       ├── qr-code/page.tsx
│   │   │       ├── appearance/page.tsx
│   │   │       ├── seo/page.tsx
│   │   │       └── settings/page.tsx
│   │   └── api/
│   │       ├── health/route.ts
│   │       ├── vcard/[slug]/route.ts
│   │       ├── analytics/track/route.ts
│   │       ├── upload/route.ts
│   │       └── qr/[slug]/route.ts
│   ├── actions/                   # Server Actions for admin CRUD & auth
│   │   ├── auth.ts
│   │   ├── profile.ts
│   │   ├── biography.ts
│   │   ├── contacts.ts
│   │   ├── social-links.ts
│   │   ├── custom-links.ts
│   │   ├── gallery.ts
│   │   ├── professional.ts
│   │   ├── qr.ts
│   │   ├── appearance.ts
│   │   ├── seo.ts
│   │   └── settings.ts
│   ├── components/
│   │   ├── ui/                    # Reusable UI primitives (Button, Input, Dialog, Toast, etc.)
│   │   ├── public/                # Public profile presentation components
│   │   │   ├── ProfileView.tsx
│   │   │   ├── ProfileHeader.tsx
│   │   │   ├── BiographySection.tsx
│   │   │   ├── ContactSection.tsx
│   │   │   ├── SocialLinksSection.tsx
│   │   │   ├── CustomLinksSection.tsx
│   │   │   ├── GallerySection.tsx
│   │   │   ├── ProfessionalSection.tsx
│   │   │   ├── ShareModal.tsx
│   │   │   └── ProfileTracker.tsx
│   │   └── admin/                 # Admin dashboard components
│   │       ├── AdminShell.tsx
│   │       ├── Sidebar.tsx
│   │       ├── Topbar.tsx
│   │       ├── ImageUploader.tsx
│   │       ├── ConfirmDialog.tsx
│   │       └── managers/          # Section-specific form/table managers
│   ├── lib/
│   │   ├── db.ts                  # Prisma client singleton
│   │   ├── auth.ts                # Session signing/verification, password hashing, rate limiter
│   │   ├── validations/           # Zod schemas for all forms & APIs
│   │   ├── contact-schemes.ts     # Safe URI builder (tel:, wa.me, mailto:, sms:, t.me, etc.)
│   │   ├── vcard.ts               # RFC-compliant .vcf generator
│   │   ├── qr.ts                  # QR code generation (PNG/SVG)
│   │   ├── analytics.ts           # Privacy-conscious event logging & aggregation
│   │   ├── storage.ts             # Cloudinary + local validated upload handler
│   │   └── utils.ts               # Shared utilities (cn, slugify, formatters)
│   └── types/
│       └── index.ts               # Shared TypeScript interfaces & DTOs
├── middleware.ts                  # Protects /admin/* routes (except /admin/login)
└── .env.example                   # Documented environment variables
```

---

## Component & Layer Principles
1. **Server Components First**: Pages (`page.tsx`) fetch data directly via Prisma on the server and pass typed props to client components only where interactivity (forms, modals, drag/reorder, share, toast, motion) is needed.
2. **Server-Side Authorization**: Every Server Action and Admin API route verifies the authenticated admin session via `requireAdmin()` before mutating or returning private data.
3. **Zero Business Logic in UI**: URI scheme normalization (`tel:`, `https://wa.me/`, `mailto:`, `sms:`, `https://t.me/`), vCard formatting, QR generation, and analytics hashing live in `src/lib/`.
