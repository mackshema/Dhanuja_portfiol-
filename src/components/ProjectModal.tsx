import React, { useEffect } from 'react';
import { Award, ExternalLink, Layers, Play, X } from 'lucide-react';
import { ProjectItem } from '../data/portfolioData';
import { GitHubIcon } from './BrandIcons';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', onKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-[80] flex items-center justify-center bg-[#111827]/70 p-4 backdrop-blur-xs"
    >
      <div className="flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-[#E5E7EB] bg-white shadow-2xl">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#E5E7EB] bg-gradient-to-r from-[#ECFDF5]/60 via-white to-[#EFF6FF]/60 px-6 py-5">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold text-[#059669]">{project.subtitle}</span>
              {project.badge && (
                <span className="inline-flex items-center gap-1 rounded-full border border-[#A7F3D0] bg-[#EEFDF4] px-2.5 py-0.5 text-[11px] font-semibold text-[#065F46]">
                  {project.id === 'shuddhikaar' && <Award className="h-3 w-3" />}
                  <span>{project.badge}</span>
                </span>
              )}
            </div>
            <h3
              id="project-modal-title"
              className="mt-1 font-display text-2xl font-bold text-[#111827]"
            >
              {project.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#E5E7EB] bg-white text-[#111827] transition-colors hover:bg-[#F7F8FA]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 space-y-6 overflow-y-auto p-6">
          {/* Problem & Overview */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-[#E5E7EB] bg-[#F7F8FA] p-4">
              <h4 className="text-xs font-semibold tracking-wider text-[#6B7280] uppercase">
                Problem Context
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-[#374151]">{project.problem}</p>
            </div>
            <div className="rounded-2xl border border-[#D1FAE5] bg-[#F4FBF7] p-4">
              <h4 className="text-xs font-semibold tracking-wider text-[#059669] uppercase">
                Solution Overview
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-[#374151]">{project.description}</p>
            </div>
          </div>

          {/* System Architecture Breakdown */}
          <div>
            <div className="flex items-center gap-2">
              <Layers className="h-4 w-4 text-[#0284C7]" strokeWidth={2} />
              <h4 className="font-display text-base font-bold text-[#111827]">
                System Architecture &amp; Pipeline
              </h4>
            </div>

            <div className="mt-3 space-y-2.5">
              {project.architectureSteps.map((step, index) => (
                <div
                  key={step.label}
                  className="flex items-start gap-3.5 rounded-xl border border-[#E5E7EB] bg-white p-4 shadow-[0_1px_4px_rgba(15,23,42,0.03)]"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#059669] to-[#0EA5E9] text-xs font-bold text-white">
                    {index + 1}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-[#111827]">{step.label}</p>
                    <p className="mt-0.5 text-xs leading-relaxed text-[#4B5563]">{step.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Tech Stack */}
          <div>
            <h4 className="text-xs font-semibold tracking-wider text-[#6B7280] uppercase">
              Technologies Used
            </h4>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-[#E5E7EB] bg-[#F7F8FA] px-3 py-1 text-xs font-semibold text-[#111827]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Links */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E5E7EB] bg-[#F7F8FA] px-6 py-4">
          <div className="flex flex-wrap items-center gap-2.5">
            {project.youtubeUrl && (
              <a
                href={project.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-interactive btn-sheen inline-flex min-h-[40px] items-center gap-2 rounded-full bg-[#111827] px-4 py-2 text-xs font-semibold text-white"
              >
                <Play className="h-3.5 w-3.5 fill-current text-[#00F0A0]" />
                <span>Watch Project Demo</span>
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-interactive btn-sheen inline-flex min-h-[40px] items-center gap-2 rounded-full border border-[#059669]/25 bg-gradient-to-r from-[#00F0A0] to-[#34D399] px-4 py-2 text-xs font-semibold text-[#0F172A]"
              >
                <span>{project.liveLabel ?? 'Visit Live Project'}</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-interactive inline-flex min-h-[40px] items-center gap-2 rounded-full border border-[#E5E7EB] bg-white px-4 py-2 text-xs font-semibold text-[#111827]"
              >
                <GitHubIcon className="h-4 w-4" />
                <span>View GitHub</span>
              </a>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="text-xs font-semibold text-[#6B7280] hover:text-[#111827]"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProjectModal;
