import { categories } from "./categories";
import { inventory } from "./inventory";

export type Project = {
  slug: string;
  title: string;
  category: (typeof categories)[number];
  status: "Design study" | "In progress" | "Completed" | "Demo available";
  technologies: string[];
  overview: string;
  repository?: string;
  repositoryLabel?: string;
  demo?: string;
  screenshot?: { src: string; width: number; height: number; alt: string };
  sections: {
    title: string;
    description: string;
    diagram?: { src: string; alt: string; width: number; height: number };
    example?: { language: "Oracle SQL" | "PL/SQL" | "Execution plan" | "Relational schema"; code: string };
  }[];
};

export const instaverse = {
  slug: "instaverse",
  screenshot: { src: "/projects/instaverse.webp", width: 1280, height: 466, alt: "Instaverse welcome page with a Join Instaverse button and a landscape illustration" },
  title: "Instaverse",
  category: "Full stack",
  status: "Demo available",
  technologies: ["React", "TypeScript", "Node.js", "Express.js", "MongoDB"],
  overview: "A photo-sharing app where people publish stories with captions and tags, browse a shared feed and like posts.",
  demo: "https://instaverse.djturin.dev/",
  repository: "https://github.com/dturin1997/instaverse-client",
  repositoryLabel: "View frontend on GitHub",
  sections: [
    {
      title: "Try the feed",
      description: "Open the demo and browse the latest stories without signing in. Compare the desktop feed with the single-column phone layout. The main design challenge is keeping an unfinished post intact when the viewport changes.",
    },
    {
      title: "Sharing a photo",
      description: "Anyone can browse the feed. After signing in, people can upload a photo, add a caption and tags, and like stories. Only the author can edit or delete a story.",
    },
    {
      title: "Keeping drafts intact",
      description: "The React interface switches to a single column below 768 pixels. CSS rearranges the layout without remounting the form, so rotating a phone preserves the draft.",
    },
    {
      title: "Architecture",
      description: "The React and TypeScript client runs on Vercel. It sends requests through /api to a Node.js and Express service on Railway. The API uses Mongoose to read and write story records in MongoDB.",
    },
    {
      title: "Loading the feed",
      description: "The API returns stories in batches, newest first. Each response includes a cursor that tells the client where to start the next batch, so it can load older posts without requesting the entire collection.",
    },
  ],
} satisfies Project;

export const bestOnlineShop = {
  slug: "best-online-shop",
  screenshot: { src: "/projects/shop.webp", width: 1280, height: 800, alt: "Best Online Shop storefront with product search, a featured item and category cards" },
  title: "Best Online Shop",
  category: "Full stack",
  status: "Demo available",
  technologies: ["MongoDB", "Express.js", "React", "Node.js"],
  overview: "A full-stack storefront where shoppers can search for products, browse categories and open their cart.",
  demo: "https://mern.djturin.dev/",
  sections: [
    {
      title: "Finding a product",
      description: "Shoppers who know the item can search by name and narrow the search by category. People exploring the catalog can start with a category card instead. Both paths keep the cart within reach in the header.",
    },
    {
      title: "Try the storefront",
      description: "Open the demo and compare a category card with a search from the header. Open a product, check its details, then return to the catalog. The storefront uses demonstration content.",
    },
    {
      title: "Architecture",
      description: "React renders the storefront. Express.js handles requests on a Node.js server, and MongoDB stores the shop’s data as documents.",
    },
  ],
} satisfies Project;

export const projects: Project[] = [
  instaverse,
  bestOnlineShop,
  inventory,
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
