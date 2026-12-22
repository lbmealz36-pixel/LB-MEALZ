import { defineConfig } from "vitest/config";
import path from "node:path";
const r = (p: string) => path.resolve(__dirname, p);
// Integration tests run the REAL route handlers and libs against an in-memory fake of Prisma (tests/fakes/db.ts).
// They verify application logic, not PostgreSQL behaviour. Order matters: specific aliases first.
export default defineConfig({
  test: { include: ["tests/integration/**/*.test.ts"], fileParallelism: false },
  resolve: { alias: [
    { find: "@/lib/db", replacement: r("tests/fakes/db.ts") },
    { find: "@prisma/client", replacement: r("tests/fakes/prisma-client.ts") },
    { find: "next/server", replacement: r("tests/fakes/next-server.ts") },
    { find: "next-auth/providers/credentials", replacement: r("tests/fakes/credentials.ts") },
    { find: "next-auth", replacement: r("tests/fakes/next-auth.ts") },
    { find: "bcryptjs", replacement: r("tests/fakes/bcryptjs.ts") },
    { find: /^@\//, replacement: r("src") + "/" },
  ] },
});
