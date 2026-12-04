import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { EASE_PREMIUM } from '../animations/variants';

export function Preloader() {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(!prefersReduced);

  useEffect(() => {
    if (prefersReduced) {
      setVisible(false);
      return;
    }
    const timer = window.setTimeout(() => setVisible(false), 450);
    return () => window.clearTimeout(timer);
  }, [prefersReduced]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.3, ease: EASE_PREMIUM } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[var(--bg-canvas)]"
        >
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, ease: EASE_PREMIUM }}
            className="flex items-center gap-3 font-mono text-xs tracking-[0.24em] text-[var(--text-muted)] uppercase"
          >
            <span className="h-2 w-2 rounded-full bg-[var(--accent-highlight)] ring-1 ring-[var(--text-ink)]" />
            <span>DEVA SREE M // PORTFOLIO</span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
