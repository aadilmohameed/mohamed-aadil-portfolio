import { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { navLinks, projects } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = navLinks.map((link) => ({
    url: `${site.domain}${link.href}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: link.href === "/" ? 1 : 0.7
  }));

  const projectRoutes = projects.map((p) => ({
    url: `${site.domain}/projects/${p.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.6
  }));

  return [...staticRoutes, ...projectRoutes];
}
