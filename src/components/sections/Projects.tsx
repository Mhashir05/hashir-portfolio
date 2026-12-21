import { getProfile, getProjects } from "@/lib/content";
import ProjectShowcase from "./ProjectShowcase";
import { Written } from "./reveal";
import SectionHeading from "./SectionHeading";

export default async function Projects() {
  const [profile, projects] = await Promise.all([getProfile(), getProjects()]);

  return (
    <section id="projects" aria-labelledby="projects-title" className="ea-section">
      <div className="ea-section-wrap">
        <SectionHeading id="projects-title" index="03" label="Projects" title="Things I have built" />
      </div>

      <ProjectShowcase projects={projects} owner={`${profile.name.first} ${profile.name.last}`} />

      <div className="ea-section-wrap">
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
