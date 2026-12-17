export interface SkillGroup {
  title: string;
  skills: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    title: "Frontend",
    skills: ["React", "Next.js", "TypeScript", "HTML5", "CSS3", "JavaScript", "Tailwind CSS", "Bootstrap", "Responsive Design"],
  },
  {
    title: "Backend / DB",
    skills: ["Node.js", "Prisma", "PostgreSQL", "MySQL", "Firebase", "MongoDB", "SQL Server", "REST APIs"],
  },
  {
    title: "Cloud / DevOps",
    skills: ["Docker", "Kubernetes (basics)", "OpenStack", "AWS (EC2)", "NGINX", "CI/CD (GitHub Actions)", "Linux", "VM Deployment"],
  },
  {
    title: "Testing / SQA",
    skills: ["Manual Testing", "Selenium", "JIRA", "Test Case Writing", "Unit Testing", "Bug Reporting"],
  },
  {
    title: "AI / Python",
    skills: ["Python", "LangChain", "Qdrant (Vector DB)", "Embeddings", "Django (basic)"],
  },
  {
    title: "Cybersecurity",
    skills: ["Ethical Hacking (fundamentals)", "IT Governance", "IT Risk Assessment", "E-Audit", "Audit Documentation"],
  },
  {
    title: "Languages",
    skills: ["JavaScript", "TypeScript", "Python", "Java", "PHP", "HTML", "CSS"],
  },
  {
    title: "Tools",
    skills: ["Git", "GitHub", "VS Code", "MS Office"],
  },
];
