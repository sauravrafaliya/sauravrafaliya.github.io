import { EDUCATION, EXPERIENCE, HOW_I_WORK } from '../data/dna';
import { ProfilePhoto } from './ProfilePhoto';
import { QuietGrowth } from './QuietGrowth';
import { Reveal } from './Reveal';

/**
 * Experience & Approach + brief grounded About & Recognition.
 */
export function ExperienceAndAbout() {
  return (
    <>
      <section
        id="experience"
        className="mx-auto max-w-4xl border-t border-[#a8a8a2]/14 px-6 py-20 sm:px-10 sm:py-24"
      >
        <h2 className="font-editorial text-[2.2rem] leading-[1.08] font-normal tracking-[-0.02em] text-[#f5f0e7] sm:text-[3rem]">
          Experience &amp; approach.
        </h2>

        <div className="mt-10 divide-y divide-[#a8a8a2]/12">
          {EXPERIENCE.map((item) => (
            <div
              key={item.company}
              className="grid gap-3 py-6 sm:grid-cols-12 sm:items-baseline"
            >
              <p className="text-[13px] text-[#a8a8a2]/80 sm:col-span-3">
                {item.period}
              </p>
              <div className="sm:col-span-4">
                <p className="font-editorial text-[22px] text-[#f5f0e7]">
                  {item.company}
                </p>
                <p className="text-[13px] text-[#a8a8a2]">{item.role}</p>
              </div>
              <p className="text-[13px] leading-[1.65] text-[#a8a8a2]/85 sm:col-span-5">
                {item.company === 'Codex Lancers' ? (
                  <>
                    Technical decisions, <span className="text-[#f5f0e7]">Clean Architecture</span> with GetX and BLoC/Cubit, code reviews, and hands-on guidance for{' '}
                    <span className="border-b border-[#f3e78b]/40 pb-px text-[#f5f0e7]">
                      3–4 Flutter developers
                    </span>
                    .
                  </>
                ) : (
                  item.summary
                )}
              </p>
            </div>
          ))}
        </div>

        {/* How I work */}
        <div className="mt-14 grid gap-8 border-t border-[#a8a8a2]/14 pt-12 md:grid-cols-2 md:gap-x-12 md:gap-y-10">
          {HOW_I_WORK.map((item) => (
            <div key={item.label}>
              <h3 className="font-editorial text-[21px] text-[#f5f0e7]">
                {item.label}
              </h3>
              <p className="mt-2 text-[14px] leading-[1.7] text-[#a8a8a2]">
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      <QuietGrowth />

      {/* Brief About & soft social proof (tucked calmly below work, not at the top) */}
      <section
        id="about"
        className="mx-auto max-w-4xl border-t border-[#a8a8a2]/14 px-6 py-20 sm:px-10 sm:py-24"
      >
        <Reveal>
          <div className="grid gap-8 md:grid-cols-12">
          <div className="flex items-center gap-5 md:col-span-4 md:flex-col md:items-start md:gap-6">
            <ProfilePhoto size={136} />
            <h2 className="font-editorial text-[2.1rem] leading-[1.1] font-normal text-[#f5f0e7]">
              About
            </h2>
          </div>

          <div className="space-y-4 text-[15px] leading-[1.75] text-[#a8a8a2] md:col-span-8">
            <p>
              I am a product-oriented software engineer based in Surat, Gujarat. Before writing code, I focus on why a product is being built, what actual problem it solves, and the simplest useful experience for its users.
            </p>
            <p>
              I enjoy working across different industries and product challenges — and I communicate directly on video calls with founders, product managers, and clients to align on requirements and trade-offs.
            </p>

            {/* Quiet senior-maturity reflection (100% aligned with Saurav's DNA) */}
            <blockquote className="mt-2 border-l-2 border-[#f3e78b]/75 pl-4 text-[14px] leading-[1.7] text-[#a8a8a2]">
              <span className="block text-[11px] uppercase tracking-[0.1em] text-[#f3e78b]">
                What I’d do differently
              </span>
              If I rebuilt my earlier solo apps today, I’d write{' '}
              <span className="text-[#f5f0e7] border-b border-[#f3e78b]/40 pb-px">
                automated tests
              </span>{' '}
              around <span className="text-[#f5f0e7]">checkout</span> and{' '}
              <span className="text-[#f5f0e7]">realtime reconnect states</span> from week one.
            </blockquote>

            <p className="pt-2 text-[13px] text-[#a8a8a2]/80">
              Education: {EDUCATION[0].degree}, {EDUCATION[0].institution} ({EDUCATION[0].year}).
            </p>
          </div>
        </div>
        </Reveal>
      </section>
    </>
  );
}
