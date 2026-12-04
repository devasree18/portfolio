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
    const timer = window.setTimeout(() => setVisible(false), 550);
    return () => window.clearTimeout(timer);
  }, [prefersReduced]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.35, ease: EASE_PREMIUM } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#08090B]"
        >
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: EASE_PREMIUM }}
            className="flex items-center gap-3 font-mono text-xs tracking-[0.25em] text-[#9298A3] uppercase"
          >
            <span className="h-2 w-2 rounded-full bg-[#C5FF4A] animate-pulse" />
            <span>DEVA SREE.M // INIT</span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
