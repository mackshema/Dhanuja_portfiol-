import React, { useEffect, useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { SITE_CONFIG } from '../data/portfolioData';

const NAV_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
];

const Navbar: React.FC = () => {
  const [activeId, setActiveId] = useState<string>('');
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 16);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: 0 }
    );

    NAV_LINKS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-[#111827] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>

      <header
        className={`sticky top-0 z-50 transition-all duration-200 ${
          scrolled
            ? 'border-b border-[#E5E7EB] bg-white/95 shadow-[0_1px_3px_rgba(15,23,42,0.04)] backdrop-blur-md'
            : 'border-b border-[#E5E7EB]/60 bg-white/90 backdrop-blur-sm'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <a
            href="#top"
            className="font-display text-lg font-bold tracking-[-0.02em] text-[#111827] transition-colors hover:text-[#059669]"
          >
            <span>{SITE_CONFIG.brandName}</span>
          </a>

          <nav aria-label="Primary Navigation" className="hidden items-center gap-1 md:flex">
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  aria-current={isActive ? 'page' : undefined}
                  className={`rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#EEFDF4] text-[#059669]'
                      : 'text-[#4B5563] hover:bg-[#F7F8FA] hover:text-[#111827]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={SITE_CONFIG.resumeUrl}
              download={SITE_CONFIG.resumeFilename}
              className="btn-interactive btn-sheen inline-flex min-h-[40px] items-center gap-2 rounded-full bg-[#111827] px-4 py-2 text-sm font-semibold text-white hover:bg-[#1F2937]"
            >
              <Download className="btn-icon-shift h-4 w-4 text-[#00F0A0]" strokeWidth={2} />
              <span>Resume</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E5E7EB] bg-white text-[#111827] transition-colors hover:bg-[#F7F8FA] md:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="border-t border-[#E5E7EB] bg-white px-4 py-3 md:hidden">
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => {
                const isActive = activeId === link.id;
                return (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    onClick={() => setMobileOpen(false)}
                    className={`flex min-h-[44px] items-center justify-between rounded-xl px-3.5 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#EEFDF4] text-[#059669]'
                        : 'text-[#4B5563] hover:bg-[#F7F8FA] hover:text-[#111827]'
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && <span className="h-2 w-2 rounded-full bg-[#059669]" />}
                  </a>
                );
              })}
            </nav>
          </div>
        )}

        {/* Vibrant Reading Progress Bar */}
        <div
          aria-hidden="true"
          style={{ transform: `scaleX(${scrollProgress})` }}
          className="h-[2.5px] w-full origin-left bg-gradient-to-r from-[#00F0A0] via-[#0EA5E9] to-[#6366F1] transition-transform duration-150 ease-out"
        />
      </header>
    </>
  );
};

export default Navbar;
