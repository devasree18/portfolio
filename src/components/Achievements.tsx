import { motion } from 'framer-motion';
import { Award, BadgeCheck } from 'lucide-react';
import { achievementsData } from '../data/achievements';
import { SectionHeader } from './SectionHeader';
import { staggerContainer, staggerItem, viewportOnce } from '../animations/variants';

export function Achievements() {
  return (
    <section id="achievements" className="relative border-t border-white/6 bg-[#101216]/60 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="05 / Achievements & Certifications"
          heading="RECOGNITION & CREDENTIALS."
          description="Competitive hackathon milestones and verified technical skill certifications."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid gap-5 md:grid-cols-2"
        >
          {achievementsData.map((item) => {
            const isAchievement = item.kind === 'Achievement';
            const Icon = isAchievement ? Award : BadgeCheck;

            return (
              <motion.article
                key={item.id}
                variants={staggerItem}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/10 bg-[#15181E] p-6 transition duration-300 hover:border-[#C5FF4A]/40"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider ${
                        isAchievement
                          ? 'bg-[#C5FF4A]/12 text-[#C5FF4A]'
                          : 'bg-[#A78BFA]/12 text-[#A78BFA]'
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" />
                      <span>{item.kind}</span>
                    </span>
                    <span className="font-mono text-xs text-[#9298A3]">{item.issuer}</span>
                  </div>

                  <h3 className="mt-4 font-display text-xl font-bold text-[#F5F5F5]">
                    {item.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#9298A3]">
                    {item.detail}
                  </p>
                </div>

                <div className="mt-6 border-t border-white/8 pt-4 font-mono text-xs text-[#C5FF4A]">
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
