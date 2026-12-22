# Security notes
Implemented: bcrypt (cost 12) hashing; JWT sessions (7 days) with role/active re-checked from the DB on every protected call;
server-side role checks on `/admin` pages, server actions and admin APIs; Zod validation with unknown keys stripped (no mass assignment);
server-side pricing; webhook HMAC verification; single-use hashed password-reset tokens (1 h); no account enumeration on reset/login timing;
image uploads validated by file signature and size, uploaded server-side; basic security headers; same-origin (Sec-Fetch-Site/Origin) check on cookie-authenticated mutations (admin order API, customer cancel, reviews); cancelled orders free their coupon and idempotency key.
Open risks: no CSP; rate limiting is per-instance memory (use Redis/Upstash on serverless); registration reveals existing emails;
sessions are not revoked after a password reset until expiry; STAFF and ADMIN share order permissions;
Manager/Kitchen/Super-Admin roles are NOT implemented; request-size limits only via Next defaults and the 5 MB server-action cap;
login lock-out (8 attempts/15 min per email) can be abused to lock a known account; dependency audit (`npm audit`) has not been run; upgrade Next.js to the latest 15.x patch.
