import { motion } from 'framer-motion';
import { Award, BadgeCheck } from 'lucide-react';
import { achievementsData } from '../data/achievements';
import { SectionHeader } from './SectionHeader';
import { staggerContainer, staggerItem, viewportOnce } from '../animations/variants';

export function Achievements() {
  return (
    <section id="achievements" className="relative border-t border-[var(--border-hairline)] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="05 / Certificates & Recognition"
          heading="Credentials &"
          italicWord="Achievements."
          description="Hackathons, verified certifications, and extracurricular milestones."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid gap-5 md:grid-cols-2 lg:grid-cols-3"
        >
          {achievementsData.map((item) => {
            const isAchievement = item.kind === 'Achievement';
            const Icon = isAchievement ? Award : BadgeCheck;

            return (
              <motion.article
                key={item.id}
                variants={staggerItem}
                className="group flex flex-col justify-between rounded-3xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 transition duration-300 hover:border-[var(--border-strong)] hover:-translate-y-1 shadow-sm"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-muted)] px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--text-ink)]">
                      <Icon className="h-3 w-3" />
                      <span>{item.kind}</span>
                    </span>
                    <span className="font-mono text-[11px] text-[var(--text-muted)]">{item.issuer}</span>
                  </div>

                  <h3 className="mt-4 font-display text-lg font-bold text-[var(--text-ink)] leading-snug">
                    {item.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-muted)]">
                    {item.detail}
                  </p>
                </div>

                <div className="mt-5 border-t border-[var(--border-hairline)] pt-3.5 font-mono text-[11px] text-[var(--text-muted)]">
                  {item.tag}
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
