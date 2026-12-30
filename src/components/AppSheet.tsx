import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { ProjectItem } from '../data/dna';
import { AppIconBadge } from './AppIconBadge';
import { ScreenshotStrip } from './ScreenshotStrip';
import {
  ArrowUpRightIcon,
  CheckIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CloseIcon,
} from './CounterformIcons';

interface AppSheetProps {
  project: ProjectItem | null;
  allProjects: ProjectItem[];
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
}

const CALM_EASE = [0.22, 1, 0.36, 1] as const;

export function AppSheet({
  project,
  allProjects,
  onClose,
  onSelectProject,
}: AppSheetProps) {
  useEffect(() => {
    if (!project) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [project, onClose]);

  const idx = project ? allProjects.findIndex((p) => p.id === project.id) : -1;
  const prevProject =
    idx >= 0 ? allProjects[(idx - 1 + allProjects.length) % allProjects.length] : null;
  const nextProject =
    idx >= 0 ? allProjects[(idx + 1) % allProjects.length] : null;

  return (
    <AnimatePresence>
      {project && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="sheet-title"
          className="fixed inset-0 z-50 flex justify-end"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#000000]/75 backdrop-blur-xs"
          />

          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.34, ease: CALM_EASE }}
            className="relative z-10 flex h-full w-full max-w-lg flex-col bg-[#0e0e11] text-[#f5f0e7] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#a8a8a2]/14 px-7 py-5">
              <span className="text-[12px] tracking-[0.04em] text-[#a8a8a2]">
                {project.published ? 'Published App' : 'Additional Project'} · {project.platform}
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close app details"
                className="flex h-10 w-10 items-center justify-center rounded-full text-[#a8a8a2] transition-colors hover:bg-[#16161b] hover:text-[#f5f0e7]"
              >
                <CloseIcon size={18} />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-7 py-9 sm:px-9">
              <div className="flex items-center gap-4">
                <AppIconBadge
                  appId={project.id}
                  name={project.title}
                  size={56}
                  alwaysColor
                />
                <div>
                  <p className="text-[13px] text-[#f3e78b]">{project.roleLabel}</p>
                  <h3
                    id="sheet-title"
                    className="font-editorial mt-0.5 text-[2rem] leading-[1.08] font-normal tracking-[-0.02em] text-[#f5f0e7]"
                  >
                    {project.title}
                  </h3>
                  <p className="mt-0.5 text-[13px] text-[#a8a8a2]">{project.industry}</p>
                </div>
              </div>

              <p className="mt-7 text-[15px] leading-[1.7] text-[#f5f0e7]/90">
                {project.summary}
              </p>

              <ScreenshotStrip appId={project.id} appTitle={project.title} compact />

              {project.roleNote && (
                <div className="mt-7 border-l-2 border-[#f3e78b] pl-4">
                  <p className="text-[12px] uppercase tracking-[0.08em] text-[#f3e78b]">
                    Scope clarity
                  </p>
                  <p className="mt-1 text-[14px] leading-relaxed text-[#a8a8a2]">
                    {project.roleNote}
                  </p>
                </div>
              )}

              <div className="mt-9">
                <p className="text-[12px] uppercase tracking-[0.08em] text-[#a8a8a2]/75">
                  Confirmed contributions
                </p>
                <ul className="mt-4 space-y-3">
                  {project.contributions.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 text-[14px] leading-relaxed text-[#f5f0e7]/90"
                    >
                      <CheckIcon size={15} className="mt-1 shrink-0 text-[#1eccc6]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-9 border-t border-[#a8a8a2]/14 pt-6">
                <p className="text-[12px] uppercase tracking-[0.08em] text-[#a8a8a2]/75">
                  Tools &amp; services
                </p>
                <p className="mt-2 text-[14px] leading-relaxed text-[#a8a8a2]">
                  {project.tech.join(', ')}
                </p>
              </div>

              {project.appStoreUrl && (
                <div className="mt-9">
                  <a
                    href={project.appStoreUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#f5f0e7] px-6 py-3 text-[14px] font-medium text-[#050506] transition-opacity hover:opacity-90"
                  >
                    <span>Open on App Store</span>
                    <ArrowUpRightIcon size={15} />
                  </a>
                  <p className="mt-3 text-[12px] text-[#a8a8a2]/65">
                    Live store listings may show updates added after my original contribution.
                  </p>
                </div>
              )}
            </div>

            {/* Quiet prev/next footer */}
            <div className="grid grid-cols-2 border-t border-[#a8a8a2]/14 bg-[#050506]/60 text-[13px]">
              <button
                type="button"
                onClick={() => prevProject && onSelectProject(prevProject)}
                className="flex items-center gap-2 border-r border-[#a8a8a2]/14 px-6 py-4 text-left text-[#a8a8a2] transition-colors hover:text-[#f5f0e7]"
              >
                <ChevronLeftIcon size={15} className="shrink-0" />
                <span className="truncate">{prevProject?.title}</span>
              </button>
              <button
                type="button"
                onClick={() => nextProject && onSelectProject(nextProject)}
                className="flex items-center justify-end gap-2 px-6 py-4 text-right text-[#a8a8a2] transition-colors hover:text-[#f5f0e7]"
              >
                <span className="truncate">{nextProject?.title}</span>
                <ChevronRightIcon size={15} className="shrink-0" />
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
