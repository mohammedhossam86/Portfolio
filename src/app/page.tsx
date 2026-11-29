import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/hero/HeroSection";
import AboutSection from "@/components/about/AboutSection";
import SkillsGrid from "@/components/skills/SkillsGrid";
import JourneyTimeline from "@/components/journey/JourneyTimeline";
import ProjectsGrid from "@/components/projects/ProjectsGrid";
import OpenSourceWidget from "@/components/opensource/OpenSourceWidget";
import ArcadeHub from "@/components/arcade/ArcadeHub";
import TeachingPlaylist from "@/components/teaching/TeachingPlaylist";
import ContactSection from "@/components/contact/ContactSection";

// =============================================================================
// Home Page — Single Page Application (Mohammed Hossam Portfolio)
// =============================================================================

export default function Home() {
  return (
    <>
      <Navbar />

      <main
        id="main-content"
        className="relative min-h-screen overflow-x-hidden bg-transparent"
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
