import { getServices } from "@/lib/content";
import { Written } from "./reveal";
import SectionHeading from "./SectionHeading";

export default async function Services() {
  const services = await getServices();

  return (
    <section id="services" aria-labelledby="services-title" className="ea-section">
      <div className="ea-section-wrap">
        <SectionHeading id="services-title" index="04" label="Services" title="What I can do for you" />

        <ol className="ea-service-list">
          {services.map((service, index) => (
            <Written key={service.title} as="li" delay={0.06 * index} className="ea-service-row">
              <span className="ea-service-index">{String(index + 1).padStart(2, "0")}</span>
              <h3 className="ea-service-title">{service.title}</h3>
              <div className="ea-service-body">
                <p>{service.description}</p>
                <ul className="ea-chip-list" aria-label={`${service.title} tools`}>
                  {service.tags.map((tag) => (
                    <li key={tag} className="ea-chip ea-chip-small">
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>
            </Written>
          ))}
        </ol>
      </div>
    </section>
  );
}
