import type { EliasCommitLog, EliasNavItem, EliasSocialLink } from "@/components/ui/elias-author-hero";
import type { Profile } from "./content-types";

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

export const selectedWork = { label: "Selected work", href: "#projects" };

export const commitLogLabels: Omit<EliasCommitLog, "messages"> = {
  eyebrow: "Commit log",
  command: "git commit -m",
  stamp: "Ship it",
  steps: ["Build", "Test", "Deploy"],
  live: "Live",
  counter: "Commit",
};

export const socialLinksFor = (profile: Profile): EliasSocialLink[] => [
  { label: "LinkedIn", href: profile.linkedin },
  { label: "GitHub", href: profile.github },
];
