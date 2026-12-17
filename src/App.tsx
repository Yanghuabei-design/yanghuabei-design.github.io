import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { BackToTop } from './components/BackToTop';
import { HeroSection } from './sections/HeroSection';
import { ResearchSection } from './sections/ResearchSection';
import { PublicationsSection } from './sections/PublicationsSection';
import { ProjectsSection } from './sections/ProjectsSection';
import { JourneySection } from './sections/JourneySection';
import { MatesSection } from './sections/MatesSection';

export function App() {
  return (
    <div className="relative min-h-screen bg-[#0B1014] text-[#E5E8E6]">
      {/* Subtle darkroom film grain overlay matching portrait aesthetic */}
      <div aria-hidden="true" className="film-grain" />

      {/* Fixed Editorial Top Navigation */}
      <Navbar />

      {/* Continuous Single-Page Narrative */}
      <main>
        <HeroSection />
        <ResearchSection />
        <PublicationsSection />
        <ProjectsSection />
        <JourneySection />
        <MatesSection />
      </main>

      {/* Minimalist Closing Colophon */}
      <Footer />

      {/* Back to Top Control */}
      <BackToTop />
    </div>
  );
}

export default App;
