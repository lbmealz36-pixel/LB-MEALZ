# Database
PostgreSQL via Prisma. Prices are integer DZD. Order items snapshot name, option and price at purchase time.
Payment state lives only in `Payment`; `Order.status` is the fulfilment state. Both change together inside transactions.
Key integrity rules: unique `DeliveryZone.scopeKey`; unique `Order.clientRequestId` (idempotent checkout); coupon usage is
incremented with a conditional SQL UPDATE; cancelling an unpaid order releases its coupon (`cancelOrder`).
**Migrations:** none are committed yet (they need a live database). Run `npm run db:migrate -- --name init` once, review the SQL, commit it.
Production: `npm run db:deploy` (`prisma migrate deploy`). Never run `migrate reset` against production.
**Locations:** 58 wilayas are seeded; only 8 Algiers communes. The full official commune list (~1,541) is NOT included:
import it from an official source and validate counts per wilaya before activating delivery there.
**Backup:** enable provider point-in-time recovery or schedule `pg_dump -Fc "$DATABASE_URL" > lb-$(date +%F).dump`;
test restores with `pg_restore --clean --if-exists -d <target> file.dump`.
