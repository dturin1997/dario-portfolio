import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { projects } from "./projects/catalog";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["/", "/es", "/resume", "/projects", "/contact",
    ...projects.map(project => `/projects/${project.slug}`)];
  return routes.map(path => ({ url: new URL(path, siteConfig.url).href }));
}
