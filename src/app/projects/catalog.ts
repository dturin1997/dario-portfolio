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
    overview: "A responsive portfolio with a rotating wheel on desktop and a full-width bottom navigation ribbon on mobile. Swipe either way to loop through all four sections.",
    repository: "https://github.com/dturin1997/dario-portfolio",
    sections: [
      {
        title: "Responsive navigation",
        description: "The desktop wheel sits on the left. On phones, the navigation ribbon stays at the bottom in both portrait and landscape. Swipe past Contact Info to reach About Me, or swipe back to go the other way.",
      },
      {
        title: "Architecture",
        description: "The shared Next.js layout keeps navigation in place as you change pages. Both the desktop wheel and the mobile ribbon use the URL to highlight the current section, including when you go Back or Forward.",
      },
      {
        title: "Gesture handling",
        description: "The desktop wheel tracks the angle of a drag across four 45° sectors. The mobile ribbon tracks horizontal distance. Release to snap to the nearest section, or select a link directly.",
      },
      {
        title: "Verification",
        description: "Chromium and WebKit tests covered desktop wheel navigation, mobile ribbon looping, keyboard activation and browser history. Physical iPhone testing is still pending.",
      },
    ],
  },
];
