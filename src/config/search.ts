import type { Metadata } from "next";
import { siteConfig as site } from "./site";

export function pageMetadata(path: string, title: string, description: string): Metadata {
  const url = new URL(path, site.url).href;
  const fullTitle = path === "/" ? title : `${title} | ${site.name}`;
  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: url },
    openGraph: { title: fullTitle, description, url, siteName: site.name, type: "website" },
    twitter: { card: "summary", title: fullTitle, description },
  };
}

export const profile = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": site.url + "/#website",
      name: site.name,
      alternateName: "djturin.dev",
      url: site.url,
    },
    {
      "@type": "ProfilePage",
      url: site.url,
      isPartOf: { "@id": site.url + "/#website" },
      mainEntity: {
        "@type": "Person",
        "@id": site.url + "/#dario",
        name: site.name,
        jobTitle: site.title,
        url: site.url,
        sameAs: Object.values(site.socialLinks),
      },
    },
  ],
};
