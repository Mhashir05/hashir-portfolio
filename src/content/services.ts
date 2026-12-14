export interface Service {
  title: string;
  description: string;
  tags: string[];
}

export const services: Service[] = [
  {
    title: "Full-Stack Web Development",
    description: "End-to-end apps with Next.js, TypeScript and Node.js, from the database schema to the last pixel.",
    tags: ["Next.js", "TypeScript", "Node.js", "PostgreSQL"],
  },
  {
    title: "Cloud & DevOps Deployment",
    description: "Dockerized deployments to AWS behind NGINX, with automated CI/CD pipelines.",
    tags: ["Docker", "AWS EC2", "NGINX", "GitHub Actions"],
  },
  {
    title: "Software Quality Assurance & Testing",
    description: "Manual and automated testing so a release ships with confidence and fewer regressions.",
    tags: ["Selenium", "Test cases", "JIRA", "Bug reports"],
  },
  {
    title: "AI Integration & Automation",
    description: "LLM features, semantic search and vector databases wired into real products.",
    tags: ["LangChain", "Qdrant", "Embeddings", "Python"],
  },
];
