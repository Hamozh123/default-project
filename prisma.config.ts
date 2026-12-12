import "dotenv/config";
import { defineConfig } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  datasource: {
    // أوامر Prisma تستخدم الاتصال المباشر، والتطبيق يستخدم الاتصال المُجمَّع.
    url: process.env.DIRECT_URL ?? process.env.DATABASE_URL ?? "",
  },
});
