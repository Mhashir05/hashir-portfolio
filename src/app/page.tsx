import Elias from "@/components/ui/elias-author-hero";
import About from "@/components/sections/About";
import Contact from "@/components/sections/Contact";
import Cv from "@/components/sections/Cv";
import Footer from "@/components/sections/Footer";
import { MotionProvider } from "@/components/sections/motion";
import Projects from "@/components/sections/Projects";
import Services from "@/components/sections/Services";
import Skills from "@/components/sections/Skills";
import {
  commitLog,
  intro,
  navCta,
  navLinks,
  navStatus,
  profile,
  projectCard,
  socialLinks,
} from "@/content/hero";
import { projects } from "@/content/projects";
import { withScreenshots } from "@/lib/project-screenshots";

export default function Home() {
  const projectsWithScreenshots = withScreenshots(projects);

  return (
    <Elias
      brand={{ name: profile.wordmark, href: "#top" }}
      navLinks={navLinks}
      navCta={navCta}
      navStatus={navStatus}
      name={profile.name}
      intro={intro}
      projects={projectsWithScreenshots}
      projectCard={projectCard}
      commitLog={commitLog}
      socialLinks={socialLinks}
    >
      <MotionProvider>
        <About />
        <Skills />
        <Projects projects={projectsWithScreenshots} />
        <Services />
        <Cv />
        <Contact />
        <Footer />
      </MotionProvider>
    </Elias>
  );
}
