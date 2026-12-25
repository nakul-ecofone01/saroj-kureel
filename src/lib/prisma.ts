import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as {
  __karyalayaPrisma?: PrismaClient;
};

export const db =
  globalForPrisma.__karyalayaPrisma ??
  new PrismaClient({
    log: process.env.NODE_ENV === "development" ? ["error", "warn"] : ["error"],
  });

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.__karyalayaPrisma = db;
}

export function hasDatabaseConfigured(): boolean {
  return Boolean(process.env.DATABASE_URL && process.env.DATABASE_URL.trim().length > 0);
}
