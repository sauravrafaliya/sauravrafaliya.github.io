import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { CASE_STUDIES, TOP_THREE_LINKS } from '../data/dna';
import {
  ArrowUpIcon,
  BriefcaseIcon,
  ChevronDownIcon,
  CodeIcon,
  GridIcon,
  LayersIcon,
  ListIcon,
  MailIcon,
  SproutIcon,
  UserIcon,
  WrenchIcon,
} from './CounterformIcons';

const DESKTOP_LINKS = [
  { id: 'cases', label: 'Work' },
  { id: 'proof', label: 'Proof' },
  { id: 'growth', label: 'Growth' },
  { id: 'about', label: 'About' },
];

const ALL_SECTIONS = [
  { id: 'top', label: 'Back to top', icon: ArrowUpIcon },
  { id: 'cases', label: 'Case studies', icon: LayersIcon },
  { id: 'proof', label: 'Technical proof', icon: CodeIcon },
  { id: 'toolkit', label: 'Daily toolkit', icon: WrenchIcon },
  { id: 'apps', label: 'More published apps', icon: GridIcon },
  { id: 'experience', label: 'Experience & approach', icon: BriefcaseIcon },
  { id: 'growth', label: 'How I grew', icon: SproutIcon },
  { id: 'about', label: 'About', icon: UserIcon },
  { id: 'contact', label: 'Contact & availability', icon: MailIcon },
];

function MobileMenu({ active }: { active: string }) {
  const [open, setOpen] = useState(false);
  const container = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const dismissOutside = (event: Event) => {
      if (!container.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        trigger.current?.focus();
      }
    };
    document.addEventListener('pointerdown', dismissOutside);
    document.addEventListener('focusin', dismissOutside);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', dismissOutside);
      document.removeEventListener('focusin', dismissOutside);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div ref={container} className="relative md:hidden">
      <button
        ref={trigger}
        type="button"
        aria-expanded={open}
        aria-controls="mobile-navigation"
        onClick={() => setOpen((v) => !v)}
        className="flex h-10 cursor-pointer items-center gap-1.5 text-[13px] text-hg-ink-secondary transition-colors hover:text-hg-ink aria-expanded:text-hg-ink"
      >
        <ListIcon size={16} aria-hidden="true" />
        <span>Menu</span>
        <ChevronDownIcon
          size={13}
          aria-hidden="true"
          className={open ? 'rotate-180 motion-safe:transition-transform' : 'motion-safe:transition-transform'}
        />
      </button>

      <ul
        id="mobile-navigation"
        hidden={!open}
        onClick={(event) => {
          if ((event.target as Element).closest('a')) setOpen(false);
        }}
        className="quick-navigation absolute top-full right-0 mt-2 w-[min(19rem,calc(100vw-3rem))] overflow-y-auto overscroll-contain rounded-2xl border border-hg-ink/15 bg-hg-surface-deep p-2 text-[14px] shadow-[0_18px_50px_#0009]"
      >
        {ALL_SECTIONS.map(({ id, label, icon: Icon }) => (
          <li key={id}>
            <a
              href={'#' + id}
              aria-current={active === id ? 'location' : undefined}
              className="flex min-h-11 items-center gap-3 rounded-lg px-3 text-hg-ink/80 transition-colors hover:bg-white/5 hover:text-hg-ink aria-[current]:bg-white/5 aria-[current]:text-hg-ink"
            >
              <Icon
                aria-hidden="true"
                size={16}
                className={active === id ? 'text-spec-teal' : 'text-hg-ink-secondary'}
              />
              {label}
              {active === id && (
                <span aria-hidden="true" className="ml-auto size-1.5 rounded-full bg-spec-teal" />
              )}
            </a>
            {id === 'cases' && (
              <div className="mb-1 flex items-center justify-evenly border-b border-hg-ink/10 pb-1">
                {CASE_STUDIES.map((study) => (
                  <a
                    key={study.id}
                    href={'#' + study.id}
                    className="flex min-h-10 grow items-center justify-center text-[12px] text-hg-ink-secondary transition-colors hover:text-hg-ink"
                  >
                    {TOP_THREE_LINKS.find((app) => app.id === study.projectId)?.label ?? study.title}
                  </a>
                ))}
              </div>
            )}
          </li>
        ))}
        <li className="mt-1 border-t border-hg-ink/10 pt-2">
          <a
            href="#contact"
            className="flex min-h-11 items-center justify-center rounded-full bg-hg-ink text-[13px] font-medium text-hg-bg"
          >
            Let’s connect
          </a>
        </li>
      </ul>
    </div>
  );
}

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('top');
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 34,
    restDelta: 0.001,
  });

  useEffect(() => {
    const targets = ALL_SECTIONS.map(({ id }) => document.getElementById(id));
    const update = () => {
      setScrolled(window.scrollY > 28);
      const atEnd =
        window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      let current = 'top';
      for (const target of targets) {
        if (target && target.getBoundingClientRect().top <= 148) current = target.id;
      }
      setActive(atEnd ? 'contact' : current);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  // Map sub-sections cleanly onto the 4 top-level desktop links
  const desktopActive =
    active === 'toolkit' || active === 'apps'
      ? 'proof'
      : active === 'experience'
        ? 'growth'
        : active;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        scrolled
          ? 'border-b border-hg-ink/10 bg-[#050506]/95 backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      {/* Whisper-thin 1px spectral scroll progress hairline */}
      <motion.div
        style={{
          scaleX,
          background:
            'linear-gradient(to right, #1eccc6 0%, #6881ed 45%, #9e34e3 100%)',
        }}
        className={`pointer-events-none absolute inset-x-0 -bottom-px h-px origin-left transition-opacity duration-300 ${
          scrolled ? 'opacity-75' : 'opacity-0'
        }`}
        aria-hidden="true"
      />

      <div className="mx-auto flex h-16 max-w-4xl items-center justify-between gap-4 px-6 sm:px-10">
        {/* Left: calm lowercase editorial wordmark */}
        <a
          href="#top"
          className="font-editorial shrink-0 text-[20px] tracking-[-0.015em] text-hg-ink transition-opacity hover:opacity-80"
        >
          saurav rafaliya
        </a>

        {/* Center: 4 calm links directly on the bar (zero box clutter) */}
        <nav
          className="hidden items-center gap-8 text-[13px] md:flex"
          aria-label="Primary"
        >
          {DESKTOP_LINKS.map((link) => {
            const isActive = desktopActive === link.id;
            return (
              <a
                key={link.id}
                href={'#' + link.id}
                aria-current={isActive ? 'location' : undefined}
                className={`relative py-2 transition-colors ${
                  isActive ? 'text-hg-ink' : 'text-hg-ink-secondary hover:text-hg-ink'
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="headerSolidActiveUnderline"
                    transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-x-0 bottom-0 h-[1.5px] rounded-full bg-hg-focus"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right: crisp Let's connect pill on desktop / compact Menu on mobile */}
        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="hidden rounded-full bg-hg-ink px-4 py-1.5 text-[13px] font-medium text-hg-bg transition-opacity hover:opacity-90 md:inline-flex"
          >
            Let’s connect
          </a>

          <MobileMenu active={active} />
        </div>
      </div>
    </header>
  );
}
