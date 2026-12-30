import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  PUBLISHED_PROJECTS,
  ADDITIONAL_PROJECTS,
  type ProjectItem,
} from '../data/dna';
import {
  ArrowUpRightIcon,
  PlanIcon,
  ScratchIcon,
  SoleIcon,
  TeamIcon,
} from './CounterformIcons';
import { AppIconBadge } from './AppIconBadge';
import { CapabilityShowcase } from './CapabilityShowcase';
import { DailyToolkit } from './DailyToolkit';
import { Reveal } from './Reveal';

interface TechnicalProofProps {
  onSelectProject: (project: ProjectItem) => void;
}

const ARCH_LAYERS = [
  {
    name: 'Presentation',
    detail: 'Widgets · UI · State (BLoC / Riverpod / GetX)',
    accent: '#1eccc6',
  },
  {
    name: 'Domain',
    detail: 'Entities · Business rules · Use cases',
    accent: '#6881ed',
  },
  {
    name: 'Data',
    detail: 'Repositories · DTOs · Local & remote sources',
    accent: '#9e34e3',
  },
  {
    name: 'Platform & Services',
    detail: 'Method Channels (Kotlin/Swift) · Socket.IO · Agora · Stripe · Supabase',
    accent: '#f7a731',
  },
];

const FEATURED_IDS = new Set(['drinqup', 'drinqup-bartender', 'carecheck', 'litta']);

const APPS_WITH_SHOTS = new Set([
  'sunrise-solar',
  'sentimap',
  'gghk',
  'carshops-dealer',
  'carshops-seller',
  'diz',
  'sunrise-diamonds',
  'connectgia',
]);

const CALM_EASE = [0.22, 1, 0.36, 1] as const;

function RoleIcon({ project }: { project: ProjectItem }) {
  if (project.categories.includes('planning')) {
    return <PlanIcon size={15} className="text-[#f3e78b]" />;
  }
  if (project.categories.includes('team')) {
    return <TeamIcon size={15} className="text-[#a8a8a2]" />;
  }
  if (project.categories.includes('from-scratch')) {
    return <ScratchIcon size={15} className="text-[#6881ed]" />;
  }
  return <SoleIcon size={15} className="text-[#1eccc6]" />;
}

/**
 * Technical Proof section:
 * Minimal Clean Architecture diagram + state management trade-offs
 * + grouped stack + compact index of remaining App Store apps.
 */
