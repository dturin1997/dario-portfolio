import { siteConfig } from "@/config/site";
import { formatInquiry } from "./email";
import { contactConfig } from "../../contact/config";
import { z } from "zod";

const singleLine = z.string().trim().min(1).max(120).regex(/^[^\r\n]+$/);
const submission = z.object({
  name: singleLine,
  subject: singleLine,
  email: z.email().max(254),
  message: z.string().trim().min(1).max(4000),
  "cf-turnstile-response": z.string().min(1).max(2048),
});

const maxBodyBytes = 32 * 1024;

// Content-Length can be absent on streamed requests. Enforce the limit
// while reading so an oversized body is never buffered or parsed in full.
async function readSubmission(request: Request) {
  if (Number(request.headers.get("content-length")) > maxBodyBytes) {
    return new Response(null, { status: 413 });
  }
  const reader = request.body?.getReader();
  if (!reader) return new Response(null, { status: 400 });

  const decoder = new TextDecoder("utf-8", { fatal: true });
  let bytes = 0;
  let body = "";
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > maxBodyBytes) {
        void reader.cancel().catch(() => {});
        return new Response(null, { status: 413 });
      }
      body += decoder.decode(value, { stream: true });
    }
    const result = submission.safeParse(JSON.parse(body + decoder.decode()));
    if (result.success) return result.data;
  } catch {
    // Invalid UTF-8, malformed JSON and interrupted streams are bad requests.
  } finally {
    reader.releaseLock();
  }
  return new Response(null, { status: 400 });
}

// Both public portfolio domains serve the form. Never trust arbitrary subdomains
// or derive the allowed hosts from a request header.
const productionHost = new URL(siteConfig.url).hostname;

function matchesWidgetHost(host: unknown, configured: string) {
  return host === configured ||
    (configured === productionHost && host === `www.${productionHost}`);
}

export async function POST(request: Request) {
  const config = contactConfig();
  if (!config) return new Response(null, { status: 503 });
  if (request.headers.get("content-type")?.split(";")[0] !== "application/json") {
    return new Response(null, { status: 415 });
  }
  const data = await readSubmission(request);
  if (data instanceof Response) return data;
  try {
    const verification = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      signal: AbortSignal.timeout(8000),
      body: new URLSearchParams({
        secret: config.secret,
        response: data["cf-turnstile-response"],
      }),
    });
    if (!verification.ok) return new Response(null, { status: 502 });
    const result = await verification.json();
    if (result.success !== true || !matchesWidgetHost(result.hostname, config.hostname) || result.action !== "contact") {
      return new Response(null, { status: 403 });
    }
    const sent = await fetch("https://api.resend.com/emails", {
      method: "POST",
      signal: AbortSignal.timeout(10000),
      headers: { Authorization: `Bearer ${config.apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: config.from,
        to: [config.to],
        ...formatInquiry(data),
      }),
    });
    if (sent.ok && (await sent.json()).id) return new Response(null, { status: 202 });
  } catch {
    // Provider responses and contact details must stay private.
  }
  return new Response(null, { status: 502 });
}
