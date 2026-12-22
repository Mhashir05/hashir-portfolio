import { getAbout } from "@/lib/content";
import { Written } from "./reveal";
import SectionHeading from "./SectionHeading";

export default async function About() {
  const { title: aboutTitle, paragraphs: aboutParagraphs, focusAreas, languages } = await getAbout();

  return (
    <section id="about" aria-labelledby="about-title" className="ea-section">
      <div className="ea-section-wrap">
        <SectionHeading id="about-title" index="01" label="About" title={aboutTitle} />

        <div className="ea-split">
          <div className="ea-prose">
            {aboutParagraphs.map((paragraph, index) => (
              <Written key={paragraph} as="p" delay={0.1 + index * 0.1}>
                {paragraph}
              </Written>
            ))}
            {languages.length > 0 && (
              <Written as="p" delay={0.1 + aboutParagraphs.length * 0.1} className="ea-about-languages">
                <span className="ea-about-languages-label">Languages</span>
                <span>{languages.map((language) => `${language.name} (${language.level})`).join(" · ")}</span>
              </Written>
            )}
          </div>

          <ol className="ea-focus-grid">
            {focusAreas.map((area, index) => (
              <Written key={area.title} as="li" delay={0.15 + index * 0.08} className="ea-focus-item">
                <span className="ea-mono-index">{String(index + 1).padStart(2, "0")}</span>
                <span className="ea-focus-title">{area.title}</span>
                <span className="ea-focus-detail">{area.detail}</span>
              </Written>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
