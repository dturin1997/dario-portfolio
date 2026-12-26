import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { POST } from "./route";

const provider = vi.fn();
const valid = { success: true, hostname: "example.org", action: "contact" };

beforeEach(() => {
  provider.mockReset();
  vi.stubGlobal("fetch", provider);
  for (const key of ["TURNSTILE_SITE_KEY", "TURNSTILE_SECRET_KEY", "RESEND_API_KEY", "CONTACT_FROM"]) {
    vi.stubEnv(key, "fixture");
  }
  vi.stubEnv("TURNSTILE_HOSTNAME", valid.hostname);
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});

function submit(email = "sender@example.org") {
  return POST(new Request("https://example.org/api/contact", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ to: "other@example.org", email, name: "Test", subject: "Hello", message: "Test", "cf-turnstile-response": "token" }),
  }));
}

test("rejects invalid input and unavailable delivery before calling providers", async () => {
  expect((await submit("bad")).status).toBe(400);
  vi.stubEnv("RESEND_API_KEY", "");
  expect((await submit()).status).toBe(503);
  expect(provider).not.toHaveBeenCalled();
});

test("blocks tokens from a different hostname", async () => {
  provider.mockResolvedValueOnce(Response.json({ ...valid, hostname: "other.example" }));
  expect((await submit()).status).toBe(403);
  expect(provider).toHaveBeenCalledTimes(1);
});

test("requires a provider id before accepting mail", async () => {
  for (const status of [502, 202]) {
    provider.mockResolvedValueOnce(Response.json(valid))
      .mockResolvedValueOnce(Response.json(status === 202 ? { id: "fixture" } : {}));
    expect((await submit()).status).toBe(status);
  }
});

test("the endpoint stays disabled when the widget is unconfigured", async () => {
  vi.stubEnv("TURNSTILE_SITE_KEY", " ");
  expect((await submit()).status).toBe(503);
  expect(provider).not.toHaveBeenCalled();
});

test("limits streamed request bytes even without Content-Length", async () => {
  const chunk = new TextEncoder().encode("é".repeat(8192));
  const cancel = vi.fn();
  const body = new ReadableStream({
    start(controller) {
      for (let i = 0; i < 4; i++) controller.enqueue(chunk);
      controller.close();
    },
    cancel,
  });
  const request = new Request("https://example.org/api/contact", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body,
    duplex: "half",
  } as RequestInit);
  expect((await POST(request)).status).toBe(413);
  expect(cancel).toHaveBeenCalledOnce();
  expect(provider).not.toHaveBeenCalled();
});

test("routes mail only to the portfolio owner with the visitor as reply-to", async () => {
  provider.mockResolvedValueOnce(Response.json(valid))
    .mockResolvedValueOnce(Response.json({ id: "fixture" }));
  expect((await submit()).status).toBe(202);
  expect(JSON.parse(provider.mock.calls[1][1].body)).toMatchObject({
    to: ["dj.turin@hotmail.com"],
    reply_to: "sender@example.org",
  });
});

test.each([
  ["djturin.dev", "contact", 202],
  ["www.djturin.dev", "contact", 202],
  ["www.djturin.dev", "other", 403],
  ["instaverse.djturin.dev", "contact", 403],
  ["www.djturin.dev.example.org", "contact", 403],
])("validates the exact production hostname %s and action %s", async (hostname, action, status) => {
  vi.stubEnv("TURNSTILE_HOSTNAME", "djturin.dev");
  provider.mockResolvedValueOnce(Response.json({ success: true, hostname, action }))
    .mockResolvedValueOnce(Response.json({ id: "fixture" }));
  expect((await submit()).status).toBe(status);
  expect(provider).toHaveBeenCalledTimes(status === 202 ? 2 : 1);
});

test("keeps the production alias out of other configurations", async () => {
  provider.mockResolvedValueOnce(Response.json({ ...valid, hostname: "www.djturin.dev" }));
  expect((await submit()).status).toBe(403);
  expect(provider).toHaveBeenCalledOnce();
});
