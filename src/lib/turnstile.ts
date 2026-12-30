/**
 * Cloudflare Turnstile server-side verification.
 * Auto-enforced only when TURNSTILE_SECRET_KEY is configured so forms stay usable before keys are added.
 */
const VERIFY_URL = "https://challenges.cloudflare.com/turnstile/v0/siteverify";

export async function verifyTurnstileToken(
  token: string | undefined | null,
  remoteIp: string
): Promise<{ ok: boolean; skipped?: boolean; error?: string }> {
  const secret = process.env.TURNSTILE_SECRET_KEY?.trim();
  if (!secret) {
    return { ok: true, skipped: true };
  }

  const cleanToken = typeof token === "string" ? token.trim() : "";
  if (!cleanToken) {
    return { ok: false, error: "Please complete the human verification check." };
  }

  try {
    const body = new URLSearchParams({ secret, response: cleanToken });
    if (remoteIp && remoteIp !== "unknown") {
      body.set("remoteip", remoteIp);
    }
    const res = await fetch(VERIFY_URL, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body,
      cache: "no-store",
      signal: AbortSignal.timeout(3000),
    });
    if (!res.ok) {
      return { ok: false, error: "Verification service unavailable. Please retry." };
    }
    const data = (await res.json()) as { success?: boolean };
    if (!data.success) {
      return { ok: false, error: "Verification failed. Please retry the check." };
    }
    return { ok: true };
  } catch {
    return { ok: false, error: "Verification timed out. Please retry." };
  }
}
