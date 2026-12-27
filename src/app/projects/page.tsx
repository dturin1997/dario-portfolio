import { pageMetadata } from "@/config/search";
import { projects } from "./catalog";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectList } from "./ProjectList";

export const metadata = pageMetadata(
  "/projects",
  "Full-Stack and Database Projects",
  "Explore Dario Turin’s React and Node.js demos, then try an interactive inventory reservation study with Oracle SQL and PL/SQL.",
);

export default function ProjectsPage() {
  return (
    <section data-swipe-region className="space-y-8">
      <SectionHeading eyebrow="Selected work" title="Projects" />
      <ProjectList items={projects.map(({ slug, title, category, status, overview, technologies, demo, screenshot }) => (
        { slug, title, category, status, overview, technologies, demo, screenshot }
      ))} />
    </section>
  );
}
