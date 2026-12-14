import Link from "next/link";
import { InkButton } from "@/components/ui/elias-author-hero";
import { education, experience, type TimelineEntry } from "@/content/experience";
import { profile } from "@/content/hero";
import { Written } from "./motion";
import SectionHeading from "./SectionHeading";

function Timeline({ title, entries }: { title: string; entries: TimelineEntry[] }) {
  return (
    <div className="ea-timeline">
      <Written as="p" className="ea-timeline-title">
        {title}
      </Written>
      <ol>
        {entries.map((entry, index) => (
          <Written key={`${entry.title}-${entry.period}`} as="li" delay={0.06 * index} className="ea-timeline-item">
            <span className="ea-timeline-period">{entry.period}</span>
            <div>
              <h3 className="ea-timeline-role">{entry.title}</h3>
              <p className="ea-timeline-place">
                {entry.place}
                {entry.location && <span className="text-ea-muted">{` · ${entry.location}`}</span>}
              </p>
              {entry.points.length > 0 && (
                <ul className="ea-timeline-points">
                  {entry.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              )}
            </div>
          </Written>
        ))}
      </ol>
    </div>
  );
}

export default function Cv() {
  return (
    <section id="cv" aria-labelledby="cv-title" className="ea-section">
      <div className="ea-section-wrap">
        <SectionHeading id="cv-title" index="05" label="CV" title="Experience and education" />

        <div className="ea-cv">
          <div className="ea-cv-timelines">
            <Timeline title="Experience" entries={experience} />
            <Timeline title="Education" entries={education} />
          </div>

          <Written className="ea-cv-preview">
            <div className="ea-cv-paper">
              <iframe src={`${profile.resume}#toolbar=0&navpanes=0&view=FitH`} title="Resume preview" loading="lazy" />
            </div>
            <div className="ea-cv-actions">
              <InkButton label="Download CV" href={profile.resume} download />
              <Link href="/certificates" className="ea-text-link">
                View certificates
              </Link>
            </div>
          </Written>
        </div>
      </div>
    </section>
  );
}
