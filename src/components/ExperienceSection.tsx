import React, { useEffect, useRef, useState } from 'react';
import { FileCheck2 } from 'lucide-react';
import { EXPERIENCES, ExperienceItem } from '../data/portfolioData';

interface ExperienceSectionProps {
  onOpenCertificate: (title: string, issuer: string, url: string, type: 'image' | 'pdf') => void;
}

const ExperienceSection: React.FC<ExperienceSectionProps> = ({ onOpenCertificate }) => {
  const timelineRef = useRef<HTMLDivElement>(null);
  const [timelineVisible, setTimelineVisible] = useState(false);

  useEffect(() => {
    const el = timelineRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !('IntersectionObserver' in window)) {
      setTimelineVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setTimelineVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleViewCert = (exp: ExperienceItem) => {
    if (!exp.certificateUrl || !exp.certificateType) return;
    onOpenCertificate(
      `${exp.role} — Completion Certificate`,
      exp.company,
      exp.certificateUrl,
      exp.certificateType
    );
  };

  return (
    <section
      id="experience"
      className="reveal-section border-b border-[#E5E7EB] bg-[#F7F8FA] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-bold tracking-[-0.015em] text-[#111827] sm:text-4xl">
            Internship Experience
          </h2>
          <p className="mt-3 text-base text-[#4B5563]">
            Practical engineering across AI systems, machine learning models, R&amp;D architecture, and analytics.
          </p>
        </div>

        <div
          ref={timelineRef}
          className={`relative mt-10 space-y-6 ${timelineVisible ? 'timeline-visible' : ''}`}
        >
          {/* Animated Vertical Timeline Track */}
          <div
            aria-hidden="true"
            className="timeline-track absolute top-6 bottom-6 left-6 hidden w-[2px] bg-gradient-to-b from-[#059669] via-[#0EA5E9] to-[#6366F1] md:block"
          />

          {EXPERIENCES.map((exp, idx) => (
            <article
              key={exp.id}
              style={{ transitionDelay: `${idx * 120}ms` }}
              className="timeline-card relative rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-[0_2px_10px_rgba(15,23,42,0.03)] hover:-translate-y-0.5 hover:border-[#0EA5E9]/45 hover:shadow-[0_12px_30px_rgba(15,23,42,0.07)] sm:p-7 md:ml-14"
            >
              <span
                aria-hidden="true"
                className="timeline-dot absolute top-9 -left-[39px] hidden h-3.5 w-3.5 rounded-full border-2 border-white bg-gradient-to-br from-[#059669] to-[#0EA5E9] md:block"
              />

              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                <div className="flex items-start gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[#E5E7EB] bg-white p-1.5">
                    <img
                      src={exp.logoUrl}
                      alt={exp.logoAlt}
                      loading="lazy"
                      className="h-full w-full object-contain"
                    />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-display text-xl font-bold text-[#111827]">
                        {exp.role}
                      </h3>
                      {exp.workType && (
                        <span
                          className={`rounded-full border px-2.5 py-0.5 text-xs font-medium ${
                            exp.workType.toLowerCase().includes('remote')
                              ? 'border-[#BAE6FD] bg-[#F0F9FF] text-[#0369A1]'
                              : 'border-[#D1FAE5] bg-[#EEFDF4] text-[#065F46]'
                          }`}
                        >
                          {exp.workType}
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 text-sm font-semibold text-[#059669]">{exp.company}</p>
                    <p className="mt-1 text-xs font-medium text-[#6B7280]">{exp.duration}</p>
                  </div>
                </div>

                {exp.certificateUrl && (
                  <button
                    type="button"
                    onClick={() => handleViewCert(exp)}
                    className="btn-interactive inline-flex min-h-[40px] shrink-0 items-center gap-2 self-start rounded-full border border-[#E5E7EB] bg-[#F7F8FA] px-4 py-1.5 text-xs font-semibold text-[#111827] hover:border-[#059669] hover:bg-[#EEFDF4] hover:text-[#065F46]"
                  >
                    <FileCheck2 className="btn-icon-shift h-4 w-4 text-[#059669]" strokeWidth={2} />
                    <span>View Certificate</span>
                  </button>
                )}
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#4B5563] sm:text-[15px]">
                {exp.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {exp.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-[#E5E7EB] bg-[#F7F8FA] px-3 py-1 text-xs font-medium text-[#374151]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
