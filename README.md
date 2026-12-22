# LB Mealz — restaurant ordering platform

Next.js 15 (App Router) · TypeScript strict · Tailwind · PostgreSQL · Prisma · Auth.js · Zod · Chargily Pay · Cloudinary · Resend.

Docs: INSTALLATION · ENVIRONMENT · DATABASE · PAYMENT_SETUP · SECURITY · TESTING · DEPLOYMENT (all `.md` in this folder).

## Status: NOT production-ready
Written and logic-tested in an offline sandbox. `npm install`, Prisma, ESLint, the real Next.js type-check and `next build` have
**never been run**, no migrations or lockfile exist, and nothing has run against PostgreSQL or the real Chargily/Cloudinary/Resend APIs.
See TESTING.md for exactly what was executed.

## What exists (code written; behaviour below marked "tested" was exercised only against an in-memory fake database)
**Customer:** Arabic (default, RTL) / English (LTR) with detection, switcher and saved choice; home, menu (search, category, sort,
pagination), product page with options/extras/notes, persistent cart, checkout with live server-calculated quote, guest or registered
checkout, COD or Chargily, order tracking by secret link, order history, reorder, cancel (only while PENDING and unpaid),
registration, login, password reset by email, verified-purchase review API.
**Server rules (tested against the fake DB):** prices, options, delivery fee (commune override → wilaya default), minimum order and
coupons are computed on the server; client totals/roles/user ids are ignored; atomic coupon limits; per-customer limits (user or phone);
idempotent checkout key; webhook signature, amount check, idempotency, paid-after-cancel recording; admin order rules (status flow,
no manual confirm of unpaid online orders, no cancel of paid online orders without refund, COD cash collection, driver assignment);
role re-checked from the DB on every protected call; same-origin check on cookie-authenticated mutations.
**Admin (`/admin`, English only):** dashboard totals, orders (search/filter/status/cash/driver), products (create, price, active, stock,
featured, Cloudinary image upload/replace/remove), category create, delivery zones for 58 wilayas + commune overrides, coupons.
Admin changes to products, categories, zones and coupons are written to `AuditLog`.

## Not implemented
Manager/Kitchen/Super-Admin roles (only CUSTOMER, ADMIN, STAFF, DELIVERY; STAFF and ADMIN share order permissions) · French ·
customer/staff management screens · restaurant settings and opening-hours editor (hours are stored but not enforced) · category
edit/reorder · product option/gallery editor · profile, password-change and address screens · favorites and review forms ·
email verification · automated refunds · push notifications · full commune dataset (only 8 Algiers communes) · CSP header ·
distributed rate limiting (per-instance memory) · Playwright e2e tests · Arabic admin UI.

## Known limitations
A replayed Chargily checkout request returns the existing order without a payment link (the customer must use the link from the first response or the order page);
registration reveals whether an email exists; sessions survive a password reset until they expire; a login lock-out can be triggered against a known email;
`prisma migrate deploy` with no committed migrations leaves an empty database, so commit migrations before deploying.

## Quick start
See INSTALLATION.md. Short version: `cp .env.example .env` → `npm install` → `npm run db:migrate -- --name init` → seed with
`SEED_ADMIN_EMAIL`/`SEED_ADMIN_PASSWORD` → `npm run dev`. Configure delivery fees at `/admin/delivery` (only Algiers is active after seeding).

## Checks
```bash
npm run typecheck && npm run lint && npm test && npm run test:integration && npm run build
```
