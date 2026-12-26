import { pageMetadata } from "@/config/search";
import Link from "next/link";
import { bestOnlineShop, instaverse } from "../projects/catalog";
import { ResumePdf } from "@/components/ui/ResumePdf";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/config/site";
import { additionalRoles, developmentRoles, skills } from "@/config/resume";

export const metadata = pageMetadata(
  "/resume",
  "Software & Database Developer Resume",
  "Review Dario Turin’s work at TIVIT and Shift Outsourcing, technical skills and education. Download his resume as a PDF.",
);

export default function ResumePage() {
  return (
    <article className="space-y-9">
      <SectionHeading
        eyebrow="Resume"
        title={siteConfig.name}
        description={`${siteConfig.title} · ${siteConfig.location}`}
      />
      <ResumePdf path={siteConfig.resumePdf} />
      <Link href="/contact" className="inline-flex min-h-12 items-center text-focus underline underline-offset-4">
        Contact me about a role
      </Link>
      <div className="grid items-start gap-8 xl:grid-cols-[1.5fr_1fr]">
        <section className="space-y-6">
          <h2 className="text-3xl">Software development experience</h2>
          {developmentRoles.map(({ employer, role, dates, highlights }) => (
            <div key={employer} className="border-l-2 border-accent pl-5">
              <p className="text-sm text-muted">{dates} · Lima, Peru</p>
              <h3 className="mt-2 text-2xl">{role}</h3>
              <p className="mt-1 text-focus">{employer}</p>
              <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-muted marker:text-accent-secondary">
                {highlights.map(point => <li key={point}>{point}</li>)}
              </ul>
            </div>
          ))}
        </section>
        <GlassCard>
          <h2 className="text-3xl">Technical skills</h2>
          <dl className="mt-5 space-y-4">
            {skills.map(([area, tools]) => (
              <div key={area}>
                <dt className="font-medium">{area}</dt>
                <dd className="mt-1 text-muted">{tools}</dd>
              </div>
            ))}
          </dl>
        </GlassCard>
      </div>
      <section className="space-y-5">
        <h2 className="text-3xl">Education & languages</h2>
        <div className="grid gap-5 lg:grid-cols-2">
          <GlassCard>
            <h3 className="text-2xl">Tecsup</h3>
            <p className="mt-2 text-sm text-muted">Lima, Peru · Sep 2020 – Jul 2023</p>
            <p className="mt-4">Technical Qualification in Software Design and Development</p>
            <p className="mt-2 text-muted">Merit Scholarship · Aug 2022</p>
          </GlassCard>
          <GlassCard>
            <h3 className="text-2xl">Idiomas PUCP</h3>
            <p className="mt-2 text-sm text-muted">Lima, Peru · Feb 2020 – Dec 2021</p>
            <p className="mt-4">Diploma in Intermediate English</p>
            <p className="mt-2 text-muted">Spanish (native) · English (advanced)</p>
          </GlassCard>
        </div>
      </section>
      <section className="space-y-4">
        <h2 className="text-3xl">Selected projects</h2>
        <p>
          <Link className="font-semibold text-focus underline underline-offset-4" href={`/projects/${instaverse.slug}`}>
            {instaverse.title}
          </Link>
          {" — "}A full-stack photo-sharing app built with React, TypeScript, Express and MongoDB.
          Users can publish, edit and like photo stories.
        </p>
        <p>
          <Link className="font-semibold text-focus underline underline-offset-4" href={`/projects/${bestOnlineShop.slug}`}>
            {bestOnlineShop.title}
          </Link>
          {" — "}A full-stack e-commerce application built with MongoDB, Express.js, React and Node.js.
        </p>
      </section>
      <details className="border-t border-border pt-5">
        <summary className="cursor-pointer py-3 font-serif text-2xl">Additional experience</summary>
        <ul className="divide-y divide-border">
          {additionalRoles.map(([company, role, dates, description]) => (
            <li key={company} className="py-4">
              <div className="flex flex-wrap justify-between gap-2">
                <strong>{company} · {role}</strong>
                <span className="text-sm text-muted">{dates}</span>
              </div>
              {description && <p className="mt-2 text-muted">{description}</p>}
            </li>
          ))}
        </ul>
      </details>
    </article>
  );
}
