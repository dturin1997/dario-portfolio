"use client";

import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { GlassCard } from "@/components/ui/GlassCard";
import Image from "next/image";
import { categories } from "./categories";
import type { Project } from "./catalog";

type Summary = Omit<Project, "sections">;

function ProjectCard({ project }: { project: Summary }) {
  return (
    <GlassCard>
      <article className="space-y-4">
        <p className="text-sm text-muted">{project.category} · {project.status}</p>
        <h2 className="text-3xl">
          <Link className="underline decoration-accent underline-offset-4" href={`/projects/${project.slug}`}>
            {project.title}
          </Link>
        </h2>
        {project.screenshot && (
          <Image {...project.screenshot} alt={project.screenshot.alt}
            sizes="(min-width: 1280px) 32vw, (min-width: 1024px) 65vw, 94vw"
            className="aspect-[3/1] w-full rounded-xl object-cover object-top" />
        )}
        <p className="text-muted">{project.overview}</p>
        <ul className="flex flex-wrap gap-2" aria-label="Technologies">
          {project.technologies.map(tech => (
            <li className="rounded-full border border-border px-3 py-1 text-sm" key={tech}>{tech}</li>
          ))}
        </ul>
        {project.demo && (
          <a
            href={project.demo}
            className="inline-flex min-h-12 items-center gap-2 rounded-lg bg-accent-active px-5 font-medium transition-colors hover:bg-surface"
          >
            View demo
            <span className="sr-only"> for {project.title}</span>
            <ArrowUpRight aria-hidden="true" size={18} />
          </a>
        )}
      </article>
    </GlassCard>
  );
}

export function ProjectList({ items }: { items: Summary[] }) {
  const [filter, setFilter] = useState("All");
  const matches = items.filter(item => filter === "All" || item.category === filter);
  return (
    <div className="space-y-5">
      <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-2">
        {["All", ...categories].map(category => (
          <button
            key={category}
            type="button"
            aria-pressed={filter === category}
            className="min-h-11 cursor-pointer rounded-full border border-border px-4 hover:border-accent-hover aria-pressed:bg-accent-active"
            onClick={() => setFilter(category)}
          >
            {category}
          </button>
        ))}
      </div>
      <p role="status" className="text-sm text-muted">
        {matches.length ? `${matches.length} project${matches.length === 1 ? "" : "s"}` : "No projects published in this category yet."}
      </p>
      <div className="grid gap-5 xl:grid-cols-2">
        {matches.map(project => <ProjectCard key={project.slug} project={project} />)}
      </div>
    </div>
  );
}
