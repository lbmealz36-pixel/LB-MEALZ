# Environment variables
| Variable | Required | Purpose |
|---|---|---|
| `DATABASE_URL` | yes | PostgreSQL connection string |
| `AUTH_SECRET` | yes | Auth.js signing secret (`openssl rand -base64 32`) |
| `AUTH_TRUST_HOST` | non-Vercel hosts | set `true` |
| `APP_URL` | yes | Public URL; used for Chargily redirects/webhook and reset links |
| `CHARGILY_SECRET_KEY`, `CHARGILY_MODE` | for online payment | `test` until verified, then `live` |
| `CLOUDINARY_CLOUD_NAME/API_KEY/API_SECRET` | for image upload | Product images (server-side signed upload) |
| `RESEND_API_KEY`, `EMAIL_FROM` | for email | Password reset and status emails. Unset = no email is sent |
| `SEED_ADMIN_EMAIL`, `SEED_ADMIN_PASSWORD` | seed only | First administrator (password ≥ 10 chars) |
Never commit `.env`. Secrets are read only on the server.
