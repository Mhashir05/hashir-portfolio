export type ProjectCategory = "Web" | "Cloud/DevOps" | "AI";

export type ProjectFilter = "All" | ProjectCategory;

export const projectFilters: ProjectFilter[] = ["All", "Web", "Cloud/DevOps", "AI"];

export interface Project {
  slug: string;
  label: string;
  title: string;
  summary: string;
  stack: string[];
  categories: ProjectCategory[];
  screenshot?: string;
  liveUrl?: string;
  githubUrl?: string;
  status?: string;
}

export interface Profile {
  name: { first: string; last: string };
  wordmark: string;
  location: string;
  email: string;
  linkedin: string;
  github: string;
  resume: string;
}

export interface TimelineEntry {
  period: string;
  title: string;
  place: string;
  location?: string;
  points: string[];
}

export interface Certificate {
  slug: string;
  title: string;
  issuer: string;
  file: string;
  preview: string;
}
