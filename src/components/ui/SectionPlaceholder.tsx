import { Construction } from "lucide-react";

import { GlassCard } from "@/components/ui/GlassCard";

import { SectionHeading } from
  "@/components/ui/SectionHeading";

interface SectionPlaceholderProps {
  title: string;
  description: string;
  message: string;
}

export function SectionPlaceholder({
  title,
  description,
  message,
}: SectionPlaceholderProps) {
  return (
    <section className="space-y-8">
      <SectionHeading
        eyebrow="Professional Portfolio"
        title={title}
        description={description}
      />

      <GlassCard className="max-w-3xl">
        <Construction
          aria-hidden="true"
          className="
            mb-4
            size-8
            text-accent-secondary
          "
          strokeWidth={1.5}
        />

        <h2 className="text-2xl">
          Under Development
        </h2>

        <p className="mt-3 text-muted">
          {message}
        </p>
      </GlassCard>
    </section>
  );
}