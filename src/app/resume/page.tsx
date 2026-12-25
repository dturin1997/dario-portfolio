import { ResumePdf } from "@/components/ui/ResumePdf";
import type { Metadata } from "next";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Resume",
  description: siteConfig.description,
};

export default function ResumePage() {
  return (
    <article className="space-y-8">
      <SectionHeading eyebrow="Resume" title={siteConfig.name} description={siteConfig.title} />
      <p className="text-muted">{siteConfig.location}</p>
      <GlassCard>
        <h2 className="text-3xl">Technical focus</h2>
        <dl className="mt-5 grid gap-6 sm:grid-cols-2">
          <div>
            <dt className="font-medium">Database development</dt>
            <dd className="mt-2 text-muted">Relational databases, SQL and PL/SQL</dd>
          </div>
          <div>
            <dt className="font-medium">Software development</dt>
            <dd className="mt-2 text-muted">Application architecture and reusable components</dd>
          </div>
        </dl>
      </GlassCard>
      <ResumePdf path={siteConfig.resumePdf} />
    </article>
  );
}
