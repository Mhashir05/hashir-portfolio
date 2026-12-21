import Elias from "@/components/ui/elias-author-hero";
import About from "@/components/sections/About";
import Contact from "@/components/sections/Contact";
import Cv from "@/components/sections/Cv";
import Footer from "@/components/sections/Footer";
import { MotionProvider } from "@/components/sections/motion";
import Projects from "@/components/sections/Projects";
import Services from "@/components/sections/Services";
import Skills from "@/components/sections/Skills";
import { getHero, getProfile } from "@/lib/content";
import { commitLogLabels, navCta, navLinks, selectedWork, socialLinksFor } from "@/lib/site";

export default async function Home() {
  const [profile, hero] = await Promise.all([getProfile(), getHero()]);

  return (
    <Elias
      brand={{ name: profile.wordmark, href: "#top" }}
      navLinks={navLinks}
      navCta={navCta}
      navStatus={{ label: hero.status, detail: "" }}
      name={profile.name}
      intro={{ roles: [...hero.roles], headline: [...hero.headline], description: hero.description }}
      work={selectedWork}
      commitLog={{ ...commitLogLabels, messages: [...hero.commitMessages] }}
      socialLinks={socialLinksFor(profile)}
    >
      <MotionProvider>
        <About />
        <Skills />
        <Projects />
        <Services />
        <Cv />
        <Contact />
        <Footer />
      </MotionProvider>
    </Elias>
  );
}
