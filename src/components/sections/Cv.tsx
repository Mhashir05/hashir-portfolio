import Link from "next/link";
import { InkButton } from "@/components/ui/elias-author-hero";
import { getEducation, getExperience, getProfile, getTraining } from "@/lib/content";
import type { TimelineEntry } from "@/lib/content-types";
import PdfPreview from "./PdfPreview";
import { Written } from "./reveal";
import SectionHeading from "./SectionHeading";

function Timeline({ title, entries }: { title: string; entries: TimelineEntry[] }) {
  return (
    <div className="ea-timeline">
      <Written as="p" className="ea-timeline-title">
        {title}
      </Written>
      <ol>
        {entries.map((entry, index) => (
          <Written key={`${entry.title}-${entry.period ?? entry.place}`} as="li" delay={0.06 * index} className="ea-timeline-item">
            {entry.period && <span className="ea-timeline-period">{entry.period}</span>}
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

export default async function Cv() {
  const [profile, experience, education, training] = await Promise.all([
    getProfile(),
    getExperience(),
    getEducation(),
    getTraining(),
  ]);

  return (
    <section id="cv" aria-labelledby="cv-title" className="ea-section">
      <div className="ea-section-wrap">
        <SectionHeading id="cv-title" index="05" label="CV" title="Experience and education" />

        <div className="ea-cv">
          <div className="ea-cv-timelines">
            <Timeline title="Experience" entries={experience} />
            <Timeline title="Education" entries={education} />
            {training.length > 0 && <Timeline title="Training" entries={training} />}
          </div>

          <Written className="ea-cv-preview">
            <div className="ea-cv-paper">
              <PdfPreview
                file={profile.resume}
                title="Resume"
                meta={`PDF · ${profile.name.first} ${profile.name.last}`}
                frameTitle="Resume preview"
                actions={
                  <>
                    <InkButton label="Open" href={profile.resume} icon="up-right" external />
                    <a href={profile.resume} download={profile.resumeDownloadName} className="ea-text-link">
                      Download
                    </a>
                  </>
                }
              />
            </div>
            <div className="ea-cv-actions">
              <InkButton label="Download CV" href={profile.resume} download={profile.resumeDownloadName} className="ea-cv-download" />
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
