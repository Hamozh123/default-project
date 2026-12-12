import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@/generated/prisma/client";

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

/**
 * يعيد عميل Prisma واحداً (Singleton) — يمنع فتح اتصالات جديدة
 * مع كل إعادة تحميل أثناء التطوير.
 */
export function getPrisma(): PrismaClient {
  if (!globalForPrisma.prisma) {
    const connectionString = process.env.DATABASE_URL;

    if (!connectionString) {
      throw new Error("DATABASE_URL غير معرّف. أضف رابط قاعدة البيانات إلى ملف .env");
    }

    const adapter = new PrismaPg({ connectionString });
    globalForPrisma.prisma = new PrismaClient({
      adapter,
      log: ["warn", "error"],
    });
  }

  return globalForPrisma.prisma;
}
