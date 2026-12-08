# SMART IDENTITY — Deployment & Operations Guide

## 1. Prerequisites
- Node.js 20+
- PostgreSQL 15+ (local via `docker-compose.yml` or managed PostgreSQL such as Railway, Neon, Supabase, or RDS)
- Optional: Cloudinary account for cloud image hosting (falls back to `public/uploads/` if omitted)

---

## 2. Environment Variables
Copy `.env.example` to `.env` and configure:

```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/smart_identity?schema=public"
AUTH_SECRET="<64-char-random-hex>"
ANALYTICS_SALT="<32-char-random-hex>"
NEXT_PUBLIC_APP_URL="https://your-domain.com"
ADMIN_SEED_USERNAME="admin"
ADMIN_SEED_PASSWORD="ChangeMe@2026!"
CLOUDINARY_CLOUD_NAME=""
CLOUDINARY_API_KEY=""
CLOUDINARY_API_SECRET=""
```

Generate secrets with:
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

---

## 3. Database Setup & Initial Admin Seed

### Local Development (Docker)
```bash
docker compose up -d
npx prisma migrate dev --name init
npm run db:seed
```

### Production
```bash
npx prisma migrate deploy
npm run db:seed
```

> **Important:** Sign in at `/admin/login` immediately after seeding and change the default password in `/admin/settings`.

---

## 4. Build & Run
```bash
npm ci
npx prisma generate
npm run build
npm start
```

Verify health endpoint:
```bash
curl http://localhost:3000/api/health
```

---

## 5. Database Backup & Restore
### Backup
```bash
pg_dump "$DATABASE_URL" -Fc -f smart_identity_backup.dump
```

### Restore
```bash
pg_restore -d "$DATABASE_URL" --clean --if-exists smart_identity_backup.dump
```
