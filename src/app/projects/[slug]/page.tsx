import { ReservationDemo } from "../ReservationDemo";
import { pageMetadata } from "@/config/search";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { projects } from "../catalog";

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

async function getProject(params: Promise<{ slug: string }>) {
  const { slug } = await params;
  return projects.find(item => item.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const project = await getProject(params);
  return pageMetadata(`/projects/${project.slug}`, project.title, project.overview);
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const project = await getProject(params);
  return (
    <article className="mx-auto max-w-3xl space-y-8">
      <Link href="/projects" className="underline">All projects</Link>
      <SectionHeading
        eyebrow={`${project.category} · ${project.status}`}
        title={project.title}
        description={project.overview}
      />
      <div className="flex flex-wrap gap-6">
        {project.repository && <a className="underline" href={project.repository}>{project.repositoryLabel ?? "View source on GitHub"}</a>}
        {project.demo && <a className="underline" href={project.demo}>View demo</a>}
      </div>
      {project.screenshot && (
        <a className="block" href={project.screenshot.src}>
          <Image {...project.screenshot} alt={project.screenshot.alt} loading="eager" fetchPriority="high"
            sizes="(max-width: 820px) 92vw, 768px" className="h-auto w-full rounded-xl" />
          <span className="mt-2 block text-sm text-focus underline">Open full screenshot</span>
        </a>
      )}
      {project.slug === "inventory-reservations" && <ReservationDemo />}
      {project.sections.map(({ title, description, diagram, example }) => (
        <section key={title} className="space-y-3">
          <h2 className="text-3xl">{title}</h2>
          <p className="leading-relaxed text-muted">{description}</p>
          {diagram && <Image {...diagram} alt={diagram.alt} className="h-auto max-w-full" />}
          {example && (
            <figure>
              <figcaption className="mb-2">{example.language}</figcaption>
              <pre tabIndex={0} className="max-w-full overflow-auto rounded-xl bg-surface p-4 text-sm">
                <code>{example.code}</code>
              </pre>
            </figure>
          )}
        </section>
      ))}
      <Link href="/contact" className="inline-flex min-h-12 items-center text-focus underline underline-offset-4">
        Discuss a role with me
      </Link>
    </article>
  );
}
