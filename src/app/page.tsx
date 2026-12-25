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
    title: "Database Development",
    description: "Relational databases, SQL and PL/SQL.",
    icon: Database,
  },
  {
    title: "Software Development",
    description: "Reliable and maintainable applications.",
    icon: CodeXml,
  },
  {
    title: "Application Architecture",
    description: "Structured and reusable software solutions.",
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
            Based in {siteConfig.location}, I focus on maintainable software
            and relational databases. I use SQL and PL/SQL and design
            applications around reusable components.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-4">
            <Link
              href="/projects"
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
              Explore Projects

              <ArrowRight
                aria-hidden="true"
                className="size-5"
              />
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