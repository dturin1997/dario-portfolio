export interface NavigationItem {
  id: string;
  label: string;
  href: string;
}

export const navigationItems = [
  {
    id: "about",
    label: "About Me",
    href: "/",
  },
  {
    id: "resume",
    label: "Resume",
    href: "/resume",
  },
  {
    id: "projects",
    label: "Projects",
    href: "/projects",
  },
  {
    id: "contact",
    label: "Contact Info",
    href: "/contact",
  },
] as const satisfies readonly NavigationItem[];

export type NavigationId =
  (typeof navigationItems)[number]["id"];