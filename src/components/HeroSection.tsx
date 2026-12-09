import React from 'react';
import { ArrowDown, Download, MapPin } from 'lucide-react';
import { SITE_CONFIG } from '../data/portfolioData';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';

const HeroSection: React.FC = () => {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-[#E5E7EB] bg-gradient-to-br from-[#ECFDF5] via-[#F5FBF8] to-[#EFF6FF] py-14 sm:py-20 lg:py-24"
    >
      {/* Ambient Color Glow Blobs */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="animate-orb absolute -top-24 -left-24 h-72 w-72 rounded-full bg-[#00F0A0]/20 blur-3xl" />
        <div className="animate-orb-reverse absolute top-12 right-10 h-80 w-80 rounded-full bg-[#38BDF8]/20 blur-3xl" />
        <div className="animate-orb absolute -bottom-24 left-1/3 h-64 w-64 rounded-full bg-[#818CF8]/15 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Content */}
          <div className="lg:col-span-7">
            <div className="hero-enter-1 inline-flex items-center gap-2 rounded-full border border-[#BAE6FD] bg-white/95 px-3.5 py-1.5 text-xs font-medium text-[#065F46] shadow-[0_2px_8px_rgba(14,165,233,0.08)]">
              <MapPin className="h-3.5 w-3.5 text-[#0284C7]" strokeWidth={2} />
              <span>{SITE_CONFIG.availability}</span>
            </div>

            <h1 className="hero-enter-1 mt-5 font-display text-5xl font-bold tracking-[-0.025em] text-[#111827] sm:text-6xl lg:text-[4.25rem] lg:leading-[1.05]">
              {SITE_CONFIG.fullName}
            </h1>

            <p className="hero-enter-2 mt-3 bg-gradient-to-r from-[#047857] via-[#0284C7] to-[#4F46E5] bg-clip-text font-display text-xl font-bold text-transparent sm:text-2xl">
              {SITE_CONFIG.headline}
            </p>

            <p className="hero-enter-3 mt-5 max-w-xl text-base leading-relaxed text-[#4B5563] sm:text-lg">
              {SITE_CONFIG.heroIntro}
            </p>

            {/* Primary Actions */}
            <div className="hero-enter-4 mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="btn-interactive btn-sheen inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#111827] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#1F2937]"
              >
                <span>View Projects</span>
                <ArrowDown className="btn-icon-shift h-4 w-4 text-[#00F0A0]" strokeWidth={2} />
              </a>

              <a
                href={SITE_CONFIG.resumeUrl}
                download={SITE_CONFIG.resumeFilename}
                className="btn-interactive btn-sheen inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[#059669]/25 bg-gradient-to-r from-[#00F0A0] to-[#34D399] px-6 py-2.5 text-sm font-semibold text-[#0F172A] hover:brightness-105"
              >
                <Download className="btn-icon-shift h-4 w-4" strokeWidth={2} />
                <span>Download Resume</span>
              </a>

              <div className="flex items-center gap-2.5 sm:ml-1">
                <a
                  href={SITE_CONFIG.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  className="btn-interactive inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#DBEAFE] bg-white px-4 py-2 text-sm font-medium text-[#111827] shadow-[0_1px_2px_rgba(15,23,42,0.04)] hover:border-[#0A66C2]/50 hover:bg-[#F0F9FF]"
                >
                  <LinkedInIcon className="h-4 w-4 text-[#0A66C2]" />
                  <span>LinkedIn</span>
                </a>

                <a
                  href={SITE_CONFIG.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                  className="btn-interactive inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#E5E7EB] bg-white px-4 py-2 text-sm font-medium text-[#111827] shadow-[0_1px_2px_rgba(15,23,42,0.04)] hover:border-[#6366F1]/40 hover:bg-[#EEF2FF]"
                >
                  <GitHubIcon className="h-4 w-4 text-[#111827]" />
                  <span>GitHub</span>
                </a>
              </div>
            </div>

            {/* Factual Quick Proof Bar for Recruiters */}
            <div className="hero-enter-4 mt-8 flex flex-wrap items-center gap-2.5 border-t border-[#E5E7EB]/80 pt-5 text-xs font-medium text-[#374151]">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D1FAE5] bg-white/90 px-3 py-1">
                <span className="h-1.5 w-1.5 rounded-full bg-[#059669]" />
                <span>4 AI &amp; ML Internships</span>
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#BAE6FD] bg-white/90 px-3 py-1">
                <span className="h-1.5 w-1.5 rounded-full bg-[#0284C7]" />
                <span>B.E. CSE (Cybersecurity Hons) · 8.64 CGPA</span>
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FDE68A] bg-white/90 px-3 py-1">
                <span className="h-1.5 w-1.5 rounded-full bg-[#D97706]" />
                <span>Niral Thiruvizha Top 250 · ₹15K Award</span>
              </span>
            </div>
          </div>

          {/* Right Portrait */}
          <div className="hero-enter-4 lg:col-span-5">
            <div className="card-interactive group mx-auto max-w-sm rounded-3xl bg-gradient-to-br from-[#00F0A0]/60 via-[#38BDF8]/50 to-[#6366F1]/50 p-[2.5px] shadow-[0_16px_40px_rgba(14,165,233,0.12)] lg:ml-auto">
              <div className="overflow-hidden rounded-[22px] bg-white p-2">
                <div className="overflow-hidden rounded-2xl bg-[#F7F8FA]">
                  <img
                    src={SITE_CONFIG.profileImageUrl}
                    alt="Dhanuja KSE professional portrait"
                    className="aspect-[4/4.6] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.025]"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
