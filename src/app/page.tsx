import Navbar from "@/components/layout/Navbar";
import HeroSection from "@/components/hero/HeroSection";
import AboutSection from "@/components/about/AboutSection";
import SkillsGrid from "@/components/skills/SkillsGrid";
import JourneyTimeline from "@/components/journey/JourneyTimeline";
import ProjectsGrid from "@/components/projects/ProjectsGrid";
import OpenSourceWidget from "@/components/opensource/OpenSourceWidget";
import ArcadeHub from "@/components/arcade/ArcadeHub";
import TeachingPlaylist from "@/components/teaching/TeachingPlaylist";
import ContactSection from "@/components/contact/ContactSection";
import Footer from "@/components/layout/Footer";
import { ScrollProgress } from "@/components/ui/ScrollProgress";

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <Navbar />

      <main
        id="main-content"
        className="relative z-10 min-h-screen overflow-x-clip bg-[var(--color-bg-primary)]"
      >
        <HeroSection />
        <AboutSection />
        <SkillsGrid />
        <JourneyTimeline />
        <ProjectsGrid />
        <OpenSourceWidget />
        <ArcadeHub />
        <TeachingPlaylist />
        <ContactSection />
      </main>

      <Footer />
    </>
  );
}
