import { motion } from 'framer-motion';
import { Braces, Layout, Server, Database, Wrench } from 'lucide-react';
import { skillCategories } from '../data/skills';
import { SectionHeader } from './SectionHeader';
import { staggerContainer, staggerItem, viewportOnce } from '../animations/variants';

const CATEGORY_ICONS = {
  languages: Braces,
  frontend: Layout,
  backend: Server,
  databases: Database,
  tools: Wrench,
} as const;

export function Skills() {
  return (
    <section id="skills" className="relative border-t border-[var(--border-hairline)] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="02 / Technical Stack"
          heading="Tools &"
          italicWord="Technologies."
          description="Languages, frameworks, databases, and deployment tools I use across full-stack and analytics projects."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid gap-5 md:grid-cols-2 lg:grid-cols-3"
        >
          {skillCategories.map((category) => {
            const Icon = CATEGORY_ICONS[category.id as keyof typeof CATEGORY_ICONS] ?? Braces;
            return (
              <motion.article
                key={category.id}
                variants={staggerItem}
                className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 transition duration-300 hover:border-[var(--border-strong)] hover:-translate-y-1 shadow-sm"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] tracking-widest text-[var(--text-muted)]">
                      {category.code}
                    </span>
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-muted)] text-[var(--text-ink)] transition group-hover:bg-[var(--accent-pill)] group-hover:text-[var(--accent-pill-text)]">
                      <Icon className="h-4 w-4" />
                    </div>
                  </div>

                  <h3 className="mt-4 font-display text-xl font-bold text-[var(--text-ink)]">
                    {category.title}
                  </h3>
                  <p className="mt-2 text-sm text-[var(--text-muted)] leading-relaxed">
                    {category.description}
                  </p>
                </div>

                <ul className="mt-6 flex flex-wrap gap-2">
                  {category.items.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-muted)] px-3.5 py-1.5 font-mono text-xs text-[var(--text-ink)] transition hover:border-[var(--border-strong)]"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
