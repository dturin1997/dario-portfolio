import type { Metadata } from "next";

import { SectionPlaceholder } from
  "@/components/ui/SectionPlaceholder";

export const metadata: Metadata = {
  title: "Resume",
  description:
    "Professional experience, education and technical skills of Dario Turin.",
};

export default function ResumePage() {
  return (
    <SectionPlaceholder
      title="Resume"
      description="
        Professional experience, education,
        technical skills and qualifications.
      "
      message="
        The complete professional résumé and
        downloadable PDF will be available here.
      "
    />
  );
}