import { useState } from 'react';
import { PROFILE } from '../data/dna';
import { ArrowUpIcon, ArrowUpRightIcon, CheckIcon, CopyIcon } from './CounterformIcons';

const TOPICS = [
  {
    id: 'role',
    label: 'a full-time role',
    detail:
      'Senior Flutter or mobile engineer, remote, with international or Indian teams. I work from IST and overlap with UK, EU and US mornings.',
    prompt: 'The team, the product, and what this person would own…',
  },
  {
    id: 'contract',
    label: 'a contract project',
    detail:
      'End-to-end Flutter apps, Stripe or PayPal payments, realtime calling and chat, and native Method Channels.',
    prompt: 'What the app does, where it is today, and your timeline…',
  },
  {
    id: 'rescue',
    label: 'fixing an existing app',
    detail:
      'Crashes, unstable releases, or features that break under real use. Tell me what is going wrong and I will tell you how I would approach it.',
    prompt: 'What is breaking, and on which platform…',
  },
] as const;

const CONTACT = PROFILE.contact;

const LINKS = [
  { label: 'WhatsApp', value: CONTACT.phoneDisplay, href: CONTACT.whatsappUrl },
  { label: 'LinkedIn', value: 'saurav-rafaliya', href: CONTACT.linkedinUrl },
  { label: 'GitHub', value: 'sauravrafaliya', href: CONTACT.githubUrl },
  { label: 'Résumé', value: 'View PDF', href: CONTACT.resumeUrl },
];

const ROW = 'flex min-h-[60px] items-center justify-between gap-4 border-b border-hg-ink/12';

/**
 * Contact section, written as a short letter the visitor completes.
 * There is no backend: the letter opens pre-filled in WhatsApp or the mail app.
 */
