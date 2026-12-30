import { motion, useReducedMotion } from 'framer-motion';
import { AwardIcon, BookOpenIcon } from './CounterformIcons';

const chapters = [
  {
    year: '2022',
    company: 'SCC Infotech LLP',
    title: 'The whole app.',
    story: 'I learned to take a Flutter app from wireframes to Google Play and the App Store. Along the way, I wrote native features in Kotlin and Swift.',
    color: '#1eccc6',
    note: 'Golden Pearl Award – Self Learner',
    icon: AwardIcon,
  },
  {
    year: '2024',
    company: 'Codex Lancers',
    title: 'The next developer.',
    story: 'Code reviews changed how I wrote my own code. If a teammate needed to change a feature six months later, would they know where to start?',
    color: '#6881ed',
    note: 'Supportive Hand Award',
    icon: AwardIcon,
  },
  {
    year: '2025 – Now',
    company: 'Devsto',
    title: 'The person using it.',
    story: '“Did my order go through?” If the connection drops, the app should make that clear. I plan for these moments with clients and follow up after launch.',
    color: '#9e34e3',
    note: 'Studying Flutter internals',
    icon: BookOpenIcon,
  },
];

// The three paths meet at the chapter markers, one grid column apart.
const threads = [
  'M18 68 C136 68 184 46 302 46 S468 22 586 22 S724 8 816 8',
  'M302 46 C420 46 468 76 586 22 S736 54 816 32',
  'M586 22 C685 22 722 84 816 56',
];

function GrowthThreads() {
  const reduced = useReducedMotion();

  return (
    <motion.svg
      aria-hidden="true"
      initial={reduced ? "drawn" : "start"}
      whileInView="drawn"
      viewport={{ once: true }}
      viewBox="0 0 852 88"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-x-0 top-0 hidden h-[88px] w-full md:block"
      fill="none"
    >
      <defs>
        <linearGradient id="growth-thread" gradientUnits="userSpaceOnUse" x1="18" x2="816">
          <stop stopColor={chapters[0].color} />
          <stop offset="0.356" stopColor={chapters[1].color} />
          <stop offset="0.712" stopColor={chapters[2].color} />
          <stop offset="1" stopColor={chapters[2].color} stopOpacity="0" />
        </linearGradient>
      </defs>
      {threads.map((path, index) => (
        <motion.path
          key={path}
          d={path}
          stroke="url(#growth-thread)"
          strokeWidth="1.25"
          strokeOpacity={0.76 - index * 0.16}
          variants={{ start: { pathLength: 0 }, drawn: { pathLength: 1 } }}
          transition={{ delay: index * 0.4, duration: 1.16 - index * 0.4, ease: 'linear' }}
        />
      ))}
    </motion.svg>
  );
}

function ChapterMark({ index }: { index: number }) {
  const position = ['md:top-[50px]', 'md:top-[28px]', 'md:top-1'][index];

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 36 36"
      className={'absolute top-[-9px] left-0 size-9 ' + position}
      style={{ color: chapters[index].color }}
      fill="none"
      stroke="currentColor"
    >
      <circle cx="18" cy="18" r="8" className="fill-hg-bg" strokeOpacity=".65" />
      {index >= 1 && <circle cx="18" cy="18" r="12" strokeOpacity=".42" />}
      {index >= 2 && <circle cx="18" cy="18" r="16" strokeOpacity=".4" strokeDasharray="1 3" />}
      <circle cx="18" cy="18" r="3" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function QuietGrowth() {
  return (
    <section
      id="growth"
      aria-labelledby="growth-heading"
      className="mx-auto max-w-4xl border-t border-hg-ink/12 px-6 py-20 sm:px-10 sm:py-24"
    >
      <h2
        id="growth-heading"
        className="font-editorial text-[2.2rem] leading-[1.08] font-normal tracking-[-0.02em] text-hg-ink sm:text-[3rem]"
      >
        How I grew.
      </h2>
      <p className="mt-3 max-w-[53ch] text-[15px] text-balance leading-[1.7] text-hg-ink-secondary">
        I started one screen at a time. I’m grateful to the teams and clients who trusted me with more.
      </p>

      <div className="relative mt-11 md:mt-6 md:-mr-9">
        <GrowthThreads />
        <ol className="md:grid md:grid-cols-3">
          {chapters.map(({ year, company, title, story, note, icon: Icon, color }, index) => (
            <li
              key={company}
              className="relative flex flex-col pb-10 pl-12 last:pb-0 md:row-span-4 md:grid md:grid-rows-subgrid md:pt-25 md:pr-9 md:pb-0 md:pl-0"
            >
              {index < chapters.length - 1 && (
                <span
                  aria-hidden="true"
                  className="absolute top-[9px] bottom-[-9px] left-[17.5px] w-px opacity-40 md:hidden"
                  style={{ background: 'linear-gradient(' + color + ', ' + chapters[index + 1].color + ')' }}
                />
              )}
              <ChapterMark index={index} />
              <p className="flex flex-wrap items-baseline gap-x-2 text-[12px] leading-[18px] text-hg-ink-secondary">
                <span className="text-[11px] tracking-[0.09em] uppercase tabular-nums" style={{ color }}>
                  {year}
                </span>
                <span aria-hidden="true">·</span>
                {company}
              </p>
              <h3 className="font-editorial mt-3 text-[25px] leading-[1.15] tracking-[-0.02em] text-hg-ink">
                {title}
              </h3>
              <p className="mt-2 text-[14px] leading-[1.7] text-pretty text-hg-ink-secondary">
                {story}
              </p>
              <p className="mt-5 flex items-start gap-2 border-t border-hg-ink/10 pt-4 text-[12px] leading-[1.55] text-hg-ink/80">
                <Icon aria-hidden="true" size={16} className="mt-px shrink-0" />
                {note}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
