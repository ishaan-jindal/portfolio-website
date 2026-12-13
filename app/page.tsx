import type { Metadata } from "next";
import HeroSection from './components/sections/HeroSection';
import ProjectsSection from './components/sections/ProjectsSection';
import TerminalSection from './components/sections/TerminalSection';
import QuestsSection, { questCount } from './components/sections/QuestsSection';
import SkillsSection from './components/sections/SkillsSection';
import ContactSection from './components/sections/ContactSection';
import MarqueeBand from './components/sections/MarqueeBand';
import StatsBand from './components/sections/StatsBand';
import MascotBand from './components/sections/MascotBand';
import Footer from './components/layout/Footer';
import { DrawRule } from './components/utils/motion';
import { getProjects } from './lib/projects';
import { getSkills } from './lib/skills';

// CSP nonces require dynamic rendering so Next can inject them per-request
export const dynamic = "force-dynamic";

// Canonical lives on the home page, not the root layout: a layout-level
// canonical would silently point every future page at "/" .
export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  const projects = getProjects();
  const skills = getSkills();
  const tools = skills.reduce((n, group) => n + group.items.length, 0);

  return (
    <div className="w-full flex-1">
      <div className="site-container">
        <section id="about" className="pb-[var(--section-y)] pt-28">
          <HeroSection />
        </section>
      </div>

      <MarqueeBand />

      <div className="site-container">
        <section id="projects" className="py-[var(--section-y)]">
          <ProjectsSection projects={projects} />
        </section>

        <StatsBand
          projects={projects.length}
          tools={tools}
          groups={skills.length}
          quests={questCount}
        />

        <section id="terminal" className="py-[var(--section-y)]">
          <TerminalSection projects={projects} />
        </section>
      </div>

      <MascotBand />

      <div className="site-container">
        <section id="quests" className="py-[var(--section-y)]">
          <QuestsSection />
        </section>

        <DrawRule />

        <div className="relative grid lg:grid-cols-[1.45fr_1fr]">
          <DrawRule
            direction="y"
            className="absolute inset-y-0 left-[59.18%] hidden lg:block"
          />
          <section
            id="skills"
            className="py-[var(--section-y)] lg:pr-14"
          >
            <SkillsSection />
          </section>

          <section
            id="contact"
            className="hairline-top py-[var(--section-y)] lg:border-t-0 lg:pl-14"
          >
            <ContactSection />
          </section>
        </div>
      </div>

      <Footer />
    </div>
  );
}
