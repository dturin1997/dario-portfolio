"use client";

import { Analytics } from "@vercel/analytics/next";

export function PageAnalytics({ paths }: { paths: string[] }) {
  return (
    <Analytics beforeSend={event => {
      const url = new URL(event.url);
      if (event.type !== "pageview" || !paths.includes(url.pathname) ||
          navigator.doNotTrack === "1" ||
          ("globalPrivacyControl" in navigator && navigator.globalPrivacyControl)) return null;
      return { ...event, url: url.origin + url.pathname };
    }} />
  );
}
