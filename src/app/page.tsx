import {
  ArrowRight,
  CodeXml,
  Database,
  Layers3,
  Terminal,
} from "lucide-react";

import Link from "next/link";
import { siteConfig } from "@/config/site";
import { SocialLinks } from "@/components/layout/SocialLinks";

import { GlassCard } from "@/components/ui/GlassCard";

import { SectionHeading } from
  "@/components/ui/SectionHeading";

import { ArchitecturalIllustration } from
  "@/components/illustrations/ArchitecturalIllustration";

const developmentAreas = [
  {
    title: "Databases",
    description: "Microsoft SQL Server for internal applications and MongoDB for web projects.",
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
      <section
        aria-label="Introduction"
        className="
          grid
          items-center
          gap-8
          xl:grid-cols-[1.2fr_0.8fr]
          xl:gap-10
        "
      >
        <div>
          <SectionHeading
            eyebrow="About Me"
            title={siteConfig.name}
            description={siteConfig.title}
          />

          <p className="mt-5 max-w-prose leading-relaxed text-muted">
            I’m a software developer based in Tulsa, Oklahoma. I studied software
            design and development at Tecsup in Lima, Peru. At Shift Outsourcing,
            I worked with designers to build responsive pages for Conexo.
          </p>
          <p className="mt-4 max-w-prose leading-relaxed text-muted">
            At TIVIT, I built API endpoints for Volumetry, connected them to
            the interface and deployed updates through IIS. I’m looking for
            a junior software or full-stack role.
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
            <SocialLinks />
          </div>
        </div>

        <GlassCard className="mx-auto w-full max-w-md">
          <ArchitecturalIllustration />

          <div
            className="
              mt-4
              flex
              items-center
              gap-3
              border-t
              border-border
              pt-4
              text-xs
              text-muted
            "
          >
            <Terminal
              aria-hidden="true"
              className="size-4 shrink-0 text-accent-secondary"
            />

            <span className="font-mono">
              SOFTWARE / DATABASE / DESIGN
            </span>
          </div>
        </GlassCard>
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