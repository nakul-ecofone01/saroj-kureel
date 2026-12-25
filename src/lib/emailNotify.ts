import { db, hasDatabaseConfigured } from "@/lib/prisma";

interface IntakeEmailPayload {
  kind: "grievance" | "appointment" | "volunteer";
  ticketNo: string;
  name: string;
  phone: string;
  citizenEmail?: string | null;
  village?: string | null;
  categoryOrScope: string;
  summary: string;
}

async function resolveOfficeEmail(): Promise<string> {
  if (!hasDatabaseConfigured()) return "Office@sarojkreel.com";
  try {
    const row = await db.siteSetting.findUnique({ where: { key: "email" } });
    return row?.value?.trim() || "Office@sarojkreel.com";
  } catch {
    return "Office@sarojkreel.com";
  }
}

export async function sendIntakeEmails(payload: IntakeEmailPayload): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) return false;

  const fromEmail = process.env.RESEND_FROM_EMAIL?.trim() || "Karyalaya Portal <onboarding@resend.dev>";
  const officeEmail = await resolveOfficeEmail();

  const kindTitle =
    payload.kind === "grievance"
      ? "Grievance"
      : payload.kind === "appointment"
        ? "Appointment Request"
        : "Volunteer Registration";

  const officeText = [
    `218 Ghatampur (SC) MLA Office — New ${kindTitle}`,
    `Ticket ID: ${payload.ticketNo}`,
    `Name: ${payload.name}`,
    `Phone: ${payload.phone}`,
    ...(payload.citizenEmail ? [`Email: ${payload.citizenEmail}`] : []),
    ...(payload.village ? [`Area / Village: ${payload.village}`] : []),
    `Category / Scope: ${payload.categoryOrScope}`,
    "",
    "Details:",
    payload.summary,
  ].join("\n");

  try {
    const officeRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [officeEmail],
        ...(payload.citizenEmail ? { reply_to: payload.citizenEmail } : {}),
        subject: `[${payload.ticketNo}] ${kindTitle} — ${payload.name}`,
        text: officeText,
      }),
    });

    if (payload.citizenEmail) {
      await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [payload.citizenEmail],
          subject: `[${payload.ticketNo}] Confirmation — 218 Ghatampur MLA Office`,
          text: [
            `Namaste ${payload.name},`,
            "",
            `Your ${kindTitle.toLowerCase()} has been recorded with Ticket ID: ${payload.ticketNo}.`,
            `Office Helpline: +91 97938 85730 | Email: ${officeEmail}`,
            "",
            "Smt. Saroj Kureel, MLA — 218 Ghatampur (SC), Kanpur Nagar",
          ].join("\n"),
        }),
      });
    }

    return officeRes.ok;
  } catch {
    return false;
  }
}
