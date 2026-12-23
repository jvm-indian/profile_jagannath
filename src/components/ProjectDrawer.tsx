import React, { useEffect } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { ProjectItem } from '../data/portfolioData';
import { ProjectLineIcon } from './ProjectIcons';

interface ProjectDrawerProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const ProjectDrawer: React.FC<ProjectDrawerProps> = ({ project, onClose }) => {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-project-title"
    >
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />

      <aside className="animate-drawer-in relative z-10 flex h-full w-full max-w-2xl flex-col bg-[#111111] text-white shadow-2xl overflow-y-auto border-l border-white/10">
        {/* Top bar */}
        <div className="sticky top-0 z-20 flex items-center justify-between border-b border-white/10 bg-[#111111]/95 px-6 py-5 backdrop-blur-sm sm:px-8">
          <div className="flex items-center gap-3 text-xs font-sans-archivo text-white/60">
            <span className="font-mono-readout text-[#2f63ff]">{project.index}</span>
            <span aria-hidden="true">·</span>
            <span>{project.category}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white hover:bg-white hover:text-[#111111] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2f63ff]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Content */}
        <div className="flex flex-col gap-8 px-6 py-8 sm:px-8">
          <div>
            <ProjectLineIcon
              iconKey={project.iconKey}
              className="mb-5 text-white"
              style={{ width: 40, height: 40 }}
            />
            <h2
              id="drawer-project-title"
              className="font-display uppercase text-white text-4xl sm:text-5xl leading-[0.98]"
            >
              {project.title}
            </h2>
            <p className="mt-3 text-sm font-sans-archivo text-white/60">
              {project.roleOrMeta}
            </p>
            {project.award && (
              <p className="mt-3 text-sm font-sans-archivo font-medium text-[#2f63ff]">
                {project.award}
              </p>
            )}
          </div>

          {/* Primary links */}
          {(project.liveUrl || project.githubUrl) && (
            <div className="flex flex-wrap items-center gap-3 border-y border-white/10 py-5">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#2f63ff] px-5 py-2.5 text-xs font-medium uppercase tracking-[0.08em] text-white hover:bg-[#2452d6] transition-colors whitespace-nowrap"
                >
                  Open Live App
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/30 px-5 py-2.5 text-xs font-medium uppercase tracking-[0.08em] text-white hover:bg-white hover:text-[#111111] transition-colors whitespace-nowrap"
                >
                  View Source on GitHub
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          )}

          {/* Overview */}
          <div>
            <h3 className="text-xs font-sans-archivo font-semibold uppercase tracking-[0.12em] text-white/50">
              Overview
            </h3>
            <p className="mt-3 text-[15px] leading-relaxed text-white/85">
              {project.summary}
            </p>
          </div>

          {/* Highlights */}
          <div>
            <h3 className="text-xs font-sans-archivo font-semibold uppercase tracking-[0.12em] text-white/50">
              Key Deliverables
            </h3>
            <ul className="mt-3 space-y-3 border-t border-white/10 pt-4">
              {project.highlights.map((item, i) => (
                <li
                  key={i}
                  className="grid grid-cols-[24px_1fr] gap-2 text-sm leading-relaxed text-white/80"
                >
                  <span className="font-mono-readout text-xs text-[#2f63ff] pt-0.5">
                    0{i + 1}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Sub-modules (Punarnava streams) */}
          {project.subModules && project.subModules.length > 0 && (
            <div>
              <h3 className="text-xs font-sans-archivo font-semibold uppercase tracking-[0.12em] text-white/50">
                Connected Live Modules
              </h3>
              <div className="mt-4 divide-y divide-white/10 border-y border-white/10">
                {project.subModules.map((sub) => (
                  <div key={sub.name} className="py-5">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div>
                        <h4 className="font-display uppercase text-xl text-white tracking-wide">
                          {sub.name}
                        </h4>
                        <p className="text-xs text-white/55 mt-0.5">{sub.subtitle}</p>
                      </div>
                      <a
                        href={sub.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#2f63ff] hover:text-white transition-colors whitespace-nowrap"
                      >
                        Launch
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                    <ul className="mt-3 space-y-2 text-sm text-white/75 leading-relaxed">
                      {sub.details.map((d, j) => (
                        <li key={j}>{d}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Architecture notes */}
          {project.architectureNotes && project.architectureNotes.length > 0 && (
            <div>
              <h3 className="text-xs font-sans-archivo font-semibold uppercase tracking-[0.12em] text-white/50">
                Architecture Notes
              </h3>
              <dl className="mt-3 divide-y divide-white/10 border-t border-white/10">
                {project.architectureNotes.map((note) => (
                  <div key={note.label} className="py-3 sm:grid sm:grid-cols-3 sm:gap-4">
                    <dt className="text-xs font-medium text-white/55">{note.label}</dt>
                    <dd className="mt-1 text-sm text-white/85 sm:col-span-2 sm:mt-0">
                      {note.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          )}

          {/* Stack */}
          <div>
            <h3 className="text-xs font-sans-archivo font-semibold uppercase tracking-[0.12em] text-white/50">
              Technologies
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-white/75">
              {project.stack.join(' · ')}
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
};
