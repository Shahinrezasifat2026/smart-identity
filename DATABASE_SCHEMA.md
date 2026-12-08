# SMART IDENTITY — Database Schema Design

The database uses **PostgreSQL** managed via **Prisma ORM**. All profile-related entities are normalized and linked to `Profile` via foreign keys with `onDelete: Cascade` so the platform supports multiple profiles cleanly.

---

## Entity Relationship Overview

```text
Admin (1) ──────────< Profile (N)
                         │
                         ├── (1:1) Biography
                         ├── (1:1) QRConfiguration
                         ├── (1:1) ThemeSetting
                         ├── (1:1) SeoSetting
                         ├── (1:N) ContactMethod
                         ├── (1:N) SocialLink
                         ├── (1:N) CustomLink
                         ├── (1:N) GalleryImage
                         ├── (1:N) Experience
                         ├── (1:N) Education
                         ├── (1:N) Achievement
                         ├── (1:N) Skill
                         ├── (1:N) ProfileAnalytics
                         └── (1:N) LinkAnalytics

SiteSetting (Singleton configuration)
```

---

## Models Specification

### 1. `Admin`
Stores private administrator credentials. Never exposed to public endpoints.
- `id`: `String` (`@id @default(cuid())`)
- `username`: `String` (`@unique`)
- `passwordHash`: `String`
- `displayName`: `String?`
- `lastLoginAt`: `DateTime?`
- `createdAt`, `updatedAt`: `DateTime`

### 2. `Profile`
Core identity record for a public profile.
- `id`: `String` (`@id @default(cuid())`)
- `adminId`: `String` (FK -> `Admin.id`)
- `slug`: `String` (`@unique`)
- `fullName`: `String`
- `professionalTitle`: `String`
- `designation`: `String?`
- `organization`: `String?`
- `shortIntro`: `String?`
- `profilePhotoUrl`: `String?`
- `coverPhotoUrl`: `String?`
- `isVerified`: `Boolean` (`@default(false)`)
- `isPublished`: `Boolean` (`@default(true)`)
- `isDefault`: `Boolean` (`@default(false)`)
- `primaryPhone`: `String?` (used for vCard fallback & quick display)
- `primaryEmail`: `String?`
- `websiteUrl`: `String?`
- `location`: `String?`
- `createdAt`, `updatedAt`: `DateTime`
- **Indexes**: `@@index([slug])`, `@@index([isDefault, isPublished])`

### 3. `Biography`
Extended personal and professional biography (1:1 with `Profile`).
- `id`: `String` (`@id @default(cuid())`)
- `profileId`: `String` (`@unique`, FK -> `Profile.id`)
- `fullName`: `String?`
- `nickname`: `String?`
- `professionalTitle`: `String?`
- `shortBio`: `String?`
- `detailedBio`: `String?` (`@db.Text`)
- `dateOfBirth`: `String?` (optional, hidden if empty)
- `currentAddress`: `String?`
- `permanentAddress`: `String?`
- `nationality`: `String?`
- `languages`: `String[]`
- `educationSummary`: `String?`
- `profession`: `String?`
- `organization`: `String?`
- `designation`: `String?`
- `interests`: `String[]`
- `updatedAt`: `DateTime`

### 4. `ContactMethod`
Dynamic contact actions with proper URI scheme support.
- `id`: `String` (`@id @default(cuid())`)
- `profileId`: `String` (FK -> `Profile.id`)
- `type`: `ContactType` enum (`PHONE`, `WHATSAPP`, `SMS`, `EMAIL`, `TELEGRAM`, `MESSENGER`, `WEBSITE`, `MAPS`, `CUSTOM_URL`, `OTHER`)
- `title`: `String` (custom button label)
- `value`: `String` (phone number, email, handle, or URL)
- `customUrl`: `String?` (optional override)
- `icon`: `String` (Lucide icon key)
- `isVisible`: `Boolean` (`@default(true)`)
- `sortOrder`: `Int` (`@default(0)`)
- `createdAt`, `updatedAt`: `DateTime`
- **Indexes**: `@@index([profileId, sortOrder])`

