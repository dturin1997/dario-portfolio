import type { Metadata } from "next";
import { ArchitecturalBackground } from
  "@/components/illustrations/ArchitecturalBackground";

import {
  DM_Serif_Display,
  Inter,
  JetBrains_Mono,
} from "next/font/google";

import { AppShell } from "@/components/layout/AppShell";
import { siteConfig } from "@/config/site";

import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const dmSerif = DM_Serif_Display({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-dm-serif",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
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
      </body>
    </html>
  );
}