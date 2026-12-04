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
    <section id="skills" className="relative border-t border-white/6 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="02 / Technical Stack"
          heading="TOOLS & TECHNOLOGIES."
          description="Core languages, frameworks, databases, and workflow tools I use to architect and ship full-stack software."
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
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/8 bg-[#15181E] p-6 transition duration-300 hover:border-[#C5FF4A]/40"
              >
                {/* Top animated accent line */}
                <div
                  aria-hidden="true"
                  className="absolute top-0 right-0 left-0 h-[2px] origin-left scale-x-0 bg-[#C5FF4A] transition-transform duration-300 group-hover:scale-x-100"
                />

                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] tracking-widest text-[#9298A3]">
                      {category.code}
                    </span>
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#101216] text-[#C5FF4A] transition group-hover:border-[#C5FF4A]/40">
                      <Icon className="h-4 w-4" />
                    </div>
                  </div>

                  <h3 className="mt-4 font-display text-xl font-bold text-[#F5F5F5]">
                    {category.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#9298A3] leading-relaxed">
                    {category.description}
                  </p>
                </div>

                <ul className="mt-6 flex flex-wrap gap-2">
                  {category.items.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-lg border border-white/10 bg-[#101216] px-3 py-1.5 font-mono text-xs text-[#F5F5F5] transition group-hover:border-white/20 hover:!border-[#C5FF4A] hover:text-[#C5FF4A]"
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
