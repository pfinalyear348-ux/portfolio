import { useCallback, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar';
import HeroSection from '../components/HeroSection';
import MarqueeBanner from '../components/MarqueeBanner';
import AboutSection from '../components/AboutSection';
import ProjectGallery from '../components/ProjectGallery';
import MoreProjects from '../components/MoreProjects';
import Certifications from '../components/Certifications';
import Highlights from '../components/Highlights';
import Moments from '../components/Moments';
import TechStack from '../components/TechStack';
import TechnicalCapabilities from '../components/TechnicalCapabilities';
import Footer from '../components/Footer';
import useLenis from '../hooks/useLenis';
import usePauseOffscreen from '../hooks/usePauseOffscreen';

// The home page: each line below is one section, in order.
export default function Home() {
  const navigate = useNavigate();
  const location = useLocation();
  const pageRef = useRef(null);
  useLenis(false); // smooth scrolling
  usePauseOffscreen(pageRef);

  // Open a project on top of the home page.
  const openProject = useCallback((project) => {
    navigate(`/projects/${project.slug}`, { state: { backgroundLocation: location } });
  }, [navigate, location]);

  return (
    <div ref={pageRef} className="bg-[#FAF9F6] text-black relative overflow-x-clip">
      <Navbar />
      <HeroSection isRevealed={true} />
      <MarqueeBanner />
      <AboutSection />
      <div id="project-section" className="bg-neutral-900">
        <ProjectGallery onOpenProject={openProject} />
        <MoreProjects />
      </div>
      <Highlights />
      <Certifications />
      <Moments />
      <TechStack />
      <TechnicalCapabilities />
      <Footer />
    </div>
  );
}
