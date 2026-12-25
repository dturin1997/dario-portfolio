export const categories = ["Database", "Backend", "Frontend", "Full stack"] as const;

export type Project = {
  slug: string;
  title: string;
  category: (typeof categories)[number];
  status: "In progress" | "Completed" | "Demo available";
  technologies: string[];
  overview: string;
  repository?: string;
  demo?: string;
  sections: {
    title: string;
    description: string;
    diagram?: { src: string; alt: string; width: number; height: number };
    example?: { language: "Oracle SQL" | "PL/SQL" | "Execution plan" | "Relational schema"; code: string };
  }[];
};

export const projects: Project[] = [
  {
    slug: "best-online-shop",
    title: "Best Online Shop",
    category: "Full stack",
    status: "Demo available",
    technologies: ["MongoDB", "Express.js", "React", "Node.js"],
    overview: "A full-stack e-commerce application built with the MERN stack.",
    demo: "https://mern.djturin.dev/",
    sections: [
      {
        title: "Architecture",
        description: "React renders the storefront. Express.js handles requests on a Node.js server, and MongoDB stores the shop’s data as documents.",
      },
    ],
  },
  {
    slug: "portfolio",
    title: "Developer portfolio",
    category: "Frontend",
    status: "In progress",
    technologies: ["Next.js", "TypeScript", "React", "SVG"],
    overview: "A responsive portfolio with a rotating navigation wheel and a compact alternative for shorter screens.",
    repository: "https://github.com/dturin1997/dario-portfolio",
    sections: [
      {
        title: "Navigation problem",
        description: "A semicircle has two endpoints. Dragging past either one should reveal the next page without reversing direction or duplicating keyboard stops.",
      },
      {
        title: "Architecture",
        description: "The shared App Router layout keeps navigation mounted. Four 45° sectors repeat every 180°. The URL determines the active section, so Back and Forward also restore the wheel position.",
      },
      {
        title: "Gesture handling",
        description: "Pointer positions are converted into SVG coordinates. After the drag threshold, the wheel accumulates angular changes and snaps to the nearest sector on release. A tap still follows the link.",
      },
      {
        title: "Verification",
        description: "Chromium tests passed for bidirectional touch dragging, desktop mouse dragging, keyboard activation and browser history. Physical iPhone testing remains open.",
      },
    ],
  },
];
