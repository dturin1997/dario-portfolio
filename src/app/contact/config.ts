// Read only from server components and route handlers. Only siteKey is public.
export function contactConfig() {
  const {
    TURNSTILE_SITE_KEY: siteKey,
    TURNSTILE_SECRET_KEY: secret,
    TURNSTILE_HOSTNAME: hostname,
    RESEND_API_KEY: apiKey,
    CONTACT_FROM: from,
    CONTACT_TO: to,
  } = process.env;
  if (!siteKey?.trim() || !secret?.trim() || !hostname?.trim() ||
      !apiKey?.trim() || !from?.trim() || !to?.trim()) {
    return null;
  }
  return { siteKey, secret, hostname, apiKey, from, to };
}
