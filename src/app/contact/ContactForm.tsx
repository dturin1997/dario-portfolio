"use client";

import { siteConfig } from "@/config/site";
import Script from "next/script";
import { useEffect, useRef, useState, type FormEvent } from "react";

type Turnstile = {
  render(element: HTMLElement, options: Record<string, unknown>): string;
  reset(id: string): void;
  remove(id: string): void;
};

function widget() {
  return (window as Window & { turnstile?: Turnstile }).turnstile;
}

const unavailable = "Verification unavailable. Reload the page or use a profile link.";

export function emailDraft(data: FormData) {
  const subject = String(data.get("subject") ?? "").trim();
  const name = String(data.get("name") ?? "").trim();
  const message = String(data.get("message") ?? "").trim();
  const email = String(data.get("email") ?? "").trim();
  if (!subject || !name || !message || !email) return null;
  const body = `${message}\n\n${name}\n${email}`.replace(/\r?\n/g, "\r\n");
  return `mailto:${siteConfig.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function ContactForm({ siteKey }: { siteKey?: string }) {
  const container = useRef<HTMLDivElement>(null);
  const widgetId = useRef<string | null>(null);
  const [ready, setReady] = useState(false);
  const [pending, setPending] = useState(false);
  const [status, setStatus] = useState("");

  useEffect(() => {
    const api = widget();
    if (!siteKey || !ready || !api || !container.current) return;
    const id = api.render(container.current, {
      sitekey: siteKey,
      action: "contact",
      size: "compact",
      theme: "dark",
      "error-callback": () => setStatus(unavailable),
    });
    widgetId.current = id;
    return () => {
      api.remove(id);
      widgetId.current = null;
    };
  }, [ready, siteKey]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    if (!siteKey) {
      const draft = emailDraft(data);
      if (!draft) {
        setStatus("Enter your name, a subject and a message.");
        return;
      }
      setStatus(`Send the draft in your email app. If it didn't open, copy your message and email ${siteConfig.email}.`);
      window.location.href = draft;
      return;
    }
    if (!data.get("cf-turnstile-response")) {
      setStatus("Complete the verification before sending.");
      return;
    }
    setPending(true);
    setStatus("Sending…");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(data)),
      });
      if (response.status === 202) {
        form.reset();
        setStatus("Message accepted for delivery.");
      } else if (response.status === 400) {
        setStatus("Check your email and fill in all fields with more than spaces.");
      } else {
        setStatus("Unable to send. Verify again or use a profile link.");
      }
    } catch {
      setStatus("Could not confirm delivery. Check your connection.");
    } finally {
      setPending(false);
      if (widgetId.current !== null) widget()?.reset(widgetId.current);
    }
  }

  return (
    <form method="post" onSubmit={submit} aria-label="Send a message" className="space-y-4">
      {siteKey && (
        <Script
          src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
          onReady={() => setReady(true)}
          onError={() => setStatus(unavailable)}
        />
      )}
      <h2 className="text-2xl">Send a message</h2>
      {!siteKey && (
        <p className="text-sm text-muted">
          This form opens a draft in your email app. Review it there and press Send.
        </p>
      )}
      <fieldset disabled={pending} className="min-w-0 space-y-4">
        {["name", "email", "subject"].map(name => (
          <label key={name} className="block">
            {name[0].toUpperCase() + name.slice(1)}
            <input
              required name={name} type={name === "email" ? "email" : "text"}
              autoComplete={name === "subject" ? "off" : name}
              maxLength={name === "email" ? 254 : 120}
              className="mt-2 block w-full rounded-lg border border-muted bg-background p-3"
            />
          </label>
        ))}
        <label className="block">
          Message
          <textarea required name="message" maxLength={4000} rows={5}
            className="mt-2 block w-full rounded-lg border border-muted bg-background p-3" />
        </label>
      </fieldset>
      {siteKey && <div ref={container} />}
      <button type="submit" disabled={pending} className="min-h-12 rounded-lg bg-accent-active px-6">
        {siteKey ? "Send message" : "Open email app"}
      </button>
      <p role="status">{status}</p>
    </form>
  );
}
