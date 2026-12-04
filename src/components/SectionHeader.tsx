import { motion } from 'framer-motion';
import { fadeUpVariant, viewportOnce } from '../animations/variants';

interface SectionHeaderProps {
  eyebrow: string;
  heading: string;
  italicWord?: string;
  description?: string;
}

export function SectionHeader({ eyebrow, heading, italicWord, description }: SectionHeaderProps) {
  return (
    <motion.div
      variants={fadeUpVariant}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      className="mb-12 md:mb-16 max-w-3xl"
    >
      <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-1 font-mono text-[11px] tracking-[0.16em] text-[var(--text-muted)] uppercase">
        <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-highlight)] ring-1 ring-[var(--text-ink)]" />
        <span>{eyebrow}</span>
      </div>
      <h2 className="font-serif-editorial text-4xl tracking-tight text-[var(--text-ink)] sm:text-5xl md:text-[3.4rem] leading-[1.04]">
        {heading}{' '}
        {italicWord && (
          <span className="italic text-[var(--text-muted)]">{italicWord}</span>
        )}
      </h2>
      {description && (
        <p className="mt-4 text-base text-[var(--text-muted)] sm:text-lg leading-relaxed">
          {description}
        </p>
      )}
    </motion.div>
  );
}
