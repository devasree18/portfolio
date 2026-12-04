import { motion } from 'framer-motion';
import { fadeUpVariant, viewportOnce } from '../animations/variants';

interface SectionHeaderProps {
  eyebrow: string;
  heading: string;
  description?: string;
}

export function SectionHeader({ eyebrow, heading, description }: SectionHeaderProps) {
  return (
    <motion.div
      variants={fadeUpVariant}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      className="mb-12 md:mb-16 max-w-3xl"
    >
      <div className="mb-3 inline-flex items-center gap-2.5 font-mono text-xs tracking-[0.2em] text-[#C5FF4A] uppercase">
        <span className="h-px w-6 bg-[#C5FF4A]" aria-hidden="true" />
        <span>{eyebrow}</span>
      </div>
      <h2 className="font-display text-3xl font-bold tracking-tight text-[#F5F5F5] sm:text-4xl md:text-5xl">
        {heading}
      </h2>
      {description && (
        <p className="mt-4 text-base text-[#9298A3] sm:text-lg leading-relaxed">
          {description}
        </p>
      )}
    </motion.div>
  );
}
