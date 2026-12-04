import { motion } from 'framer-motion';
import { engineeringQualities } from '../data/achievements';
import { SectionHeader } from './SectionHeader';
import { staggerContainer, staggerItem, viewportOnce } from '../animations/variants';

export function Approach() {
  return (
    <section id="approach" className="relative border-t border-white/6 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="06 / Engineering Mindset"
          heading="HOW I APPROACH ENGINEERING."
          description="Principles that guide how I collaborate, make architectural decisions, and deliver dependable software."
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
              className={`group rounded-2xl border border-white/10 bg-[#15181E] p-6 transition duration-300 hover:border-[#C5FF4A]/40 ${
                index === 0 ? 'lg:col-span-2 bg-gradient-to-br from-[#15181E] to-[#101216]' : ''
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs tracking-widest text-[#C5FF4A]">
                  PRINCIPLE {quality.number}
                </span>
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full bg-white/15 transition group-hover:bg-[#C5FF4A]"
                />
              </div>

              <h3 className="mt-4 font-display text-xl font-bold text-[#F5F5F5]">
                {quality.title}
              </h3>

              <p className="mt-2.5 text-sm leading-relaxed text-[#9298A3]">
                {quality.description}
              </p>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
