import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeftIcon, ChevronRightIcon, CloseIcon } from './CounterformIcons';

const CALM_EASE = [0.22, 1, 0.36, 1] as const;

const SHOT_COUNTS: Record<string, number> = {
  drinqup: 4,
  carecheck: 4,
  litta: 4,
  'sunrise-solar': 4,
  sentimap: 4,
  gghk: 4,
  'carshops-dealer': 4,
  'carshops-seller': 4,
  diz: 4,
  'sunrise-diamonds': 4,
  connectgia: 4,
};

interface ScreenshotStripProps {
  appId: string;
  appTitle: string;
  compact?: boolean;
}

/**
 * Clean editorial strip of REAL official Apple App Store screenshots.
 * Click any screen to inspect it full-size in a calm dark lightbox.
 */
export function ScreenshotStrip({
  appId,
  appTitle,
  compact = false,
}: ScreenshotStripProps) {
  const count = SHOT_COUNTS[appId] ?? 0;
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const shots = Array.from({ length: count }, (_, i) => `${import.meta.env.BASE_URL}screenshots/${appId}/${i + 1}.jpg`);

  useEffect(() => {
    if (openIndex === null) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenIndex(null);
      if (e.key === 'ArrowRight') setOpenIndex((i) => (i === null ? 0 : (i + 1) % shots.length));
      if (e.key === 'ArrowLeft')
        setOpenIndex((i) => (i === null ? 0 : (i - 1 + shots.length) % shots.length));
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [openIndex, shots.length]);

  if (count === 0) return null;

  return (
    <>
      <div className={compact ? 'mt-7' : 'mt-8'}>
        <div
          className={`flex gap-3 overflow-x-auto pb-2 sm:gap-4 ${
            compact ? '' : 'sm:grid sm:grid-cols-4 sm:overflow-visible sm:pb-0'
          }`}
        >
          {shots.map((src, idx) => (
            <button
              key={src}
              type="button"
              onClick={() => setOpenIndex(idx)}
              aria-label={`View ${appTitle} screenshot ${idx + 1} full size`}
              className={`group relative shrink-0 overflow-hidden rounded-[16px] bg-[#0e0e11] ring-1 ring-[#f5f0e7]/12 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:ring-[#f5f0e7]/35 focus-visible:ring-[#f3e78b] ${
                compact ? 'w-[126px] sm:w-[138px]' : 'w-[160px] sm:w-full'
              }`}
            >
              <img
                src={src}
                alt={`${appTitle} live App Store screenshot ${idx + 1}`}
                loading="lazy"
                className="aspect-[9/19.5] w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]"
              />
            </button>
          ))}
        </div>

        <p className="mt-2.5 text-[11.5px] text-[#a8a8a2]/65">
          Live App Store screens (click any screen to enlarge — may include post-handoff updates).
        </p>
      </div>

      {/* Minimal Dark Lightbox */}
      <AnimatePresence>
        {openIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${appTitle} screenshot viewer`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setOpenIndex(null)}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-5 backdrop-blur-sm"
          >
            <button
              type="button"
              onClick={() => setOpenIndex(null)}
              aria-label="Close screenshot viewer"
              className="absolute top-5 right-5 flex h-10 w-10 items-center justify-center rounded-full border border-[#f5f0e7]/18 bg-[#0e0e11] text-[#f5f0e7] transition-colors hover:border-[#f3e78b]"
            >
              <CloseIcon size={18} />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setOpenIndex((openIndex - 1 + shots.length) % shots.length);
              }}
              aria-label="Previous screenshot"
              className="hidden h-10 w-10 items-center justify-center rounded-full border border-[#f5f0e7]/18 bg-[#0e0e11] text-[#f5f0e7] transition-colors hover:border-[#f3e78b] sm:mr-6 sm:flex"
            >
              <ChevronLeftIcon size={18} />
            </button>

            <motion.img
              key={shots[openIndex]}
              src={shots[openIndex]}
              alt={`${appTitle} screenshot ${openIndex + 1}`}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.22, ease: CALM_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[85vh] w-auto max-w-[90vw] rounded-[22px] shadow-2xl ring-1 ring-[#f5f0e7]/16"
            />

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setOpenIndex((openIndex + 1) % shots.length);
              }}
              aria-label="Next screenshot"
              className="hidden h-10 w-10 items-center justify-center rounded-full border border-[#f5f0e7]/18 bg-[#0e0e11] text-[#f5f0e7] transition-colors hover:border-[#f3e78b] sm:ml-6 sm:flex"
            >
              <ChevronRightIcon size={18} />
            </button>

            <span className="absolute bottom-5 left-1/2 -translate-x-1/2 text-[12px] tabular-nums text-[#a8a8a2]">
              {appTitle} · {openIndex + 1} / {shots.length}
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
