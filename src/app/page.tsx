import { pageMetadata, profile } from "@/config/search";
import {
  ArrowRight,
  CodeXml,
  Database,
  Layers3,
} from "lucide-react";

import Link from "next/link";
import { instaverse } from "./projects/catalog";
import { siteConfig } from "@/config/site";
import { SocialLinks } from "@/components/layout/SocialLinks";

import { GlassCard } from "@/components/ui/GlassCard";

import { SectionHeading } from
  "@/components/ui/SectionHeading";

import Image from "next/image";
import portrait from "./dario-turin.webp";

export const metadata = pageMetadata(
  "/",
  `${siteConfig.name} | ${siteConfig.title}`,
  siteConfig.description,
);

const developmentAreas = [
  {
    title: "Databases",
    description: (
      <>
        I worked with SQL Server at TIVIT and used MongoDB for the photo feed in{" "}
        <Link className="text-focus underline underline-offset-4" href={`/projects/${instaverse.slug}`}>
          {instaverse.title}
        </Link>.
      </>
    ),
    icon: Database,
  },
  {
    title: "Frontend development",
    description: "Responsive layouts, form validation and API integration with JavaScript and TypeScript.",
    icon: CodeXml,
  },
  {
    title: "Backend development",
    description: "REST APIs with C# and ASP.NET Core, plus Node.js and Express.js.",
    icon: Layers3,
  },
];

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profile).replace(/</g, "\\u003c") }}
      />
      <section
        aria-label="Introduction"
        className="
          grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3
          sm:gap-x-8 lg:grid-cols-[minmax(0,1fr)_32%] lg:gap-x-10
        "
      >
        <div className="lg:self-end">
          <SectionHeading
            eyebrow="About Me"
            title={siteConfig.name}
            description={siteConfig.title}
          />
        </div>

        <div className="w-[26vw] max-w-44 justify-self-center rounded-full border border-accent-secondary/60 bg-surface/60 p-1.5 shadow-xl lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:w-full lg:max-w-80 lg:p-3">
          <Image
            src={portrait}
            alt="Portrait of Dario Turin"
            sizes="(min-width: 1440px) 320px, (min-width: 1024px) 23vw, (min-width: 680px) 176px, 26vw"
            loading="eager"
            fetchPriority="high"
            className="h-auto w-full rounded-full"
          />
        </div>

        <div className="col-span-2 lg:col-span-1 lg:self-start">
          <p className="mt-5 max-w-prose leading-relaxed text-muted">
            I’m based in Tulsa, Oklahoma, and looking for a junior software
            or full-stack developer role. I build web applications with C#,
            ASP.NET Core, SQL Server and React.
          </p>
          <p className="mt-4 max-w-prose leading-relaxed text-muted">
            At TIVIT, I built API endpoints for Volumetry, connected them to
            the interface and maintained the SQL Server database. At Shift
            Outsourcing, I designed and built two responsive landing pages
            from scratch for Conexo.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-4">
            <Link
              href="/resume"
              className="
                inline-flex
                min-h-12
                items-center
                gap-3
                rounded-lg
                border
                border-accent
                bg-accent-active
                px-6
                py-3
                font-medium
                transition-colors
                hover:bg-surface
              "
            >
              View resume

              <ArrowRight
                aria-hidden="true"
                className="size-5"
              />
            </Link>
            <Link href="/projects" className="py-3 underline underline-offset-4">
              Explore projects
            </Link>
            <Link href="/contact" className="py-3 text-focus underline underline-offset-4">
              Contact me about a role
            </Link>
            <Link href="/es" lang="es" hrefLang="es" className="py-3 underline underline-offset-4">Español</Link>
            <SocialLinks />
          </div>
        </div>
      </section>

      <section
        id="development-areas"
        aria-labelledby="development-heading"
        className="mt-12 scroll-mt-8 sm:mt-16"
      >
        <h2
          id="development-heading"
          className="mb-6 text-3xl"
        >
          Development Focus
        </h2>

        <div
          className="
            grid
            gap-4
            sm:grid-cols-2
            xl:grid-cols-3
          "
        >
          {developmentAreas.map(
            ({ title, description, icon: Icon }) => (
              <GlassCard key={title}>
                <Icon
                  aria-hidden="true"
                  className="mb-4 size-7 text-accent-secondary"
                  strokeWidth={1.5}
                />

                <h3 className="text-xl">
                  {title}
                </h3>

                <p className="mt-3 text-sm text-muted">
                  {description}
                </p>
              </GlassCard>
            ),
          )}
        </div>
      </section>
    </>
  );
}