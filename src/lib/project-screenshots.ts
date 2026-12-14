import { existsSync } from "node:fs";
import path from "node:path";
import type { Project } from "@/content/projects";

export function withScreenshots(items: Project[]): Project[] {
  return items.map((project) => {
    const file = path.join(process.cwd(), "public", "projects", `${project.slug}.webp`);

    return existsSync(file) ? { ...project, screenshot: `/projects/${project.slug}.webp` } : project;
  });
}
