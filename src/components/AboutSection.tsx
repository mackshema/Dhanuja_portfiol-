import React from 'react';
import { GraduationCap } from 'lucide-react';
import { ABOUT_DATA } from '../data/portfolioData';

const AboutSection: React.FC = () => {
  return (
    <section id="about" className="reveal-section border-b border-[#E5E7EB] bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Narrative Bio */}
          <div className="lg:col-span-7">
            <h2 className="font-display text-3xl font-bold tracking-[-0.015em] text-[#111827] sm:text-4xl">
              About Me
            </h2>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-[#4B5563]">
              {ABOUT_DATA.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>

          {/* Education Card */}
          <div className="lg:col-span-5">
            <div className="card-interactive rounded-2xl border border-[#E5E7EB] bg-[#F7F8FA] p-6 sm:p-7">
              <div className="flex items-center gap-2.5 text-sm font-semibold text-[#059669]">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#ECFDF5] text-[#059669]">
                  <GraduationCap className="h-4 w-4" strokeWidth={2} />
                </span>
                <span>Education</span>
              </div>

              <h3 className="mt-4 font-display text-xl font-bold text-[#111827]">
                {ABOUT_DATA.education.degree}
              </h3>
              <p className="mt-1 text-sm font-medium text-[#059669]">
                {ABOUT_DATA.education.specialization}
              </p>
              <p className="mt-2 text-sm text-[#4B5563]">
                {ABOUT_DATA.education.institution}
              </p>

              <div className="mt-5 grid grid-cols-2 gap-3 border-t border-[#E5E7EB] pt-5">
                <div className="rounded-xl border border-[#E5E7EB] bg-white px-4 py-3">
                  <div className="text-xs font-medium text-[#6B7280]">CGPA</div>
                  <div className="mt-0.5 font-display text-xl font-bold text-[#111827]">
                    {ABOUT_DATA.education.cgpa}
                  </div>
                </div>
                <div className="rounded-xl border border-[#E5E7EB] bg-white px-4 py-3">
                  <div className="text-xs font-medium text-[#6B7280]">Timeline</div>
                  <div className="mt-0.5 text-sm font-semibold text-[#111827]">
                    {ABOUT_DATA.education.graduation}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
