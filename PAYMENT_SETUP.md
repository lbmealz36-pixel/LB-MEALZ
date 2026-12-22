# Payments
**Cash on delivery:** order is created with a PENDING payment; ADMIN/STAFF press "cash collected" in `/admin/orders`.
**Chargily Pay (v2):** create keys at https://dev.chargily.com, set `CHARGILY_SECRET_KEY`, keep `CHARGILY_MODE=test`,
and register `https://YOUR_DOMAIN/api/webhooks/chargily` as the webhook.
Rules enforced in code: amounts come from the server; the success URL never marks anything paid; the webhook verifies
the HMAC-SHA256 `signature` header, checks the amount, and is idempotent. A payment arriving after cancellation is recorded as PAID,
the order stays CANCELLED, and the dashboard shows it under "Needs refund".
**Not verified:** no live or test-mode Chargily call has been made. Refunds are not automated; refund in the Chargily dashboard.
A replayed order request (same clientRequestId) returns the existing order without a new payment link.
Test procedure: place a CHARGILY order in test mode, pay with Chargily test data, confirm the webhook flips Payment to PAID and the order to CONFIRMED;
replay the webhook and confirm nothing changes.
