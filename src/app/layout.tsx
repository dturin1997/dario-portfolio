import { Suspense } from "react";
import { PageAnalytics } from "@/components/layout/PageAnalytics";
import sitemap from "./sitemap";
import type { Metadata } from "next";
import { ArchitecturalBackground } from
  "@/components/illustrations/ArchitecturalBackground";

import localFont from "next/font/local";

import { AppShell } from "@/components/layout/AppShell";
import { siteConfig } from "@/config/site";

import "./globals.css";

const inter = localFont({
  src: "../../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
  weight: "100 900",
  variable: "--font-inter",
  display: "swap",
});

const dmSerif = localFont({
  src: "../../node_modules/@fontsource/dm-serif-display/files/dm-serif-display-latin-400-normal.woff2",
  weight: "400",
  variable: "--font-dm-serif",
  display: "swap",
});

const jetbrainsMono = localFont({
  src: "../../node_modules/@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2",
  weight: "100 800",
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${siteConfig.name} | ${siteConfig.title}`,
    template: `%s | ${siteConfig.name}`,
  },

  description: siteConfig.description,

  applicationName: `${siteConfig.name} Portfolio`,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`
        ${inter.variable}
        ${dmSerif.variable}
        ${jetbrainsMono.variable}
      `}
      data-scroll-behavior="smooth"
    >
      <body className="architectural-background antialiased">
        <ArchitecturalBackground />
        
        <a
          href="#main-content"
          className="
            sr-only
            focus:not-sr-only
            focus:fixed
            focus:top-4
            focus:left-4
            focus:z-50
            focus:rounded-md
            focus:bg-background
            focus:p-4
          "
        >
          Skip to main content
        </a>

        <AppShell>
          {children}
        </AppShell>
        {process.env.VERCEL_ENV === "production" && (
          <Suspense fallback={null}>
            <PageAnalytics paths={sitemap().map(item => new URL(item.url).pathname)} />
          </Suspense>
        )}
      </body>
    </html>
  );
}