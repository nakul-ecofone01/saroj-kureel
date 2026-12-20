import crypto from "node:crypto";

export function generateTicketId(prefix: "GHT" | "APT" | "VOL"): string {
  const year = new Date().getFullYear();
  const random = crypto.randomBytes(3).toString("hex").toUpperCase();
  return `${prefix}-${year}-${random}`;
}
