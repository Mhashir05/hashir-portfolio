export type ProjectCategory = "Web" | "Cloud/DevOps" | "AI";

export type ProjectFilter = "All" | ProjectCategory;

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

export const projectFilters: ProjectFilter[] = ["All", "Web", "Cloud/DevOps", "AI"];

export const projects: Project[] = [
  {
    slug: "lux-resin",
    label: "Featured project",
    title: "Lux Resin",
    summary:
      "A full end-to-end e-commerce catalogue with authentication, product management and a polished storefront, containerized with Docker and shipped to AWS EC2 behind NGINX with GitHub Actions CI/CD.",
    stack: ["Next.js 14", "TypeScript", "Tailwind", "PostgreSQL", "Prisma", "Next-Auth", "Docker", "AWS EC2", "NGINX", "GitHub Actions"],
    liveUrl: "https://lux-resin-impression.vercel.app",
    categories: ["Web", "Cloud/DevOps"],
    status: "In development",
  },
  {
    slug: "nit-mmf",
    label: "Landing page",
    title: "NIT-MMF",
    summary:
      "A conversion-focused single-page marketing site for National Investment Trust's Money Market Fund, built for speed and clarity.",
    stack: ["Next.js", "Tailwind", "Vercel"],
    categories: ["Web"],
  },
  {
    slug: "eventbridge-ai",
    label: "Final year project",
    title: "EventBridge AI",
    summary:
      "AI-powered event discovery and recommendations for Karachi communities, with semantic search over a vector database.",
    stack: ["Laravel", "PHP", "Python", "Django", "MySQL", "Qdrant", "LangChain"],
    liveUrl: "https://eventbridgeai.com",
    categories: ["AI"],
  },
  {
    slug: "vehicle-classification",
    label: "Machine learning",
    title: "AI Vehicle Classification",
    summary:
      "A machine-learning model that classifies vehicle types from images, with a clean training and inference pipeline.",
    stack: ["Python", "Machine Learning", "Image Processing"],
    categories: ["AI"],
  },
];
