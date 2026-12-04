import { motion } from 'framer-motion';
import { engineeringQualities } from '../data/achievements';
import { SectionHeader } from './SectionHeader';
import { staggerContainer, staggerItem, viewportOnce } from '../animations/variants';

export function Approach() {
  return (
    <section id="approach" className="relative border-t border-[var(--border-hairline)] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="06 / Engineering Mindset"
          heading="How I Approach"
          italicWord="Engineering."
          description="Core strengths across problem-solving, leadership, communication, and project delivery."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {engineeringQualities.map((quality, index) => (
            <motion.article
              key={quality.id}
              variants={staggerItem}
              className={`group rounded-3xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 transition duration-300 hover:border-[var(--border-strong)] shadow-sm ${
                index === 0 ? 'lg:col-span-2' : ''
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs tracking-widest text-[var(--text-muted)]">
                  PRINCIPLE {quality.number}
                </span>
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full bg-[var(--border-strong)] transition group-hover:bg-[var(--accent-pill)]"
                />
              </div>

              <h3 className="mt-4 font-display text-xl font-bold text-[var(--text-ink)]">
                {quality.title}
              </h3>

              <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-muted)]">
                {quality.description}
              </p>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
