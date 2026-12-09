import React from 'react';
import { ExternalLink, Shield, Terminal, Users } from 'lucide-react';
import { LEADERSHIP_ITEMS } from '../data/portfolioData';

const ICONS: Record<string, { node: React.ReactNode; bg: string; roleColor: string; borderTop: string }> = {
  dashrudra: {
    node: <Terminal className="h-4 w-4 text-[#4F46E5]" strokeWidth={2} />,
    bg: 'bg-[#EEF2FF]',
    roleColor: 'text-[#4F46E5]',
    borderTop: 'border-t-[3px] border-t-[#6366F1]',
  },
  'cyber-nexus': {
    node: <Shield className="h-4 w-4 text-[#059669]" strokeWidth={2} />,
    bg: 'bg-[#ECFDF5]',
    roleColor: 'text-[#059669]',
    borderTop: 'border-t-[3px] border-t-[#10B981]',
  },
  'ai-cyber-community': {
    node: <Users className="h-4 w-4 text-[#0284C7]" strokeWidth={2} />,
    bg: 'bg-[#F0F9FF]',
    roleColor: 'text-[#0284C7]',
    borderTop: 'border-t-[3px] border-t-[#0EA5E9]',
  },
};

interface LeadershipSectionProps {
  onOpenImage: (title: string, caption: string, url: string) => void;
}

const LeadershipSection: React.FC<LeadershipSectionProps> = ({ onOpenImage }) => {
  return (
    <section
      id="leadership"
      className="reveal-section border-b border-[#E5E7EB] bg-[#F7F8FA] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-bold tracking-[-0.015em] text-[#111827] sm:text-4xl">
            Leadership &amp; Initiatives
          </h2>
          <p className="mt-3 text-base text-[#4B5563]">
            Founding automation ventures, leading technical communities, and mentoring peers across AI and cybersecurity.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {LEADERSHIP_ITEMS.map((item, idx) => {
            const isWide = item.id === 'ai-cyber-community';
            const theme = ICONS[item.id] ?? ICONS['cyber-nexus'];
            return (
              <article
                key={item.id}
                style={{ '--stagger': idx } as React.CSSProperties}
                className={`stagger-item card-interactive flex flex-col justify-between rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-[0_2px_10px_rgba(15,23,42,0.03)] sm:p-7 ${theme.borderTop} ${
                  isWide ? 'lg:col-span-2' : ''
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${theme.bg}`}>
                        {theme.node}
                      </span>
                      <div>
                        <h3 className="font-display text-2xl font-bold text-[#111827]">
                          {item.organization}
                        </h3>
                        <p className={`text-xs font-semibold ${theme.roleColor}`}>{item.role}</p>
                      </div>
                    </div>

                    {item.websiteUrl && (
                      <a
                        href={item.websiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-interactive inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#E5E7EB] bg-[#F7F8FA] px-4 py-1.5 text-xs font-semibold text-[#111827] hover:border-[#059669] hover:bg-[#EEFDF4] hover:text-[#065F46]"
                      >
                        <span>{item.websiteLabel ?? 'Visit Website'}</span>
                        <ExternalLink className="btn-icon-shift h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>

                  {item.tagline && (
                    <p className="mt-4 text-sm font-semibold text-[#111827]">
                      &ldquo;{item.tagline}&rdquo;
                    </p>
                  )}

                  <p className="mt-2.5 text-sm leading-relaxed text-[#4B5563]">
                    {item.description}
                  </p>

                  {item.highlights && item.highlights.length > 0 && (
                    <ul className="mt-4 space-y-1.5 border-t border-[#E5E7EB] pt-4">
                      {item.highlights.map((pt, i) => (
                        <li key={i} className="flex items-start gap-2.5 text-xs text-[#374151]">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#059669]" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {item.images && item.images.length > 0 && (
                    <div className="mt-5 grid grid-cols-1 gap-3 border-t border-[#E5E7EB] pt-5 sm:grid-cols-2">
                      {item.images.map((img) => (
                        <button
                          key={img.src}
                          type="button"
                          onClick={() => onOpenImage(item.organization, img.caption, img.src)}
                          className="group overflow-hidden rounded-xl border border-[#E5E7EB] bg-[#F7F8FA] text-left"
                        >
                          <img
                            src={img.src}
                            alt={img.alt}
                            loading="lazy"
                            className="h-52 w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.02]"
                          />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default LeadershipSection;
