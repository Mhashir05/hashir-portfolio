import Elias from "@/components/ui/elias-author-hero";
import type { EliasProps } from "@/components/ui/elias-author-hero";

const PLACEHOLDER_BOOKS: NonNullable<EliasProps["books"]> = [
  {
    label: "Featured project",
    title: "Lux Resin",
    coverLines: ["Lux", "Resin"],
    topics: ["Web", "Cloud"],
    art: "sunrise",
    colors: { cover: "#f8dccb", type: "#171412", spine: "#ff9f80" },
    chapter: "Project",
    chapterTitle: "E-Commerce Catalogue Platform",
    text: "Placeholder text. Project summary goes here.",
  },
  {
    label: "Project",
    title: "NIT-MMF Landing Page",
    coverLines: ["NIT", "MMF"],
    topics: ["Web"],
    art: "lamp",
    colors: { cover: "#d3e3d2", type: "#171412", spine: "#8fb59a" },
    chapter: "Project",
    chapterTitle: "National Investment Trust",
    text: "Placeholder text. Project summary goes here.",
  },
  {
    label: "Project",
    title: "EventBridge AI",
    coverLines: ["Event", "Bridge", "AI"],
    topics: ["AI"],
    art: "path",
    colors: { cover: "#e2daf0", type: "#171412", spine: "#b4a6d8" },
    chapter: "Project",
    chapterTitle: "Final Year Project",
    text: "Placeholder text. Project summary goes here.",
  },
  {
    label: "Project",
    title: "AI Vehicle Classification",
    coverLines: ["Vehicle", "Classi-", "fication"],
    topics: ["AI"],
    art: "days",
    colors: { cover: "#d3e6f1", type: "#171412", spine: "#a3c8de" },
    chapter: "Project",
    chapterTitle: "Machine Learning",
    text: "Placeholder text. Project summary goes here.",
  },
];

export default function Home() {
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
      books={PLACEHOLDER_BOOKS}
      bookCard={{ href: "#projects", open: "Open", close: "Close and show the next project", folio: "1" }}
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
