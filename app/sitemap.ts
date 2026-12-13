import type { MetadataRoute } from "next";
import { statSync } from "fs";
import { join } from "path";
import { getProjects } from "./lib/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://ishaanjindal.tech";
  // Real file mtimes instead of new Date(): a sitemap that claims everything
  // changed on every request trains crawlers to ignore lastModified.
  // Paths are statically scoped so Turbopack only traces what is needed.
  const projectsModified = statSync(
    join(process.cwd(), "data", "projects.json")
  ).mtime;
  const resumeModified = statSync(
    join(process.cwd(), "public", "resume.pdf")
  ).mtime;
  return [
    {
      url: base,
      lastModified: projectsModified,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${base}/resume`,
      lastModified: resumeModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    ...getProjects().map((project) => ({
      url: `${base}/projects/${project.id}`,
      lastModified: projectsModified,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
