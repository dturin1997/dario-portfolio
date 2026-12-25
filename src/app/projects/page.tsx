import { projects } from "./catalog";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectList } from "./ProjectList";

export const metadata = { title: "Projects" };

export default function ProjectsPage() {
  return (
    <section className="space-y-8">
      <SectionHeading eyebrow="Selected work" title="Projects" />
      <ProjectList items={projects.map(({ slug, title, category, status, overview, technologies, demo }) => (
        { slug, title, category, status, overview, technologies, demo }
      ))} />
    </section>
  );
}
