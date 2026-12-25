export type AdminLang = "en" | "hi";

const MONTHS_EN = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const MONTHS_HI = ["जन", "फ़र", "मार्च", "अप्रैल", "मई", "जून", "जुल", "अग", "सित", "अक्टू", "नव", "दिस"];
const DAYS_EN = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const DAYS_HI = ["रविवार", "सोमवार", "मंगलवार", "बुधवार", "गुरुवार", "शुक्रवार", "शनिवार"];

function asDate(value: string | Date | null | undefined): Date | null {
  if (!value) return null;
  const d = value instanceof Date ? value : new Date(value);
  return Number.isNaN(d.getTime()) ? null : d;
}

function toIstParts(d: Date) {
  const istMs = d.getTime() + 330 * 60 * 1000;
  const shifted = new Date(istMs);
  return {
    year: shifted.getUTCFullYear(),
    month: shifted.getUTCMonth(),
    day: shifted.getUTCDate(),
    weekday: shifted.getUTCDay(),
    hours: shifted.getUTCHours(),
    minutes: shifted.getUTCMinutes(),
  };
}

export function formatShortDate(value: string | Date | null | undefined, lang: AdminLang = "en"): string {
  const d = asDate(value);
  if (!d) return "—";
  const p = toIstParts(d);
  const mon = lang === "hi" ? MONTHS_HI[p.month] : MONTHS_EN[p.month];
  return `${String(p.day).padStart(2, "0")} ${mon} ${p.year}`;
}

export function formatLongDate(value: string | Date | null | undefined, lang: AdminLang = "en"): string {
  const d = asDate(value);
  if (!d) return "—";
  const p = toIstParts(d);
  const mon = lang === "hi" ? MONTHS_HI[p.month] : MONTHS_EN[p.month];
  const dayName = lang === "hi" ? DAYS_HI[p.weekday] : DAYS_EN[p.weekday];
  return `${String(p.day).padStart(2, "0")} ${mon} ${p.year} · ${dayName}`;
}

export function formatDateTime(value: string | Date | null | undefined, lang: AdminLang = "en"): string {
  const d = asDate(value);
  if (!d) return "—";
  const p = toIstParts(d);
  const mon = lang === "hi" ? MONTHS_HI[p.month] : MONTHS_EN[p.month];
  const h12 = p.hours % 12 || 12;
  const ampm = p.hours >= 12 ? (lang === "hi" ? "अप." : "pm") : (lang === "hi" ? "पू." : "am");
  return `${String(p.day).padStart(2, "0")} ${mon} ${p.year}, ${h12}:${String(p.minutes).padStart(2, "0")} ${ampm}`;
}

export function toDateInputValue(value?: string | Date | null): string {
  const d = asDate(value) ?? new Date();
  const p = toIstParts(d);
  return `${p.year}-${String(p.month + 1).padStart(2, "0")}-${String(p.day).padStart(2, "0")}`;
}

export function isSameDayIST(a: string | Date | null | undefined, b: string | Date | null | undefined): boolean {
  const da = asDate(a);
  const db = asDate(b);
  if (!da || !db) return false;
  const pa = toIstParts(da);
  const pb = toIstParts(db);
  return pa.year === pb.year && pa.month === pb.month && pa.day === pb.day;
}

export function leaderInitials(name: string): string {
  const cleaned = name
    .replace(/\b(Smt\.|Shri|Dr\.|Km\.|Hon'ble)\b/gi, "")
    .trim();
  const parts = cleaned.split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "SK";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}
