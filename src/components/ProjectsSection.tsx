import React, { useState } from 'react';
import { Award, ExternalLink, Languages, Layers, Mic, Play, Radio } from 'lucide-react';
import { PROJECTS, ProjectCategory, ProjectItem } from '../data/portfolioData';
import { GitHubIcon } from './BrandIcons';

interface ProjectsSectionProps {
  onOpenImage: (title: string, caption: string, url: string) => void;
  onSelectProject: (project: ProjectItem) => void;
}

const FILTER_OPTIONS: { id: 'all' | ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All Projects (5)' },
  { id: 'voice-genai', label: 'Voice & GenAI (2)' },
  { id: 'vision-iot', label: 'Vision & IoT (2)' },
  { id: 'systems', label: 'Full-Stack Systems (1)' },
];

const PROJECT_THEMES: Record<
  string,
  { borderTop: string; subtitle: string; badge: string }
> = {
  janvaani: {
    borderTop: 'border-t-[3px] border-t-[#0EA5E9]',
    subtitle: 'text-[#0284C7]',
    badge: 'border-[#BAE6FD] bg-[#F0F9FF] text-[#0369A1]',
  },
  'water-contamination': {
    borderTop: 'border-t-[3px] border-t-[#10B981]',
    subtitle: 'text-[#059669]',
    badge: 'border-[#A7F3D0] bg-[#ECFDF5] text-[#065F46]',
  },
  'hall-harmony': {
    borderTop: 'border-t-[3px] border-t-[#6366F1]',
    subtitle: 'text-[#4F46E5]',
    badge: 'border-[#C7D2FE] bg-[#EEF2FF] text-[#3730A3]',
  },
  shuddhikaar: {
    borderTop: 'border-t-[3px] border-t-[#F59E0B]',
    subtitle: 'text-[#B45309]',
    badge: 'border-[#FDE68A] bg-[#FFFBEB] text-[#92400E]',
  },
};

