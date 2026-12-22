# Testing
**Suites**
- `tests/unit` (`npm test`): pricing/discount math, Chargily signature, request validation, image-signature check, translation key parity, language detection.
- `tests/integration` (`npm run test:integration`): the REAL route handlers (`/api/orders`, `/api/webhooks/chargily`, `/api/admin/orders/[id]`, `/api/orders/[number]/cancel`),
  the real `auth.ts`, `quote.ts` and `orders.ts`, running on an **in-memory fake of Prisma** (`tests/fakes/db.ts`) with fake next-auth/bcrypt/next-server modules.
  They prove application logic (authorization, pricing, delivery fee, coupons, idempotency, webhook handling, order rules). They do **not** prove
  PostgreSQL behaviour (real transactions, row locking, the raw coupon UPDATE, unique indexes), real bcrypt, real Auth.js sessions, or the real Chargily API (it is simulated with a stub `fetch`).
- Not written: Playwright e2e, tests against a real test database, UI/RTL rendering tests.

**What was actually executed (sandbox without network; Vitest could not be installed)**
Both suites were bundled with esbuild and run by a small stand-in runner: **27 unit cases and 76 integration cases passed, 0 failed.**
Three deliberate mutations (signature check disabled, unpaid-confirm rule removed, role check weakened) each made the suite fail; the code was then restored and all 76 passed again.
This is NOT a Vitest run. Run `npm test && npm run test:integration` on a connected machine to confirm; the integration config aliases the same fakes.

**Never executed:** `npm install`, `prisma validate/generate/migrate`, real `tsc` with Next/React/Prisma types, ESLint, `next build`, e2e, any run against PostgreSQL.
(A partial strict type-check with stubbed Next/Prisma/React types found and fixed two real errors; its remaining output was noise from the stubs.)
