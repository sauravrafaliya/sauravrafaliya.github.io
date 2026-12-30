import type { ReactNode } from 'react';
import { motion } from 'framer-motion';

const CALM_EASE = [0.22, 1, 0.36, 1] as const;

interface RevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

/**
 * Subtle, non-bouncy scroll reveal aligned with Spectral Editorial motion rules.
 * Uses `amount: 'some'` so tall sections on small viewports never get stuck invisible.
 */
export function Reveal({ children, delay = 0, className = '' }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.55, delay, ease: CALM_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
