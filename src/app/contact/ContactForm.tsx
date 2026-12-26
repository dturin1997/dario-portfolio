"use client";

import { labels } from "./labels";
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

export function ContactForm({ siteKey, language = "en" }: { siteKey?: string; language?: keyof typeof labels }) {
  const copy = labels[language];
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
      language,
      "error-callback": () => setStatus(copy.unavailable),
    });
    widgetId.current = id;
    return () => {
      api.remove(id);
      widgetId.current = null;
    };
  }, [ready, siteKey, language, copy]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    if (!siteKey) return;
    if (!data.get("cf-turnstile-response")) {
      setStatus(copy.verify);
      return;
    }
    setPending(true);
    setStatus(copy.sending);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(data)),
      });
      if (response.status === 202) {
        form.reset();
        setStatus(copy.success);
      } else if (response.status === 400) {
        setStatus(copy.invalid);
      } else {
        setStatus(response.status === 403
          ? copy.failed
          : copy.error);
      }
    } catch {
      setStatus(copy.network);
    } finally {
      setPending(false);
      if (widgetId.current !== null) widget()?.reset(widgetId.current);
    }
  }

  return (
    <form method="post" onSubmit={submit} aria-label={copy.heading} className="space-y-4">
      {siteKey && (
        <Script
          src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
          onReady={() => setReady(true)}
          onError={() => setStatus(copy.unavailable)}
        />
      )}
      <h2 className="text-2xl">{copy.heading}</h2>
      {!siteKey && (
        <p className="text-sm text-muted">
          {copy.disabled}
        </p>
      )}
      <fieldset disabled={pending || !siteKey} className="min-w-0 space-y-4">
        {(["name", "email", "subject"] as const).map(name => (
          <label key={name} className="block">
            {copy[name]}
            <input
              required name={name} type={name === "email" ? "email" : "text"}
              autoComplete={name === "subject" ? "off" : name}
              maxLength={name === "email" ? 254 : 120}
              className="mt-2 block w-full rounded-lg border border-muted bg-background p-3"
            />
          </label>
        ))}
        <label className="block">
          {copy.message}
          <textarea required name="message" maxLength={4000} rows={5}
            className="mt-2 block w-full rounded-lg border border-muted bg-background p-3" />
        </label>
      </fieldset>
      {siteKey && <div ref={container} />}
      <button type="submit" disabled={pending || !siteKey} className="min-h-12 rounded-lg bg-accent-active px-6 disabled:cursor-not-allowed">
        {pending ? copy.sending : copy.send}
      </button>
      <p role="status">{status}</p>
    </form>
  );
}
