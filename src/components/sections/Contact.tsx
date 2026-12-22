import { getProfile } from "@/lib/content";
import ContactForm from "./ContactForm";
import { Written } from "./reveal";
import SectionHeading from "./SectionHeading";

export default async function Contact() {
  const profile = await getProfile();
  const channels = [
    { label: "Email", value: profile.email, href: `mailto:${profile.email}` },
    { label: "Phone", value: profile.phone, href: `tel:${profile.phone.replace(/\s+/g, "")}` },
    { label: "LinkedIn", value: "muhammad-hashir", href: profile.linkedin },
    { label: "GitHub", value: "Mhashir05", href: profile.github },
  ];

  return (
    <section id="contact" aria-labelledby="contact-title" className="ea-section">
      <div className="ea-section-wrap">
        <SectionHeading id="contact-title" index="06" label="Contact" title="Let’s build something" />

        <div className="ea-split">
          <div>
            <Written as="p" className="ea-contact-lead">
              I&apos;m open to junior Full-Stack, Cloud and DevOps roles. Send me a message and I&apos;ll get back to
              you.
            </Written>
            <ul className="ea-channels">
              {channels.map((channel, index) => (
                <Written key={channel.label} as="li" delay={0.08 * index} className="ea-channel">
                  <span className="ea-channel-label">{channel.label}</span>
                  <a
                    href={channel.href}
                    target={channel.href.startsWith("http") ? "_blank" : undefined}
                    rel={channel.href.startsWith("http") ? "noreferrer" : undefined}
                    className="ea-link ea-channel-value"
                  >
                    {channel.value}
                  </a>
                </Written>
              ))}
            </ul>
          </div>

          <Written delay={0.1}>
            <ContactForm />
          </Written>
        </div>
      </div>
    </section>
  );
}
