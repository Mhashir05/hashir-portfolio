import type { Project } from "@/content/projects";
import { profile } from "@/content/hero";
import ProjectGallery from "./ProjectGallery";
import { Written } from "./motion";
import SectionHeading from "./SectionHeading";

export default function Projects({ projects }: { projects: Project[] }) {
  return (
    <section id="projects" aria-labelledby="projects-title" className="ea-section">
      <div className="ea-section-wrap">
        <SectionHeading id="projects-title" index="03" label="Projects" title="Things I have built" />

        <ProjectGallery projects={projects} />

        <Written as="p" className="ea-section-note">
          More experiments live on{" "}
          <a href={profile.github} target="_blank" rel="noreferrer" className="ea-text-link">
            GitHub
          </a>
          .
        </Written>
      </div>
    </section>
  );
}
