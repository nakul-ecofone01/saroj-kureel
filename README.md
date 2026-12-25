# Smt. Saroj Kureel — Official Portfolio & Constituency Portal

Bilingual (`hi` default + `en`) Next.js App Router portal for **Smt. Saroj Kureel**, Member of Legislative Assembly (MLA), **218 Ghatampur (SC), Kanpur Nagar, Uttar Pradesh** — **Apna Dal (Sonelal)**.

## Run Locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint     # ESLint
npm run build    # Production build
npm run start    # Production server
```

## Live CMS & Karyalaya Admin Panel (`/admin`)

The portal includes the **Karyalaya** office panel (`/admin`) backed by **PostgreSQL + Prisma**:

```bash
cp .env.example .env       # Set DATABASE_URL (Supabase / Neon) and a strong SESSION_SECRET
npx prisma db push         # Create Postgres tables
npm run seed               # Seed News, Grievances, Leaders, Gallery, Appointments, Volunteers & Settings
npm run dev                # Portal: http://localhost:3000 | Admin: http://localhost:3000/admin
```

> **Production Security:** Set `DATABASE_URL` and a 32+ byte `SESSION_SECRET` in Vercel Environment Variables, override `ADMIN_EMAIL` / `ADMIN_PASSWORD` before seeding (or update the admin password immediately after first login), and keep `.env` out of Git.

## Pre-Launch Checklist (Replace Draft Placeholders)

1. **Office Contact & Social URLs (`src/data/site.ts`):** Update phone, WhatsApp number, email, Ghatampur office address, and verified Facebook / X / Instagram / YouTube links.
2. **Draft Photo Captions (`src/data/gallery.ts`):** Verify items marked `needsCaptionVerification: true` (`with-cm-yogi`, `vidhan-sabha-dialogue`, `with-senior-nda-leader`).
3. **News & Development Works (`src/data/news.ts`):** Replace sample dates/entries with official MLA office press releases and block-wise completed works.
4. **Live Form Backend (optional):** `src/app/api/{grievance,appointment,volunteer}/route.ts` currently validate with Zod, enforce rate limiting + origin checks + honeypot, and return a Ticket ID in demo mode until `DATABASE_URL` / `RESEND_API_KEY` / Cloudflare Turnstile are connected.

## Brand Assets & Security

- Exact brand palette sampled from the provided Apna Dal (Sonelal) emblem: `#FE7600` (Saffron), `#B84E00` (accessible white-text Saffron button fill), `#1A1053` (Deep Royal Navy), `#0F0936` (Midnight Navy).
- All 14 source images from the parent `pol_party/` folder remain untouched; optimized, EXIF-stripped WebP versions live in `public/images/`.
- Security headers (CSP, HSTS, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`) are configured in `next.config.ts`.
