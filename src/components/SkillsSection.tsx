import React from 'react';
import { Brain, Cloud, Code2, Database, Layers, Sparkles } from 'lucide-react';
import { SKILL_GROUPS } from '../data/portfolioData';

const GROUP_STYLES: Record<
  string,
  { icon: React.ReactNode; iconBg: string; borderTop: string; chipHover: string }
> = {
  programming: {
    icon: <Code2 className="h-4 w-4 text-[#4F46E5]" strokeWidth={2} />,
    iconBg: 'bg-[#EEF2FF]',
    borderTop: 'border-t-[3px] border-t-[#6366F1]',
    chipHover: 'hover:border-[#6366F1]/50 hover:bg-[#EEF2FF] hover:text-[#3730A3]',
  },
  'ai-ml': {
    icon: <Brain className="h-4 w-4 text-[#059669]" strokeWidth={2} />,
    iconBg: 'bg-[#ECFDF5]',
    borderTop: 'border-t-[3px] border-t-[#10B981]',
    chipHover: 'hover:border-[#10B981]/50 hover:bg-[#ECFDF5] hover:text-[#065F46]',
  },
  genai: {
    icon: <Sparkles className="h-4 w-4 text-[#7C3AED]" strokeWidth={2} />,
    iconBg: 'bg-[#F5F3FF]',
    borderTop: 'border-t-[3px] border-t-[#8B5CF6]',
    chipHover: 'hover:border-[#8B5CF6]/50 hover:bg-[#F5F3FF] hover:text-[#5B21B6]',
  },
  frameworks: {
    icon: <Layers className="h-4 w-4 text-[#0284C7]" strokeWidth={2} />,
    iconBg: 'bg-[#F0F9FF]',
    borderTop: 'border-t-[3px] border-t-[#0EA5E9]',
    chipHover: 'hover:border-[#0EA5E9]/50 hover:bg-[#F0F9FF] hover:text-[#075985]',
  },
  databases: {
    icon: <Database className="h-4 w-4 text-[#D97706]" strokeWidth={2} />,
    iconBg: 'bg-[#FFFBEB]',
    borderTop: 'border-t-[3px] border-t-[#F59E0B]',
    chipHover: 'hover:border-[#F59E0B]/50 hover:bg-[#FFFBEB] hover:text-[#92400E]',
  },
  'cloud-tools': {
    icon: <Cloud className="h-4 w-4 text-[#0D9488]" strokeWidth={2} />,
    iconBg: 'bg-[#ECFEFF]',
    borderTop: 'border-t-[3px] border-t-[#14B8A6]',
    chipHover: 'hover:border-[#14B8A6]/50 hover:bg-[#ECFEFF] hover:text-[#115E59]',
  },
};

const SkillsSection: React.FC = () => {
  return (
    <section
      id="skills"
      className="reveal-section border-b border-[#E5E7EB] bg-[#F7F8FA] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-bold tracking-[-0.015em] text-[#111827] sm:text-4xl">
            Technical Skills
          </h2>
          <p className="mt-3 text-base text-[#4B5563]">
            Core languages, machine learning frameworks, generative AI stacks, and cloud tooling used across production and R&amp;D projects.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_GROUPS.map((group, idx) => {
            const style = GROUP_STYLES[group.id] ?? GROUP_STYLES['ai-ml'];
            return (
              <div
                key={group.id}
                style={{ '--stagger': idx } as React.CSSProperties}
                className={`stagger-item card-interactive rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-[0_2px_10px_rgba(15,23,42,0.03)] ${style.borderTop}`}
              >
                <div className="flex items-center gap-2.5">
                  <span className={`flex h-8 w-8 items-center justify-center rounded-lg ${style.iconBg}`}>
                    {style.icon}
                  </span>
                  <h3 className="font-display text-lg font-bold text-[#111827]">
                    {group.category}
                  </h3>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className={`rounded-lg border border-[#E5E7EB] bg-[#F7F8FA] px-3 py-1.5 text-xs font-medium text-[#1F2937] transition-all duration-200 hover:-translate-y-0.5 ${style.chipHover}`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