### 5. `SocialLink`
Dynamic social media links.
- `id`: `String` (`@id @default(cuid())`)
- `profileId`: `String` (FK -> `Profile.id`)
- `platform`: `String` (Facebook, Instagram, YouTube, LinkedIn, TikTok, X, Threads, Pinterest, GitHub, Website, or Custom)
- `url`: `String`
- `icon`: `String`
- `isVisible`: `Boolean` (`@default(true)`)
- `sortOrder`: `Int` (`@default(0)`)
- `createdAt`, `updatedAt`: `DateTime`
- **Indexes**: `@@index([profileId, sortOrder])`

### 6. `CustomLink`
Unlimited portfolio, business, store, or document links.
- `id`: `String` (`@id @default(cuid())`)
- `profileId`: `String` (FK -> `Profile.id`)
- `title`: `String`
- `subtitle`: `String?`
- `url`: `String`
- `icon`: `String?`
- `isVisible`: `Boolean` (`@default(true)`)
- `sortOrder`: `Int` (`@default(0)`)
- `createdAt`, `updatedAt`: `DateTime`
- **Indexes**: `@@index([profileId, sortOrder])`

### 7. `GalleryImage`
Image metadata (stored in Cloudinary or local storage, never binary in DB).
- `id`: `String` (`@id @default(cuid())`)
- `profileId`: `String` (FK -> `Profile.id`)
- `title`: `String`
- `caption`: `String?`
- `url`: `String`
- `publicId`: `String?`
- `width`: `Int?`
- `height`: `Int?`
- `isVisible`: `Boolean` (`@default(true)`)
- `sortOrder`: `Int` (`@default(0)`)
- `createdAt`, `updatedAt`: `DateTime`
- **Indexes**: `@@index([profileId, sortOrder])`

### 8. `Experience`
Work history entries.
- `id`: `String` (`@id @default(cuid())`)
- `profileId`: `String` (FK -> `Profile.id`)
- `company`: `String`
- `role`: `String`
- `location`: `String?`
- `startDate`: `String`
- `endDate`: `String?`
- `isCurrent`: `Boolean` (`@default(false)`)
- `description`: `String?` (`@db.Text`)
- `isVisible`: `Boolean` (`@default(true)`)
- `sortOrder`: `Int` (`@default(0)`)
- `createdAt`, `updatedAt`: `DateTime`

### 9. `Education`
Academic credentials.
- `id`: `String` (`@id @default(cuid())`)
- `profileId`: `String` (FK -> `Profile.id`)
- `institution`: `String`
- `degree`: `String`
- `fieldOfStudy`: `String?`
- `startYear`: `String?`
- `endYear`: `String?`
- `description`: `String?` (`@db.Text`)
- `isVisible`: `Boolean` (`@default(true)`)
- `sortOrder`: `Int` (`@default(0)`)
- `createdAt`, `updatedAt`: `DateTime`

### 10. `Achievement`
Achievements, awards, certifications, organizations, and projects.
- `id`: `String` (`@id @default(cuid())`)
- `profileId`: `String` (FK -> `Profile.id`)
- `category`: `AchievementCategory` enum (`ACHIEVEMENT`, `AWARD`, `CERTIFICATION`, `ORGANIZATION`, `PROJECT`)
- `title`: `String`
- `issuer`: `String?`
- `year`: `String?`
- `url`: `String?`
- `description`: `String?` (`@db.Text`)
- `isVisible`: `Boolean` (`@default(true)`)
- `sortOrder`: `Int` (`@default(0)`)
- `createdAt`, `updatedAt`: `DateTime`

### 11. `Skill`
Skills and competencies.
- `id`: `String` (`@id @default(cuid())`)
- `profileId`: `String` (FK -> `Profile.id`)
- `name`: `String`
- `category`: `String?`
- `proficiency`: `Int?` (1–100, optional)
- `isVisible`: `Boolean` (`@default(true)`)
- `sortOrder`: `Int` (`@default(0)`)
- `createdAt`, `updatedAt`: `DateTime`

