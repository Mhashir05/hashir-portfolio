import { skillGroups } from "@/content/skills";
import { Written } from "./motion";
import SectionHeading from "./SectionHeading";

export default function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="ea-section">
      <div className="ea-section-wrap">
        <SectionHeading id="skills-title" index="02" label="Skills" title="Tools I work with" />

        <dl className="ea-skill-list">
          {skillGroups.map((group, index) => (
            <Written key={group.title} delay={0.05 * index} className="ea-skill-row">
              <dt className="ea-skill-group">
                <span className="ea-mono-index">{String(index + 1).padStart(2, "0")}</span>
                {group.title}
              </dt>
              <dd>
                <ul className="ea-chip-list" aria-label={`${group.title} skills`}>
                  {group.skills.map((skill) => (
                    <li key={skill} className="ea-chip">
                      {skill}
                    </li>
                  ))}
                </ul>
              </dd>
            </Written>
          ))}
        </dl>
      </div>
    </section>
  );
}
