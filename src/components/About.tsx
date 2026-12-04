import { motion } from 'framer-motion';
import { Code2, Cpu, Layers, Trophy } from 'lucide-react';
import { personalData } from '../data/personal';
import { SectionHeader } from './SectionHeader';
import { staggerContainer, staggerItem, fadeUpVariant, viewportOnce } from '../animations/variants';

const HIGHLIGHT_ICONS = [Layers, Code2, Cpu, Trophy];

export function About() {
  return (
    <section id="about" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="01 / About Me"
          heading="Beyond the"
          italicWord="Code."
        />

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Editorial Copy */}
          <motion.div
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="lg:col-span-6 space-y-6"
          >
            {personalData.about.paragraphs.map((paragraph, idx) => (
              <p
                key={idx}
                className="text-base leading-relaxed text-[var(--text-muted)] sm:text-lg"
              >
                {paragraph}
              </p>
            ))}

            <div className="rounded-3xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 shadow-sm">
              <div className="font-mono text-[11px] tracking-wider text-[var(--text-muted)] uppercase">
                Core Focus
              </div>
              <p className="mt-2 font-serif-editorial text-2xl text-[var(--text-ink)] sm:text-3xl leading-snug">
                &ldquo;Turning complex data and ideas into <span className="italic text-[var(--text-muted)]">clean, scalable</span> digital products.&rdquo;
              </p>
            </div>
          </motion.div>

          {/* Highlight Bento Grid */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="lg:col-span-6 grid gap-4 sm:grid-cols-2"
          >
            {personalData.about.highlights.map((item, idx) => {
              const Icon = HIGHLIGHT_ICONS[idx % HIGHLIGHT_ICONS.length];
              return (
                <motion.div
                  key={item.title}
                  variants={staggerItem}
                  className="group rounded-3xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 transition duration-300 hover:border-[var(--border-strong)] hover:-translate-y-1 shadow-sm"
                >
                  <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-muted)] text-[var(--text-ink)] transition group-hover:bg-[var(--accent-pill)] group-hover:text-[var(--accent-pill-text)]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-base font-bold text-[var(--text-ink)]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
