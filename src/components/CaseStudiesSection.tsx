import { CASE_STUDIES } from '../data/dna';
import { AppIconBadge } from './AppIconBadge';
import { ArrowUpRightIcon, CheckIcon } from './CounterformIcons';
import { Reveal } from './Reveal';
import { ScreenshotStrip } from './ScreenshotStrip';

/**
 * Three deep, honest case studies:
 * Every entry clearly states product, role, team context, what was built,
 * what was NOT built, technical challenge, approach, store link, and checkable outcome.
 */
export function CaseStudiesSection() {
  return (
    <section
      id="cases"
      className="mx-auto max-w-4xl border-t border-[#a8a8a2]/14 px-6 py-20 sm:px-10 sm:py-24"
    >
      <Reveal>
        <h2 className="font-editorial text-[2.2rem] leading-[1.08] font-normal tracking-[-0.02em] text-[#f5f0e7] sm:text-[3rem]">
          Three case studies.
        </h2>
        <p className="mt-2.5 max-w-lg text-[14px] leading-relaxed text-[#a8a8a2]">
          <span className="text-[#1eccc6]">Realtime</span>,{' '}
          <span className="text-[#6881ed]">stability rescue</span>, and{' '}
          <span className="text-[#f7a731]">dual payments</span> — with exact scope, trade-offs, and{' '}
          <span className="text-[#f5f0e7]">what I did not build</span>.
        </p>
      </Reveal>

      <div className="mt-14 space-y-20">
        {CASE_STUDIES.map((cs) => (
          <article
            key={cs.id}
            id={cs.id}
            className="group scroll-mt-22 border-t border-[#a8a8a2]/14 pt-10 first:border-t-0 first:pt-0"
          >
            {/* Eyebrow + accent bar */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span
                  className="h-[2px] w-7 rounded-full"
                  style={{ backgroundColor: cs.accent }}
                  aria-hidden="true"
                />
                <span className="text-[12px] tracking-[0.06em] uppercase text-[#a8a8a2]">
                  {cs.category}
                </span>
              </div>
              <span className="text-[12px] text-[#a8a8a2]/75">{cs.status}</span>
            </div>

            <div className="mt-5 flex items-center gap-4">
              {cs.projectId === 'drinqup' ? (
                <div className="flex shrink-0 -space-x-2">
                  <AppIconBadge appId="drinqup" name="DrinQUP" size={44} />
                  <AppIconBadge
                    appId="drinqup-bartender"
                    name="DrinQUP Bartender"
                    size={44}
                    className="ring-2 ring-[#050506]"
                  />
                </div>
              ) : (
                <AppIconBadge appId={cs.projectId} name={cs.title} size={46} />
              )}
              <div>
                <h3 className="font-editorial text-[2rem] leading-[1.08] font-normal text-[#f5f0e7] sm:text-[2.45rem]">
                  {cs.title}
                </h3>
                <p className="mt-1 text-[15px] text-[#a8a8a2]">{cs.product}</p>
              </div>
            </div>

            {/* Real official Apple App Store screenshots strip */}
            <ScreenshotStrip appId={cs.projectId} appTitle={cs.title} />

            {/* Quick metadata line */}
            <dl className="mt-7 grid gap-4 border-y border-[#a8a8a2]/12 py-4 text-[13px] sm:grid-cols-2">
              <div>
                <dt className="text-[#a8a8a2]/65">My role</dt>
                <dd className="mt-0.5 text-[#f5f0e7]">{cs.role}</dd>
              </div>
              <div>
                <dt className="text-[#a8a8a2]/65">Team context</dt>
                <dd className="mt-0.5 text-[#f5f0e7]">{cs.teamContext}</dd>
              </div>
            </dl>

            {/* Problem + Approach */}
            <div className="mt-7 grid gap-8 md:grid-cols-2">
              <div>
                <p className="text-[12px] uppercase tracking-[0.08em] text-[#a8a8a2]/70">
                  The hard part
                </p>
                <p className="mt-2.5 text-[14px] leading-[1.7] text-[#f5f0e7]/90">
                  {cs.technicalChallenge}
                </p>

                <p className="mt-6 text-[12px] uppercase tracking-[0.08em] text-[#a8a8a2]/70">
                  What I built
                </p>
                <ul className="mt-2.5 space-y-2">
                  {cs.built.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-[14px] leading-relaxed text-[#a8a8a2]"
                    >
                      <CheckIcon
                        size={14}
                        className="mt-1 shrink-0"
                        style={{ color: cs.accent }}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="text-[12px] uppercase tracking-[0.08em] text-[#a8a8a2]/70">
                  How I approached it
                </p>
                <ul className="mt-2.5 space-y-2.5">
                  {cs.decisionsAndApproach.map((item) => (
                    <li
                      key={item}
                      className="text-[14px] leading-[1.65] text-[#f5f0e7]/90"
                    >
                      — {item}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 border-l-2 border-[#f3e78b]/70 pl-4">
                  <p className="text-[11px] uppercase tracking-[0.08em] text-[#f3e78b]">
                    What I didn’t build / scope note
                  </p>
                  <p className="mt-1 text-[13px] leading-relaxed text-[#a8a8a2]">
                    {cs.didNotBuild}
                  </p>
                </div>
              </div>
            </div>

            {/* Outcome + Store links */}
            <div className="mt-7 flex flex-col justify-between gap-4 border-t border-[#a8a8a2]/12 pt-5 sm:flex-row sm:items-center">
              <p className="text-[13px] text-[#f5f0e7]">
                <span
                  className="mr-1.5 uppercase tracking-[0.08em] text-[11px]"
                  style={{ color: cs.accent }}
                >
                  Outcome ·
                </span>
                {cs.outcome}
              </p>

              <div className="flex shrink-0 flex-wrap items-center gap-5 text-[13px]">
                <a
                  href={cs.appStoreUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 border-b border-[#a8a8a2]/40 pb-0.5 text-[#f5f0e7] transition-colors hover:border-[#f3e78b] hover:text-[#f3e78b]"
                >
                  {cs.appStoreLabel}
                  <ArrowUpRightIcon size={13} />
                </a>
                {cs.secondaryUrl && cs.secondaryLabel && (
                  <a
                    href={cs.secondaryUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 border-b border-[#a8a8a2]/40 pb-0.5 text-[#f5f0e7] transition-colors hover:border-[#f3e78b] hover:text-[#f3e78b]"
                  >
                    {cs.secondaryLabel}
                    <ArrowUpRightIcon size={13} />
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
