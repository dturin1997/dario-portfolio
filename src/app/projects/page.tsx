import type { Metadata } from "next";

import { SectionPlaceholder } from
  "@/components/ui/SectionPlaceholder";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Software and database development projects by Dario Turin.",
};

export default function ProjectsPage() {
  return (
    <SectionPlaceholder
      title="Projects"
      description="
        A collection of software development
        projects and database case studies.
      "
      message="
        Project demonstrations, technical
        implementations and case studies
        will be published here.
      "
    />
  );
}