### 12. `QRConfiguration`
Per-profile QR visual settings (1:1 with `Profile`).
- `id`: `String` (`@id @default(cuid())`)
- `profileId`: `String` (`@unique`, FK -> `Profile.id`)
- `foregroundColor`: `String` (`@default("#09090B")`)
- `backgroundColor`: `String` (`@default("#FFFFFF")`)
- `errorCorrection`: `String` (`@default("H")`)
- `margin`: `Int` (`@default(2)`)
- `includeLogo`: `Boolean` (`@default(false)`)
- `logoUrl`: `String?`
- `updatedAt`: `DateTime`

### 13. `ThemeSetting`
Per-profile appearance settings (1:1 with `Profile`).
- `id`: `String` (`@id @default(cuid())`)
- `profileId`: `String` (`@unique`, FK -> `Profile.id`)
- `mode`: `ThemeMode` enum (`LIGHT`, `DARK`, `SYSTEM`)
- `accentColor`: `String` (`@default("#18181B")`)
- `backgroundColor`: `String` (`@default("#FAFAFA")`)
- `typography`: `String` (`@default("editorial")`) (`editorial` | `modern` | `classic`)
- `layoutVariant`: `String` (`@default("asymmetric")`) (`asymmetric` | `centered` | `compact`)
- `buttonStyle`: `String` (`@default("sharp")`) (`sharp` | `soft` | `pill`)
- `sectionVisibility`: `Json` (controls visibility of biography, contacts, social, customLinks, gallery, experience, education, achievements, skills)
- `updatedAt`: `DateTime`

### 14. `SeoSetting`
Per-profile SEO metadata (1:1 with `Profile`).
- `id`: `String` (`@id @default(cuid())`)
- `profileId`: `String` (`@unique`, FK -> `Profile.id`)
- `metaTitle`: `String?`
- `metaDescription`: `String?`
- `ogImageUrl`: `String?`
- `canonicalUrl`: `String?`
- `allowIndexing`: `Boolean` (`@default(true)`)
- `updatedAt`: `DateTime`

### 15. `ProfileAnalytics`
Privacy-conscious page view & QR scan events.
- `id`: `String` (`@id @default(cuid())`)
- `profileId`: `String` (FK -> `Profile.id`)
- `eventType`: `ProfileEventType` enum (`PAGE_VIEW`, `QR_SCAN`)
- `deviceCategory`: `String` (`mobile` | `tablet` | `desktop` | `unknown`)
- `referrer`: `String?`
- `visitorHash`: `String` (non-PII daily rotating hash for deduplication)
- `createdAt`: `DateTime` (`@default(now())`)
- **Indexes**: `@@index([profileId, eventType, createdAt])`, `@@index([profileId, visitorHash, eventType, createdAt])`

### 16. `LinkAnalytics`
Privacy-conscious click events for contacts, social links, custom links, vCard, and share.
- `id`: `String` (`@id @default(cuid())`)
- `profileId`: `String` (FK -> `Profile.id`)
- `targetType`: `LinkTargetType` enum (`CONTACT`, `SOCIAL`, `CUSTOM`, `VCARD`, `SHARE`)
- `targetId`: `String?`
- `targetSubtype`: `String?` (e.g., `WHATSAPP`, `PHONE`, `EMAIL`)
- `label`: `String`
- `deviceCategory`: `String`
- `referrer`: `String?`
- `visitorHash`: `String`
- `createdAt`: `DateTime` (`@default(now())`)
- **Indexes**: `@@index([profileId, targetType, createdAt])`

### 17. `SiteSetting`
Global platform settings.
- `id`: `String` (`@id @default("default")`)
- `siteName`: `String` (`@default("SMART IDENTITY")`)
- `defaultProfileSlug`: `String?`
- `analyticsEnabled`: `Boolean` (`@default(true)`)
- `updatedAt`: `DateTime`
