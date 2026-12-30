import { useLayoutEffect, useRef, useState, type CSSProperties } from 'react';
import { PROFILE, TOP_THREE_LINKS } from '../data/dna';
import { AppIconBadge } from './AppIconBadge';
import { ArrowUpRightIcon, ReplayIcon } from './CounterformIcons';
import { HeroPortrait } from './HeroPortrait';
import { playHero } from './heroFlight';

interface Tool {
  id: string;
  label: string;
  tier: string;
  detail: string;
  color: string;
  isDot?: boolean;
}

const TOOLS: Tool[] = [
  { id: 'flutter', label: 'Flutter', tier: 'Core mastery', detail: 'Android · iOS · Web · 13+ published apps', color: '#45d1fd' },
  { id: 'dart', label: 'Dart', tier: 'Core mastery', detail: 'Null-safe architecture & business logic', color: '#29b6f6' },
  { id: 'firebase', label: 'Firebase', tier: 'Core mastery', detail: 'Firestore · Auth · FCM · Cloud Functions', color: '#ffca28' },
  { id: 'supabase', label: 'Supabase', tier: 'Production', detail: 'Auth · Edge Functions · RPC · Realtime', color: '#3ecf8e' },
  { id: 'stripe', label: 'Stripe', tier: 'Production', detail: 'Consumer payments & checkout flows', color: '#8a85ff' },
  { id: 'agora', label: 'Agora', tier: 'Production', detail: 'Audio & video calling in CareCheck', color: '#099dfd' },
  { id: 'socketio', label: 'Socket.IO', tier: 'Production', detail: 'Dual-app realtime sync in DrinQUP', color: '#f5f0e7' },
  { id: 'twilio', label: 'Twilio', tier: 'Production', detail: 'Voice calling & OTP authentication', color: '#f22f46' },
  { id: 'git', label: 'Git', tier: 'Core workflow', detail: 'Branching, PR reviews & release control', color: '#f05032' },
  { id: 'node', label: 'Node.js', tier: 'AI-assisted', detail: 'Express APIs & backend workflows (reviewed)', color: '#68a063' },
  { id: 'react', label: 'React', tier: 'AI-assisted', detail: 'Web UI & TypeScript delivery (reviewed)', color: '#61dafb' },
  { id: 'postgres', label: 'PostgreSQL', tier: 'AI-assisted', detail: 'Schema modelling & app queries', color: '#6fa8dc' },
  { id: 'dot-1', label: 'Always evolving', tier: 'Next', detail: 'Automated unit, widget & integration tests', color: '#f3e78b', isDot: true },
  { id: 'dot-2', label: 'Always evolving', tier: 'Next', detail: 'Deeper PostgreSQL theory & tuning', color: '#f3e78b', isDot: true },
  { id: 'dot-3', label: 'Always evolving', tier: 'Next', detail: 'Deeper Flutter internals & system design', color: '#f3e78b', isDot: true },
];