const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  onOpenImage,
  onSelectProject,
}) => {
  const [activeFilter, setActiveFilter] = useState<'all' | ProjectCategory>('all');

  const filteredProjects =
    activeFilter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === activeFilter);
  const featured =
    filteredProjects.find((p) => p.featured) ?? null;
  const rest = featured
    ? filteredProjects.filter((p) => p.id !== featured.id)
    : filteredProjects;

  const renderProjectActions = (project: ProjectItem) => (
    <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-[#E5E7EB] pt-5">
      <button
        type="button"
        onClick={() => onSelectProject(project)}
        className="btn-interactive inline-flex min-h-[42px] items-center gap-2 rounded-full border border-[#BAE6FD] bg-[#F0F9FF] px-4 py-2 text-xs font-semibold text-[#0369A1] hover:border-[#0EA5E9]/60 hover:bg-[#E0F2FE]"
      >
        <Layers className="btn-icon-shift h-3.5 w-3.5" strokeWidth={2} />
        <span>Architecture &amp; Details</span>
      </button>

      {project.youtubeUrl && (
        <a
          href={project.youtubeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-interactive btn-sheen inline-flex min-h-[42px] items-center gap-2 rounded-full bg-[#111827] px-5 py-2 text-xs font-semibold text-white hover:bg-[#1F2937]"
        >
          <Play className="btn-icon-shift h-3.5 w-3.5 fill-current text-[#00F0A0]" />
          <span>Watch Project Demo</span>
        </a>
      )}

      {project.liveUrl && (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-interactive btn-sheen inline-flex min-h-[42px] items-center gap-2 rounded-full border border-[#059669]/25 bg-gradient-to-r from-[#00F0A0] to-[#34D399] px-5 py-2 text-xs font-semibold text-[#0F172A] hover:brightness-105"
        >
          <span>{project.liveLabel ?? 'Visit Live Project'}</span>
          <ExternalLink className="btn-icon-shift h-3.5 w-3.5" strokeWidth={2} />
        </a>
      )}

      {project.githubUrl && (
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-interactive inline-flex min-h-[42px] items-center gap-2 rounded-full border border-[#E5E7EB] bg-white px-4 py-2 text-xs font-semibold text-[#111827] hover:border-[#111827]/40 hover:bg-[#F7F8FA]"
        >
          <GitHubIcon className="btn-icon-shift h-4 w-4" />
          <span>View GitHub</span>
        </a>
      )}

      {project.githubPlaceholder && (
        <span className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-dashed border-[#D1D5DB] bg-[#F7F8FA] px-4 py-2 text-xs font-medium text-[#6B7280]">
          <GitHubIcon className="h-3.5 w-3.5" />
          <span>{project.githubPlaceholder}</span>
        </span>
      )}
    </div>
  );

  return (
    <section id="projects" className="reveal-section border-b border-[#E5E7EB] bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-bold tracking-[-0.015em] text-[#111827] sm:text-4xl">
              Featured Projects
            </h2>
            <p className="mt-3 text-base text-[#4B5563]">
              End-to-end systems spanning multilingual Voice AI, civic intelligence, edge computer vision, institutional optimization, and IoT automation.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by domain"
            className="flex flex-wrap gap-2"
          >
            {FILTER_OPTIONS.map((tab) => {
              const isSelected = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`rounded-full px-3.5 py-2 text-xs font-semibold transition-all duration-200 ${
                    isSelected
                      ? 'bg-[#111827] text-white shadow-sm'
                      : 'border border-[#E5E7EB] bg-[#F7F8FA] text-[#4B5563] hover:border-[#0EA5E9]/50 hover:bg-[#F0F9FF] hover:text-[#111827]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* FEATURED PROJECT: SARVAGYAN */}
        {featured && (
        <article className="card-interactive mt-10 overflow-hidden rounded-3xl border border-[#BAE6FD]/80 bg-gradient-to-br from-[#ECFDF5] via-[#F7FCFA] to-[#EFF6FF] shadow-[0_8px_28px_rgba(14,165,233,0.07)]">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-7">
              <div>
                {featured.badge && (
                  <span className="inline-flex items-center rounded-full border border-[#A7F3D0] bg-white px-3 py-1 text-xs font-semibold text-[#065F46]">
                    {featured.badge}
                  </span>
                )}

                <div className="mt-4 flex items-center gap-4">
                  {featured.logoUrl && (
                    <button
                      type="button"
                      onClick={() =>
                        onOpenImage(
                          featured.title,
                          featured.logoAlt ?? 'Sarvagyan app icon',
                          featured.logoUrl!
                        )
                      }
                      aria-label="Inspect Sarvagyan icon"
                      className="h-16 w-16 shrink-0 overflow-hidden rounded-2xl border border-[#D1FAE5] bg-[#04140E] p-0.5 shadow-[0_6px_16px_rgba(5,150,105,0.18)] transition-transform hover:scale-105"
                    >
                      <img
                        src={featured.logoUrl}
                        alt={featured.logoAlt ?? 'Sarvagyan app icon'}
                        className="h-full w-full rounded-[14px] object-cover"
                      />
                    </button>
                  )}
                  <div>
                    <h3 className="font-display text-3xl font-bold text-[#111827] sm:text-4xl">
                      {featured.title}
                    </h3>
                    <p className="mt-0.5 text-base font-semibold text-[#059669]">
                      {featured.subtitle}
                    </p>
                  </div>
                </div>

                <p className="mt-5 text-base leading-relaxed text-[#4B5563]">
                  {featured.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {featured.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-[#E5E7EB] bg-white px-3 py-1 text-xs font-medium text-[#111827]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {renderProjectActions(featured)}
            </div>

            {/* Sarvagyan Voice AI System Overview */}
            <div className="flex items-center justify-center border-t border-[#E5E7EB] bg-white/90 p-7 sm:p-10 lg:col-span-5 lg:border-t-0 lg:border-l">
              <div className="w-full max-w-sm rounded-3xl border border-[#E5E7EB] bg-white p-6 shadow-[0_10px_28px_rgba(15,23,42,0.06)]">
                <div className="flex items-center gap-4">
                  {featured.logoUrl && (
                    <button
                      type="button"
                      onClick={() =>
                        onOpenImage(
                          featured.title,
                          featured.logoAlt ?? 'Sarvagyan app icon',
                          featured.logoUrl!
                        )
                      }
                      aria-label="Open Sarvagyan emblem"
                      className="h-20 w-20 shrink-0 overflow-hidden rounded-2xl border border-[#A7F3D0] bg-[#04140E] p-0.5 shadow-[0_8px_20px_rgba(5,150,105,0.2)] transition-transform duration-200 hover:scale-105"
                    >
                      <img
                        src={featured.logoUrl}
                        alt={featured.logoAlt ?? 'Sarvagyan icon'}
                        className="h-full w-full rounded-[14px] object-cover"
                      />
                    </button>
                  )}
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center gap-2 rounded-full border border-[#A7F3D0] bg-[#EEFDF4] px-2.5 py-0.5 text-[11px] font-semibold text-[#059669]">
                        <span className="flex h-3 items-end gap-[2px]" aria-hidden="true">
                          <span className="voice-bar h-2.5 w-[2px] rounded-full bg-[#059669]" style={{ animationDelay: '0ms' }} />
                          <span className="voice-bar h-3 w-[2px] rounded-full bg-[#0EA5E9]" style={{ animationDelay: '180ms' }} />
                          <span className="voice-bar h-2 w-[2px] rounded-full bg-[#6366F1]" style={{ animationDelay: '340ms' }} />
                          <span className="voice-bar h-3 w-[2px] rounded-full bg-[#0EA5E9]" style={{ animationDelay: '120ms' }} />
                        </span>
                        <span>Real-Time Voice Stack</span>
                      </span>
                    </div>
                    <h4 className="mt-1.5 font-display text-lg font-bold text-[#111827]">
                      10 Indian Languages
                    </h4>
                    <p className="text-xs text-[#6B7280]">
                      Android Client · FastAPI · WebRTC
                    </p>
                  </div>
                </div>

                <div className="mt-5 space-y-2.5 border-t border-[#E5E7EB] pt-5">
                  <div className="flex items-center gap-3 rounded-xl border border-[#D1FAE5] bg-[#ECFDF5]/60 px-3.5 py-2.5">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white text-[#059669] shadow-xs">
                      <Mic className="h-4 w-4" strokeWidth={2} />
                    </span>
                    <div>
                      <p className="text-xs font-semibold text-[#111827]">
                        Speech Recognition (STT)
                      </p>
                      <p className="text-[11px] text-[#6B7280]">
                        Low-latency live voice stream capture
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 rounded-xl border border-[#BAE6FD] bg-[#F0F9FF]/70 px-3.5 py-2.5">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white text-[#0284C7] shadow-xs">
                      <Languages className="h-4 w-4" strokeWidth={2} />
                    </span>
                    <div>
                      <p className="text-xs font-semibold text-[#111827]">
                        Cross-Lingual Translation &amp; Subtitles
                      </p>
                      <p className="text-[11px] text-[#6B7280]">
                        Synchronized text &amp; speech routing
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 rounded-xl border border-[#C7D2FE] bg-[#EEF2FF]/70 px-3.5 py-2.5">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white text-[#4F46E5] shadow-xs">
                      <Radio className="h-4 w-4" strokeWidth={2} />
                    </span>
                    <div>
                      <p className="text-xs font-semibold text-[#111827]">
                        Voice Synthesis (TTS)
                      </p>
                      <p className="text-[11px] text-[#6B7280]">
                        Translated audio playback in Jetpack Compose
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </article>
        )}

        {/* SECONDARY PROJECTS GRID */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {rest.map((project, idx) => {
            const isFullWidth =
              rest.length === 1 || project.id === 'shuddhikaar' || project.id === 'hall-harmony';
            const theme = PROJECT_THEMES[project.id] ?? PROJECT_THEMES['water-contamination'];

            return (
              <article
                key={project.id}
                style={{ '--stagger': idx } as React.CSSProperties}
                className={`stagger-item card-interactive flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-[0_2px_10px_rgba(15,23,42,0.03)] ${
                  theme.borderTop
                } ${isFullWidth ? 'md:col-span-2' : ''}`}
              >
                <div>
                  {/* VISUAL HEADER */}
                  {project.visualType === 'mobile-screenshot' && project.images[0] && (
                    <div className="flex justify-center border-b border-[#E5E7EB] bg-[#F4FBF7] px-6 py-5">
                      <button
                        type="button"
                        onClick={() =>
                          onOpenImage(project.title, project.images[0].alt, project.images[0].src)
                        }
                        className="group overflow-hidden rounded-[22px] border border-[#D1D5DB] bg-white p-1.5 shadow-[0_6px_18px_rgba(15,23,42,0.08)]"
                        aria-label={`Enlarge ${project.title} mobile screenshot`}
                      >
                        <img
                          src={project.images[0].src}
                          alt={project.images[0].alt}
                          loading="lazy"
                          className="h-72 w-auto rounded-[16px] object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                        />
                      </button>
                    </div>
                  )}

                  {project.visualType === 'photo' && project.images[0] && (
                    <div className="flex items-center justify-center border-b border-[#E5E7EB] bg-[#F7F8FA]">
                      <button
                        type="button"
                        onClick={() =>
                          onOpenImage(project.title, project.images[0].alt, project.images[0].src)
                        }
                        className="group block w-full overflow-hidden text-left"
                        aria-label={`Enlarge ${project.title} image`}
                      >
                        <img
                          src={project.images[0].src}
                          alt={project.images[0].alt}
                          loading="lazy"
                          className="h-80 w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.02]"
                        />
                      </button>
                    </div>
                  )}

                  {project.visualType === 'gallery' && project.images.length > 0 && (
                    <div className="grid grid-cols-1 gap-3 border-b border-[#E5E7EB] bg-[#F7F8FA] p-4 sm:grid-cols-2">
                      {project.images.map((img, i) => (
                        <button
                          key={img.src}
                          type="button"
                          onClick={() => onOpenImage(project.title, img.alt, img.src)}
                          className="group overflow-hidden rounded-xl border border-[#E5E7EB] bg-white text-left"
                          aria-label={`View ${project.title} image ${i + 1}`}
                        >
                          <img
                            src={img.src}
                            alt={img.alt}
                            loading="lazy"
                            className="h-64 w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                          />
                        </button>
                      ))}
                    </div>
                  )}

                  {/* BODY */}
                  <div className="p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className={`text-xs font-semibold ${theme.subtitle}`}>
                        {project.subtitle}
                      </span>
                      {project.badge && (
                        <span
                          className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${theme.badge}`}
                        >
                          {project.id === 'shuddhikaar' && <Award className="h-3 w-3" />}
                          <span>{project.badge}</span>
                        </span>
                      )}
                    </div>

                    <h3 className="mt-2 font-display text-2xl font-bold text-[#111827]">
                      {project.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-[#4B5563]">
                      {project.description}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-[#E5E7EB] bg-[#F7F8FA] px-2.5 py-1 text-xs font-medium text-[#374151]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="px-6 pb-6">{renderProjectActions(project)}</div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
