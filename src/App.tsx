import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import ExperienceSection from './components/ExperienceSection';
import ProjectsSection from './components/ProjectsSection';
import SkillsSection from './components/SkillsSection';
import ResearchSection from './components/ResearchSection';
import AchievementsSection from './components/AchievementsSection';
import CertificationsSection from './components/CertificationsSection';
import LeadershipSection from './components/LeadershipSection';
import ContactSection from './components/ContactSection';
import CertificateModal, { PreviewModalData } from './components/CertificateModal';
import ProjectModal from './components/ProjectModal';
import { ProjectItem } from './data/portfolioData';

export function App() {
  const [modalData, setModalData] = useState<PreviewModalData | null>(null);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowBackToTop(window.scrollY > 520);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const sections = document.querySelectorAll('.reveal-section');
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || !('IntersectionObserver' in window)) {
      sections.forEach((sec) => sec.classList.add('is-visible'));
      return () => window.removeEventListener('scroll', onScroll);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );

    sections.forEach((sec) => observer.observe(sec));

    return () => {
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
    };
  }, []);

  const handleOpenCertificate = (
    title: string,
    subtitle: string,
    url: string,
    type: 'image' | 'pdf'
  ) => {
    setModalData({ title, subtitle, url, type });
  };

  const handleOpenImage = (title: string, caption: string, url: string) => {
    setModalData({ title, subtitle: caption, url, type: 'image' });
  };

  return (
    <div className="min-h-screen bg-white text-[#111827]">
      <Navbar />

      <main id="main-content">
        <HeroSection />
        <AboutSection />
        <ExperienceSection onOpenCertificate={handleOpenCertificate} />
        <ProjectsSection
          onOpenImage={handleOpenImage}
          onSelectProject={(project) => setSelectedProject(project)}
        />
        <SkillsSection />
        <ResearchSection />
        <AchievementsSection />
        <CertificationsSection onOpenCertificate={handleOpenCertificate} />
        <LeadershipSection onOpenImage={handleOpenImage} />
      </main>

      <ContactSection />

      {showBackToTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
          className="btn-interactive fixed right-6 bottom-6 z-40 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#BAE6FD] bg-white/95 text-[#111827] shadow-[0_8px_24px_rgba(15,23,42,0.12)] backdrop-blur-sm hover:border-[#059669] hover:bg-[#EEFDF4] hover:text-[#059669]"
        >
          <ArrowUp className="h-4 w-4" strokeWidth={2.25} />
        </button>
      )}

      <CertificateModal modalData={modalData} onClose={() => setModalData(null)} />
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </div>
  );
}

export default App;
