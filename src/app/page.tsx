import {
  ArrowDownRight,
  CodeXml,
  Database,
  Layers3,
  Terminal,
} from "lucide-react";

import { GlassCard } from "@/components/ui/GlassCard";

import { SectionHeading } from
  "@/components/ui/SectionHeading";

import { ArchitecturalIllustration } from
  "@/components/illustrations/ArchitecturalIllustration";

import Copyright from "@/components/layout/copyright";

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
    <div className="page-container flex min-h-dvh flex-col">
      {/* Temporary header */}

      <header
        className="
          flex
          items-center
          gap-4
          border-b
          border-border
          py-6
          sm:py-8
        "
      >
        <CodeXml
          aria-hidden="true"
          className="size-9 shrink-0 text-accent-hover"
          strokeWidth={1.5}
        />

        <div>
          <p className="font-serif text-2xl sm:text-3xl">
            Dario Turin
          </p>

          <p className="text-sm text-muted">
            Software &amp; Database Developer
          </p>
        </div>
      </header>

      {/* Main content */}

      <main
        id="main-content"
        tabIndex={-1}
        className="flex flex-1 flex-col justify-center py-12 lg:py-20"
      >
        <section
          aria-label="Introduction"
          className="
            grid
            items-center
            gap-12
            lg:grid-cols-[1.2fr_0.8fr]
          "
        >
          <div>
            <SectionHeading
              eyebrow="Professional Portfolio"
              title="Building reliable digital solutions."
              description="
                Software and database development,
                with a focus on structured applications,
                maintainable code and continuous learning.
              "
            />

            <a
              href="#development-areas"
              className="
                mt-8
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
              Explore my focus

              <ArrowDownRight
                aria-hidden="true"
                className="size-5"
              />
            </a>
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
                className="size-4 text-accent-secondary"
              />

              <span className="font-mono">
                SOFTWARE / DATABASE / DESIGN
              </span>
            </div>
          </GlassCard>
        </section>

        {/* Development areas */}

        <section
          id="development-areas"
          aria-labelledby="development-heading"
          className="mt-16 scroll-mt-8"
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
      </main>

      {/* Temporary footer */}

      <footer
        className="
          border-t
          border-border
          py-6
          text-sm
          text-muted
        "
      >
        <Copyright />

        <p className="mt-1">
          Portfolio under development.
        </p>
      </footer>
    </div>
  );
}