import { z } from "zod";

const singleLine = z.string().trim().min(1).max(120).regex(/^[^\r\n]+$/);
const submission = z.object({
  name: singleLine,
  subject: singleLine,
  email: z.email().max(254),
  message: z.string().trim().min(1).max(4000),
  "cf-turnstile-response": z.string().min(1).max(2048),
});

export async function POST(request: Request) {
  const { TURNSTILE_SECRET_KEY, TURNSTILE_HOSTNAME, RESEND_API_KEY, CONTACT_FROM, CONTACT_TO } = process.env;
  if (!TURNSTILE_SECRET_KEY || !TURNSTILE_HOSTNAME || !RESEND_API_KEY || !CONTACT_FROM || !CONTACT_TO) {
    return new Response(null, { status: 503 });
  }
  if (request.headers.get("content-type")?.split(";")[0] !== "application/json") {
    return new Response(null, { status: 415 });
  }
  if (Number(request.headers.get("content-length")) > 32768) {
    return new Response(null, { status: 413 });
  }
  const parsed = submission.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return new Response(null, { status: 400 });

  const data = parsed.data;
  try {
    const verification = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      signal: AbortSignal.timeout(8000),
      body: new URLSearchParams({
        secret: TURNSTILE_SECRET_KEY,
        response: data["cf-turnstile-response"],
      }),
    });
    if (!verification.ok) return new Response(null, { status: 502 });
    const result = await verification.json();
    if (result.success !== true || result.hostname !== TURNSTILE_HOSTNAME || result.action !== "contact") {
      return new Response(null, { status: 403 });
    }
    const sent = await fetch("https://api.resend.com/emails", {
      method: "POST",
      signal: AbortSignal.timeout(10000),
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: CONTACT_FROM,
        to: [CONTACT_TO],
        reply_to: data.email,
        subject: `Portfolio inquiry — ${data.subject}`,
        text: `${data.name} <${data.email}>\n\n${data.message}`,
      }),
    });
    if (sent.ok && (await sent.json()).id) return new Response(null, { status: 202 });
  } catch {
    // Provider responses and contact details must stay private.
  }
  return new Response(null, { status: 502 });
}