export function Hero() {
  const hero = useRef<HTMLElement>(null);
  const [replay, setReplay] = useState(0);
  const [active, setActive] = useState<Tool | null>(null);

  useLayoutEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (preference.matches || !hero.current) return;
    const stop = playHero(hero.current, replay > 0);
    preference.addEventListener('change', stop);
    return () => {
      stop();
      preference.removeEventListener('change', stop);
    };
  }, [replay]);

  return (
    <section id="top" ref={hero} className="hero matte-grain relative overflow-clip">
      <canvas className="hero-wisp" aria-hidden="true" />
      <div className="relative mx-auto max-w-4xl px-6 sm:px-10">
        <div className="hero-intro">
          <HeroPortrait accent={active?.color} />
          <div>
            <p className="font-editorial text-[clamp(19px,5.7vw,25px)] leading-tight">{PROFILE.name}</p>
            <p className="mt-1 text-xs leading-relaxed text-[#a8a8a2] sm:text-[13px]">
              <span className="text-[#f5f0e7]">Senior Flutter Developer</span> · Mobile Engineer ·{' '}
              <span className="text-[#6881ed]">AI-Assisted Full-Stack</span>
              <span className="hidden sm:inline"> · </span>
              <span className="block sm:inline">
                <span className="text-[#f5f0e7]">5 yrs</span> · <span className="text-[#f5f0e7]">13+ published apps</span> (Android &amp; iOS)
              </span>
            </p>
          </div>
        </div>

        <h1 className="font-editorial max-w-3xl text-[clamp(2rem,8.9vw,3.75rem)] leading-[1.08] font-normal tracking-[-0.02em]">
          From idea to{' '}
          <span className="italic text-[#1eccc6]">App Store</span>
          <span className="text-[#a8a8a2]"> — </span>
          I build mobile products{' '}
          <span className="italic text-[#f7a731] underline decoration-[#f3e78b]/45 decoration-[1.5px] underline-offset-[6px]">
            end to end
          </span>
          .
        </h1>

        <div className="hero-stack">
          <div className="hero-tools" onMouseLeave={() => setActive(null)}>
            {TOOLS.map((tool) => (
              <button
                key={tool.id}
                type="button"
                style={{ '--brand': tool.color } as CSSProperties}
                className={tool.isDot ? 'hero-tool hero-tool--dot' : 'hero-tool'}
                aria-label={`${tool.label} (${tool.tier}): ${tool.detail}`}
                data-active={active === tool}
                onMouseEnter={() => setActive(tool)}
                onFocus={() => setActive(tool)}
                onClick={() => setActive(tool)}
                onBlur={() => setActive(null)}
                onKeyDown={(event) => {
                  if (event.key === 'Escape') setActive(null);
                }}
              >
                <span aria-hidden="true" className="hero-tool__badge">
                  <span
                    className="hero-tool__icon"
                    style={tool.isDot ? undefined : {
                      mask: `url(${import.meta.env.BASE_URL}tech-icons/${tool.id}.svg) center / contain no-repeat`,
                    }}
                  />
                </span>
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => {
              setActive(null);
              setReplay((n) => n + 1);
            }}
            className="hero-replay flex items-center gap-2 py-2 text-[11px] uppercase tracking-[0.12em] text-[#a8a8a2] hover:text-[#f5f0e7] motion-reduce:hidden"
          >
            <ReplayIcon size={14} /> Replay
          </button>
        </div>
        <div className="hero-detail" role="status">
          {active ? (
            <>
              <strong style={{ color: active.color }}>{active.label}</strong>
              <span className="ml-2 text-[11px] uppercase tracking-wide">{active.tier}</span>
              <span className="block sm:ml-3 sm:inline">{active.detail}</span>
            </>
          ) : (
            <span>Select a tool to see how I use it<span className="hidden sm:inline"> or explore the three dots for what I’m learning</span>.</span>
          )}
        </div>

        <p className="mt-8 max-w-xl text-[15px] leading-relaxed text-[#a8a8a2]">
          Published and maintained{' '}
          <span className="font-medium text-[#f5f0e7]">13+ apps</span> through{' '}
          <span className="text-[#f5f0e7]">store review</span>, versioning, flavours,{' '}
          <span className="text-[#f5f0e7]">Shorebird OTA</span>, and post-launch monitoring — extending to{' '}
          <span className="text-[#f5f0e7]">Node.js, React, Supabase &amp; PostgreSQL</span>{' '}
          with <span className="text-[#6881ed]">AI-assisted delivery</span>.
        </p>

        <p className="mt-2 max-w-xl text-[14px] leading-relaxed text-[#a8a8a2]">
          Available for{' '}
          <span className="text-[#f5f0e7]">full-time remote or contract</span> · Time-zone overlap with{' '}
          <span className="text-[#f5f0e7]">UK, EU &amp; US mornings</span> (IST).
        </p>

        {/* Primary actions */}
        <div className="mt-9 flex flex-wrap items-center gap-x-3 gap-y-3 sm:gap-6">
          <a
            href="#contact"
            className="rounded-full bg-[#f5f0e7] px-3 py-2.5 min-[360px]:px-4 sm:px-6 text-[14px] font-medium text-[#050506] transition-opacity hover:opacity-90"
          >
            Let’s talk
          </a>
          <a
            href={PROFILE.contact.resumeUrl}
            target="_blank"
            rel="noreferrer"
            className="border-b border-[#a8a8a2]/50 pb-0.5 text-[14px] text-[#f5f0e7] transition-colors hover:border-[#f3e78b] hover:text-[#f3e78b]"
          >
            <span className="hidden sm:inline">View résumé</span><span className="sm:hidden">Résumé</span>
          </a>
          <a
            href={PROFILE.contact.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-[14px] text-[#a8a8a2] transition-colors hover:text-[#f5f0e7]"
          >
            LinkedIn
            <ArrowUpRightIcon size={14} />
          </a>
        </div>

        {/* Micro-trust line */}
        <p className="mt-4 text-[12.5px] text-[#a8a8a2]/80">
          Replies <span className="text-[#f5f0e7]">within 24 hrs</span> ·{' '}
          <span className="border-b border-[#f3e78b]/40 pb-px text-[#f5f0e7]">
            No agency handoff
          </span>{' '}
          — you talk directly to the engineer who builds it.
        </p>

        <div className="mt-8 border-t border-[#a8a8a2]/14 pt-6">
          <p className="text-[11px] uppercase tracking-[0.12em] text-[#a8a8a2]/70">
            Three live apps on the App Store
          </p>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            {TOP_THREE_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.url}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between gap-3 border-b border-[#a8a8a2]/12 pb-3.5 transition-colors hover:border-[#f3e78b]"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <AppIconBadge appId={item.id} name={item.label} size={38} />
                  <div className="min-w-0">
                    <p className="font-editorial truncate text-[20px] leading-tight text-[#f5f0e7] transition-colors group-hover:text-[#f3e78b]">
                      {item.label}
                    </p>
                    <p className="truncate text-[12px] text-[#a8a8a2]/80">{item.role}</p>
                  </div>
                </div>
                <ArrowUpRightIcon
                  size={15}
                  className="shrink-0 text-[#a8a8a2]/70 group-hover:text-[#f3e78b]"
                />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
