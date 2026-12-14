import Elias from "@/components/ui/elias-author-hero";
import { projects } from "@/content/projects";
import { withScreenshots } from "@/lib/project-screenshots";

export default function Home() {
  const projectsWithScreenshots = withScreenshots(projects);

  return (
    <Elias
      brand={{ name: "Hashir", href: "#top" }}
      navLinks={{
        left: [
          { label: "About", href: "#about" },
          { label: "Skills", href: "#skills" },
        ],
        right: [
          { label: "Projects", href: "#projects" },
          { label: "Services", href: "#services" },
        ],
      }}
      navCta={{ label: "Contact", href: "#contact" }}
      navStatus={{ label: "Open to work", detail: "" }}
      name={{ first: "Muhammad", last: "Hashir" }}
      intro={{
        roles: ["Role one", "Role two", "Role three"],
        headline: ["Placeholder headline", "line two goes", "here."],
        description: "Placeholder description. One or two lines about what I build.",
      }}
      projects={projectsWithScreenshots}
      projectCard={{ href: "#projects", open: "Open", close: "Close and show the next project" }}
      letter={{
        eyebrow: "Commit log",
        greeting: "git commit -m",
        stamp: "Ship it",
        postmark: "Live",
        seal: "H",
        sealing: "Deployed",
        messages: [
          "Automate everything I do twice",
          "Learn Kubernetes beyond the tutorials",
          "Ship one real project every month",
          "Write code I'm proud to read later",
        ],
        counter: "Commit",
      }}
      socialLinks={[
        { label: "LinkedIn", href: "https://www.linkedin.com/in/muhammad-hashir-9b7a162a5" },
        { label: "GitHub", href: "https://github.com/Mhashir05" },
      ]}
    />
  );
}
