# Deployment (Vercel + managed PostgreSQL)
1. Create the database (Neon/Supabase/Vercel Postgres); set `DATABASE_URL`.
2. Commit `package-lock.json` and `prisma/migrations`. 3. Import the repo in Vercel, set variables from ENVIRONMENT.md.
`vercel.json` runs `prisma migrate deploy` before `next build` (with no committed migrations this creates NO tables, so commit them first). 4. Seed once from your machine against the production URL with the admin variables.
5. Configure the Chargily webhook; test in `test` mode first. 6. Add a shared rate limiter before launch.
**Rollback:** redeploy the previous Vercel deployment. Migrations are forward-only: take a backup before each deploy and restore if a migration must be undone.
