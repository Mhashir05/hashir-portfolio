"use client";

import { AnimatePresence, m, useReducedMotion } from "motion/react";
import Image from "next/image";
import { useState } from "react";
import { InkButton } from "@/components/ui/elias-author-hero";
import { projectCategories, type Project } from "@/content/projects";
import { EASE } from "./motion";

type Filter = (typeof projectCategories)[number];

function ProjectVisual({ project }: { project: Project }) {
  if (project.screenshot) {
    return (
      <Image
        src={project.screenshot}
        alt={`Screenshot of ${project.title}`}
        fill
        sizes="(min-width: 1024px) 50vw, 100vw"
        className="object-cover object-top"
      />
    );
  }

  return (
    <span aria-hidden className="ea-project-placeholder">
      <span className="ea-project-browser">
        <span />
        <span />
        <span />
        <span className="ea-project-url">{`${project.slug}.app`}</span>
      </span>
      <span className="ea-project-placeholder-title">{project.title}</span>
    </span>
  );
}

export default function ProjectGallery({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<Filter>("All");
  const reduceMotion = useReducedMotion();

  const visible = filter === "All" ? projects : projects.filter((project) => project.categories.includes(filter));

  return (
    <>
      <div role="group" aria-label="Filter projects" className="ea-filter">
        {projectCategories.map((category) => (
          <button
            key={category}
            type="button"
            aria-pressed={filter === category}
            className="ea-filter-button"
            onClick={() => setFilter(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <p className="sr-only" aria-live="polite">
        {`${visible.length} ${visible.length === 1 ? "project" : "projects"} shown`}
      </p>

      <ul className="ea-project-grid">
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((project, index) => (
            <m.li
              key={project.slug}
              layout={!reduceMotion}
              className={project.featured ? "ea-project-card is-featured" : "ea-project-card"}
              initial={reduceMotion ? false : { opacity: 0, transform: "translateY(24px)" }}
              whileInView={{ opacity: 1, transform: "translateY(0px)" }}
              exit={reduceMotion ? undefined : { opacity: 0, transform: "scale(0.97)" }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, ease: EASE, delay: reduceMotion ? 0 : (index % 2) * 0.08 }}
            >
              <article aria-labelledby={`project-${project.slug}`}>
                <div className="ea-project-visual">
                  <ProjectVisual project={project} />
                </div>

                <div className="ea-project-meta">
                  <span className="ea-mono-index">{String(projects.indexOf(project) + 1).padStart(2, "0")}</span>
                  <span>{project.label}</span>
                  {project.status && <span className="ea-project-status">{project.status}</span>}
                </div>

                <h3 id={`project-${project.slug}`} className="ea-project-title">
                  {project.title}
                </h3>
                <p className="ea-project-summary">{project.summary}</p>

                <ul className="ea-chip-list" aria-label={`${project.title} stack`}>
                  {project.stack.map((item) => (
                    <li key={item} className="ea-chip ea-chip-small">
                      {item}
                    </li>
                  ))}
                </ul>

                {(project.liveUrl || project.githubUrl) && (
                  <div className="ea-project-links">
                    {project.liveUrl && <InkButton label="Visit live site" href={project.liveUrl} icon="up-right" external />}
                    {project.githubUrl && (
                      <a href={project.githubUrl} target="_blank" rel="noreferrer" className="ea-text-link">
                        Source on GitHub
                      </a>
                    )}
                  </div>
                )}
              </article>
            </m.li>
          ))}
        </AnimatePresence>
      </ul>
    </>
  );
}
