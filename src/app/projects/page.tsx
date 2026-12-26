import { pageMetadata } from "@/config/search";
import { projects } from "./catalog";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectList } from "./ProjectList";

export const metadata = pageMetadata(
  "/projects",
  "Full-Stack Projects",
  "Try Instaverse and Best Online Shop. See how Dario Turin built a photo feed and an online storefront with React, Node.js, Express and MongoDB.",
);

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