export function TechnicalProof({ onSelectProject }: TechnicalProofProps) {
  const [showAdditional, setShowAdditional] = useState(false);
  const [hoveredApp, setHoveredApp] = useState<string | null>(null);
  const restPublished = PUBLISHED_PROJECTS.filter((p) => !FEATURED_IDS.has(p.id));

  return (
    <section
      id="proof"
      className="mx-auto max-w-4xl border-t border-[#a8a8a2]/14 px-6 py-20 sm:px-10 sm:py-24"
    >
      <Reveal>
        <h2 className="font-editorial text-[2.2rem] leading-[1.08] font-normal tracking-[-0.02em] text-[#f5f0e7] sm:text-[3rem]">
          Technical proof.
        </h2>
        <p className="mt-2.5 max-w-lg text-[14px] text-[#a8a8a2]">
          How I structure Flutter codebases, pick state management by trade-off, and ship to production.
        </p>
      </Reveal>

      {/* Animated Counterform-style Capability Iconography Showcase */}
      <Reveal delay={0.05}>
        <CapabilityShowcase />
      </Reveal>

      {/* Clean Architecture Layer Diagram (minimal horizontal/stacked hairlines) */}
      <div className="mt-12">
        <p className="text-[11px] uppercase tracking-[0.12em] text-[#a8a8a2]/70">
          Clean Architecture boundary (used when complexity warrants it)
        </p>

        <div className="mt-4 grid gap-3 sm:grid-cols-4">
          {ARCH_LAYERS.map((layer, idx) => (
            <div
              key={layer.name}
              className="relative flex flex-col justify-between border-t-2 bg-[#0e0e11]/65 px-4 py-4"
              style={{ borderColor: layer.accent }}
            >
              <div>
                <p className="text-[11px] text-[#a8a8a2]/65 tabular-nums">
                  0{idx + 1}
                </p>
                <p className="font-editorial mt-1 text-[20px] text-[#f5f0e7]">
                  {layer.name}
                </p>
              </div>
              <p className="mt-2.5 text-[12px] leading-relaxed text-[#a8a8a2]">
                {layer.detail}
              </p>
            </div>
          ))}
        </div>

        {/* State management choice rationale */}
        <p className="mt-5 text-[13px] leading-relaxed text-[#a8a8a2]">
          <span className="text-[#f5f0e7]">Why pick one over another: </span>
          I use <span className="text-[#f5f0e7]">GetX</span> for fast solo apps with tight scope,{' '}
          <span className="text-[#f5f0e7]">BLoC/Cubit</span> for larger team codebases needing predictable event/state boundaries, and{' '}
          <span className="text-[#f5f0e7]">Riverpod</span> when composable dependency injection fits best.
        </p>
      </div>

      {/* Full-breadth Daily Toolkit icon wall (37 official brand SVGs) */}
      <DailyToolkit />

      {/* More Apps — Compact Store Index */}
      <div id="apps" className="mt-16 scroll-mt-24 border-t border-[#a8a8a2]/14 pt-12">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
          <h3 className="font-editorial text-[1.75rem] font-normal text-[#f5f0e7]">
            More published apps
          </h3>
          <p className="text-[13px] text-[#a8a8a2]/80">
            9 more documented App Store links (13+ published)
          </p>
        </div>

        <div
          className="mt-6 divide-y divide-[#a8a8a2]/12 border-y border-[#a8a8a2]/12"
          onMouseLeave={() => setHoveredApp(null)}
        >
          {restPublished.map((project) => {
            const hasShots = APPS_WITH_SHOTS.has(project.id);
            const isHovered = hoveredApp === project.id && hasShots;
            return (
              <div
                key={project.id}
                role="button"
                tabIndex={0}
                onMouseEnter={() => hasShots && setHoveredApp(project.id)}
                onFocus={() => hasShots && setHoveredApp(project.id)}
                onBlur={() => setHoveredApp(null)}
                onClick={() => onSelectProject(project)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectProject(project);
                  }
                }}
                className="group relative flex cursor-pointer items-center justify-between gap-4 py-4 transition-colors hover:bg-[#16161b]/55 sm:px-2"
              >
                <div className="flex min-w-0 items-center gap-3.5">
                  <AppIconBadge appId={project.id} name={project.title} size={40} />
                  <div className="min-w-0">
                    <p className="font-editorial truncate text-[20px] leading-snug text-[#f5f0e7] transition-colors group-hover:text-[#f3e78b]">
                      {project.title}
                    </p>
                    <p className="flex items-center gap-1.5 truncate text-[13px] text-[#a8a8a2]/85">
                      <span className="shrink-0">
                        <RoleIcon project={project} />
                      </span>
                      <span className="truncate">
                        {project.roleLabel} · {project.platform} — {project.industry}
                      </span>
                    </p>
                  </div>
                </div>

                {/* Floating 3-screen editorial hover preview fan (zero layout shift!) */}
                <AnimatePresence>
                  {isHovered && (
                    <motion.div
                      initial={{ opacity: 0, x: 10, scale: 0.94 }}
                      animate={{ opacity: 1, x: 0, scale: 1 }}
                      exit={{ opacity: 0, x: 6, scale: 0.96 }}
                      transition={{ duration: 0.24, ease: CALM_EASE }}
                      className="pointer-events-none absolute top-1/2 right-28 z-30 hidden -translate-y-1/2 items-center md:flex"
                      aria-hidden="true"
                    >
                      {[1, 2, 3].map((num, idx) => (
                        <img
                          key={num}
                          src={`${import.meta.env.BASE_URL}screenshots/${project.id}/${num}.jpg`}
                          alt=""
                          style={{
                            transform:
                              idx === 0
                                ? 'rotate(-5deg) translateY(4px)'
                                : idx === 2
                                  ? 'rotate(5deg) translateY(4px)'
                                  : 'translateY(-4px)',
                            zIndex: idx === 1 ? 3 : idx === 0 ? 2 : 1,
                          }}
                          className="-ml-5 first:ml-0 h-[136px] w-auto rounded-[11px] bg-[#0e0e11] object-cover shadow-2xl ring-1 ring-[#f5f0e7]/20"
                        />
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>

                {project.appStoreUrl && (
                  <a
                    href={project.appStoreUrl}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    aria-label={`Open ${project.title} on App Store`}
                    className="relative z-10 flex shrink-0 items-center gap-1 text-[12px] text-[#a8a8a2] transition-colors hover:text-[#f5f0e7]"
                  >
                    <span className="hidden sm:inline">App Store</span>
                    <ArrowUpRightIcon size={14} />
                  </a>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-7">
          <button
            type="button"
            onClick={() => setShowAdditional((v) => !v)}
            className="border-b border-[#6c6c72] pb-0.5 text-[13px] text-[#a8a8a2] transition-colors hover:border-[#f5f0e7] hover:text-[#f5f0e7]"
          >
            {showAdditional
              ? 'Hide 4 additional projects'
              : 'Plus 4 additional projects (Twilio Voice, Productivity, Wellness, Web3) →'}
          </button>

          {showAdditional && (
            <div className="mt-4 divide-y divide-[#a8a8a2]/12 border-y border-[#a8a8a2]/12">
              {ADDITIONAL_PROJECTS.map((project) => (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="group flex w-full items-center justify-between gap-4 py-3.5 text-left transition-colors hover:bg-[#16161b]/40 sm:px-2"
                >
                  <div>
                    <p className="font-editorial text-[19px] text-[#f5f0e7] group-hover:text-[#f3e78b]">
                      {project.title}
                    </p>
                    <p className="text-[13px] text-[#a8a8a2]/80">
                      {project.roleLabel} — {project.subtitle}
                    </p>
                  </div>
                  <ArrowUpRightIcon
                    size={14}
                    className="shrink-0 text-[#a8a8a2]/70 group-hover:text-[#f5f0e7]"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        <p className="mt-5 text-[12px] text-[#a8a8a2]/65">
          Public App Store listings may reflect updates added after my original contribution.
        </p>
      </div>
    </section>
  );
}
