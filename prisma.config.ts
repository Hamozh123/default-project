import "dotenv/config";
import { defineConfig } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  datasource: {
    // البديل يسمح بتشغيل `prisma generate` قبل تجهيز قاعدة البيانات.
    url: process.env.DATABASE_URL ?? "postgresql://postgres:postgres@localhost:5432/app",
  },
});
