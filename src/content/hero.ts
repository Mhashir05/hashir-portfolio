import type { EliasCommitLog, EliasNavItem, EliasSocialLink } from "@/components/ui/elias-author-hero";

export const profile = {
  name: { first: "Muhammad", last: "Hashir" },
  wordmark: "Hashir",
  location: "Karachi, Pakistan",
  email: "hashirn77@gmail.com",
  linkedin: "https://www.linkedin.com/in/muhammad-hashir-9b7a162a5",
  github: "https://github.com/Mhashir05",
  resume: "/resume.pdf",
};

export const navLinks: { left: EliasNavItem[]; right: EliasNavItem[] } = {
  left: [
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
  ],
  right: [
    { label: "Projects", href: "#projects" },
    { label: "Services", href: "#services" },
  ],
};

export const navCta = { label: "Contact", href: "#contact" };

export const navStatus = { label: "Open to work", detail: "" };

export const placeholderHeadline = ["Placeholder headline:", "replace with my own", "three lines."];

export const placeholderDescription =
  "Placeholder description: one or two lines about what I build, to be written by me.";

export const intro = {
  roles: ["Full-Stack", "Cloud", "DevOps"],
  headline: placeholderHeadline,
  description: placeholderDescription,
};

export const commitLog: EliasCommitLog = {
  eyebrow: "Commit log",
  command: "git commit -m",
  stamp: "Ship it",
  steps: ["Build", "Test", "Deploy"],
  live: "Live",
  counter: "Commit",
  messages: [
    "Automate everything I do twice",
    "Learn Kubernetes beyond the tutorials",
    "Ship one real project every month",
    "Write code I'm proud to read later",
  ],
};

export const projectCard = { href: "#projects", open: "Open", close: "Close and show the next project" };

export const socialLinks: EliasSocialLink[] = [
  { label: "LinkedIn", href: profile.linkedin },
  { label: "GitHub", href: profile.github },
];
