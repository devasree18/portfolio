import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, MapPin } from 'lucide-react';
import { journeyData } from '../data/journey';
import { SectionHeader } from './SectionHeader';
import { fadeUpVariant, viewportOnce } from '../animations/variants';

export function Journey() {
  return (
    <section id="journey" className="relative border-t border-[var(--border-hairline)] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="04 / Experience & Education"
          heading="Internships &"
          italicWord="Education."
          description="Hands-on industry internships and academic foundation in Computer Science and Data Analytics."
        />

        <div className="relative ml-3 border-l border-[var(--border-strong)] pl-7 sm:ml-4 sm:pl-10 space-y-6">
          {journeyData.map((entry, idx) => {
            const isEducation = entry.type === 'Education';
            const Icon = isEducation ? GraduationCap : Briefcase;

            return (
              <motion.article
                key={entry.id}
                variants={fadeUpVariant}
                custom={idx * 0.06}
                initial="hidden"
                whileInView="visible"
                viewport={viewportOnce}
                className="relative rounded-3xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 transition hover:border-[var(--border-strong)] shadow-sm sm:p-7"
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-[41px] sm:-left-[53px] top-7 flex h-6 w-6 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-ink)]"
                >
                  <Icon className="h-3 w-3" />
                </span>

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`rounded-full px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider ${
                      isEducation
                        ? 'border border-[var(--border-hairline)] bg-[var(--bg-muted)] text-[var(--text-ink)]'
                        : 'bg-[var(--accent-pill)] text-[var(--accent-pill-text)]'
                    }`}
                  >
                    {entry.type}
                  </span>
                  <span className="font-mono text-xs text-[var(--text-muted)]">{entry.period}</span>
                </div>

                <h3 className="mt-4 font-display text-xl font-bold text-[var(--text-ink)] sm:text-2xl">
                  {entry.title}
                </h3>

                <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-[var(--text-muted)]">
                  <span className="font-medium text-[var(--text-ink)]">{entry.organization}</span>
                  <span className="inline-flex items-center gap-1 text-xs">
                    <MapPin className="h-3.5 w-3.5" />
                    {entry.location}
                  </span>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
                  {entry.description}
                </p>

                <ul className="mt-4 flex flex-wrap gap-2">
                  {entry.focusPoints.map((point) => (
                    <li
                      key={point}
                      className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-muted)] px-3 py-1 font-mono text-xs text-[var(--text-ink)]"
                    >
                      {point}
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
