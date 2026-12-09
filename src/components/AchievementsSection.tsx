import React from 'react';
import { Award } from 'lucide-react';
import { ACHIEVEMENTS } from '../data/portfolioData';

const BADGE_TONES = [
  'bg-[#FFFBEB] text-[#D97706] border-[#FDE68A]',
  'bg-[#F0F9FF] text-[#0284C7] border-[#BAE6FD]',
  'bg-[#ECFDF5] text-[#059669] border-[#A7F3D0]',
  'bg-[#EEF2FF] text-[#4F46E5] border-[#C7D2FE]',
  'bg-[#F5F3FF] text-[#7C3AED] border-[#DDD6FE]',
  'bg-[#FFFBEB] text-[#D97706] border-[#FDE68A]',
  'bg-[#ECFDF5] text-[#059669] border-[#A7F3D0]',
];

const AchievementsSection: React.FC = () => {
  return (
    <section
      id="achievements"
      className="reveal-section border-b border-[#E5E7EB] bg-[#F7F8FA] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-bold tracking-[-0.015em] text-[#111827] sm:text-4xl">
            Achievements
          </h2>
          <p className="mt-3 text-base text-[#4B5563]">
            Competitions, hackathons, and technical presentation honors.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ACHIEVEMENTS.map((item, idx) => {
            const isHighlighted = idx === 0;
            const tone = BADGE_TONES[idx % BADGE_TONES.length];
            return (
              <div
                key={item.id}
                style={{ '--stagger': idx } as React.CSSProperties}
                className={`stagger-item card-interactive flex items-start gap-3.5 rounded-xl border border-[#E5E7EB] p-5 shadow-[0_1px_4px_rgba(15,23,42,0.03)] ${
                  isHighlighted
                    ? 'border-[#FDE68A] bg-gradient-to-r from-[#FFFBEB] via-white to-[#EEFDF4] sm:col-span-2 lg:col-span-3'
                    : 'bg-white'
                }`}
              >
                <span
                  className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border ${tone}`}
                >
                  <Award className="h-4 w-4" strokeWidth={2} />
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-[#111827]">{item.title}</h3>
                  <p className="mt-1 text-xs font-medium text-[#6B7280]">{item.context}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default AchievementsSection;
