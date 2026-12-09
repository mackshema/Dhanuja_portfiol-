import React from 'react';
import { BookOpen, Lock } from 'lucide-react';
import { RESEARCH_DATA } from '../data/portfolioData';

const ResearchSection: React.FC = () => {
  return (
    <section
      id="research"
      className="reveal-section border-b border-[#E5E7EB] bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-bold tracking-[-0.015em] text-[#111827] sm:text-4xl">
            Research
          </h2>
          <p className="mt-3 text-base text-[#4B5563]">
            Academic deep learning and computer vision research focused on efficient spatial and spectral feature extraction.
          </p>
        </div>

        <article className="card-interactive mt-10 rounded-2xl border border-[#E5E7EB] border-t-[3px] border-t-[#6366F1] bg-gradient-to-br from-[#F8FAFC] via-[#F7F8FA] to-[#EEF2FF]/50 p-6 sm:p-9">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#C7D2FE] bg-[#EEF2FF] px-3.5 py-1 text-xs font-semibold text-[#4338CA]">
              <BookOpen className="h-3.5 w-3.5" />
              <span>{RESEARCH_DATA.status}</span>
            </span>
          </div>

          <h3 className="mt-4 font-display text-2xl font-bold leading-snug text-[#111827] sm:text-3xl">
            {RESEARCH_DATA.title}
          </h3>

          <p className="mt-2 text-sm text-[#6B7280]">
            <strong className="font-semibold text-[#374151]">Authors: </strong>
            {RESEARCH_DATA.authors}
          </p>

          <p className="mt-4 max-w-4xl text-sm leading-relaxed text-[#4B5563] sm:text-base">
            {RESEARCH_DATA.overview}
          </p>

          <ul className="mt-5 space-y-2 border-t border-[#E5E7EB] pt-5">
            {RESEARCH_DATA.highlights.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-sm text-[#374151]">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#4F46E5]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-5 flex flex-wrap gap-2">
            {['VGG Convolution', 'Involution Kernels', 'Fourier Mixing (FNet)', '10.07M Params', 'Plant Pest Benchmarks'].map(
              (tag) => (
                <span
                  key={tag}
                  className="rounded-lg border border-[#E5E7EB] bg-white px-3 py-1 text-xs font-medium text-[#374151]"
                >
                  {tag}
                </span>
              )
            )}
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <span className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-[#D1FAE5] bg-white px-4 py-2 text-xs font-semibold text-[#065F46]">
              <Lock className="h-3.5 w-3.5 text-[#059669]" strokeWidth={2} />
              <span>Confidential Manuscript — PDF Withheld During Peer Review</span>
            </span>
          </div>
        </article>
      </div>
    </section>
  );
};

export default ResearchSection;
