import AboutSection from "../components/AboutSection";
import ContactSection from "../components/ContactSection";
import Footer from "../components/Footer";
import HeroSection from "../components/HeroSection";
import Navbar from "../components/Navbar";
import ProjectsSection from "../components/ProjectsSection";
import SkillsSection from "../components/SkillsSection";
import portfolio from "../data/portfolio";

function Home({ theme, onToggleTheme }) {
  return (
    <div className="bg-slate-50 text-stone-900 transition-colors duration-300 dark:bg-slate-950 dark:text-slate-100">
      <Navbar name={portfolio.name} theme={theme} onToggleTheme={onToggleTheme} />
      <main>
        <HeroSection portfolio={portfolio} />
        <AboutSection about={portfolio.about} education={portfolio.education} />
        <ProjectsSection projects={portfolio.projects} />
        <SkillsSection skills={portfolio.skills} />
        <ContactSection email={portfolio.email} socials={portfolio.socials} />
      </main>
      <Footer name={portfolio.name} />
    </div>
  );
}

export default Home;
