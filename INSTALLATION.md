# Installation (local)
Requires Node 20.11+ and PostgreSQL 14+.
```bash
cp .env.example .env     # fill values, see ENVIRONMENT.md
npm install              # creates package-lock.json: commit it
npx prisma validate
npm run db:migrate -- --name init   # creates prisma/migrations; commit them
SEED_ADMIN_EMAIL=you@example.com SEED_ADMIN_PASSWORD='long-password' npm run db:seed
npm test && npm run test:integration
npm run dev              # http://localhost:3000, admin at /admin
```
The seed enables delivery only in Algiers. Open `/admin/delivery` to set fees and activate other wilayas.