export function ClosingFooter() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [topicId, setTopicId] = useState<(typeof TOPICS)[number]['id']>('role');
  const [note, setNote] = useState('');

  const topic = TOPICS.find((t) => t.id === topicId) ?? TOPICS[0];
  const sender = name.trim();

  const message = [
    sender ? `Hi Saurav, I’m ${sender}.` : 'Hi Saurav,',
    `I’d like to talk about ${topic.label}.`,
    note.trim(),
  ]
    .filter(Boolean)
    .join('\n\n');

  const subject = `Portfolio: ${topic.label}${sender ? ` (${sender})` : ''}`;
  const whatsappHref = `${CONTACT.whatsappUrl}?text=${encodeURIComponent(message)}`;
  const mailtoHref = `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard blocked: the address stays visible and selectable
    }
  };

  return (
    <footer
      id="contact"
      className="mx-auto max-w-4xl border-t border-hg-ink/12 px-6 pt-20 pb-14 sm:px-10 sm:pt-28"
    >
      <h2 className="font-editorial text-[3rem] leading-none font-normal tracking-[-0.025em] text-hg-ink sm:text-[4.75rem]">
        Let’s <span className="text-hg-focus italic">connect.</span>
      </h2>
      <p className="mt-5 max-w-md text-[15px] leading-relaxed text-hg-ink-secondary">
        Finish this note and send it. It comes straight to me, and I reply within 24 hours.
      </p>

      <div className="mt-14 grid gap-16 lg:grid-cols-[minmax(0,1fr)_288px] lg:gap-12">
        {/* The letter */}
        <div>
          <div className="font-editorial text-[1.6rem] leading-[1.45] text-hg-ink sm:text-[1.9rem]">
            <label className="flex flex-wrap items-baseline gap-x-2.5">
              <span>Hi Saurav, I’m</span>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="your name"
                autoComplete="name"
                aria-label="Your name or company"
                className="min-w-[8rem] flex-1 rounded-none border-b border-hg-ink/30 bg-transparent pb-0.5 text-hg-focus transition-colors placeholder:text-hg-ink-secondary/70 placeholder:italic focus:border-hg-focus focus:outline-none focus-visible:outline-none"
              />
            </label>

            <fieldset className="mt-6">
              <legend>I’d like to talk about</legend>
              <div className="mt-3 flex flex-wrap gap-2 font-sans text-[14px] leading-none">
                {TOPICS.map((t) => (
                  <label
                    key={t.id}
                    className="flex min-h-11 cursor-pointer items-center rounded-full border border-hg-ink/18 px-3.5 text-hg-ink-secondary transition-colors hover:border-hg-ink/45 hover:text-hg-ink has-checked:border-hg-focus has-checked:text-hg-focus has-focus-visible:outline-2 has-focus-visible:outline-offset-3 has-focus-visible:outline-hg-focus"
                  >
                    <input
                      type="radio"
                      name="contact-topic"
                      value={t.id}
                      checked={t.id === topicId}
                      onChange={() => setTopicId(t.id)}
                      className="sr-only"
                    />
                    {t.label}
                  </label>
                ))}
              </div>
            </fieldset>
          </div>

          {/* All three share one grid cell, so switching topics never moves the page */}
          <div className="mt-4 grid max-w-lg text-[14px] leading-[1.65] text-hg-ink-secondary">
            {TOPICS.map((t) => (
              <p
                key={t.id}
                className={`col-start-1 row-start-1 transition-opacity duration-300 ${
                  t.id === topicId ? 'opacity-100' : 'invisible opacity-0'
                }`}
              >
                {t.detail}
              </p>
            ))}
          </div>

          <textarea
            rows={3}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder={topic.prompt}
            aria-label="Details (optional)"
            className="mt-6 block field-sizing-content min-h-[6.5rem] w-full resize-none rounded-none border-b border-hg-ink/30 bg-transparent py-2 text-[16px] leading-relaxed text-hg-ink transition-colors placeholder:text-hg-ink-secondary/70 focus:border-hg-focus focus:outline-none focus-visible:outline-none"
          />

          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-hg-ink px-6 text-[14px] font-medium text-hg-bg transition-opacity hover:opacity-90"
            >
              Send on WhatsApp
              <ArrowUpRightIcon size={14} />
            </a>
            <a
              href={mailtoHref}
              className="inline-flex min-h-12 items-center text-[14px] text-hg-ink underline decoration-hg-ink/35 underline-offset-[6px] transition-colors hover:text-hg-focus hover:decoration-hg-focus"
            >
              Send by email
            </a>
          </div>
          <p className="mt-3 text-[13px] text-hg-ink-secondary">
            Opens the app with your note filled in. Nothing is sent until you press send there.
          </p>
        </div>

        {/* Direct channels */}
        <div>
          <h3 className="font-editorial text-[1.6rem] leading-[1.45] text-hg-ink sm:text-[1.9rem]">
            Or reach me directly
          </h3>
          <ul className="mt-3 border-t border-hg-ink/12 text-[14px]">
            <li className={ROW}>
              <a
                href={`mailto:${CONTACT.email}`}
                className="min-w-0 truncate py-3 text-hg-ink transition-colors hover:text-hg-focus"
              >
                {CONTACT.email}
              </a>
              <button
                type="button"
                onClick={handleCopy}
                aria-label="Copy email address"
                className="-mr-3 flex size-10 shrink-0 cursor-pointer items-center justify-center text-hg-ink-secondary transition-colors hover:text-hg-focus"
              >
                {copied ? <CheckIcon size={16} className="text-spec-teal" /> : <CopyIcon size={16} />}
              </button>
              <span role="status" className="sr-only">
                {copied ? 'Email address copied' : ''}
              </span>
            </li>
            {LINKS.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className={`group transition-colors hover:border-hg-focus ${ROW}`}
                >
                  <span className="text-hg-ink transition-colors group-hover:text-hg-focus">{link.label}</span>
                  <span className="flex items-center gap-2.5 text-[13px] tabular-nums text-hg-ink-secondary">
                    {link.value}
                    <ArrowUpRightIcon
                      size={14}
                      className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-20 flex flex-col justify-between gap-3 border-t border-hg-ink/12 pt-6 text-[13px] text-hg-ink-secondary sm:flex-row">
        <span>
          © 2026 {PROFILE.name} · {PROFILE.location} · Updated Dec 2026
        </span>
        <a href="#top" className="inline-flex items-center gap-1.5 transition-colors hover:text-hg-ink">
          <span>Back to top</span>
          <ArrowUpIcon size={13} />
        </a>
      </div>
    </footer>
  );
}
