import { motion } from 'framer-motion';
import { GraduationCap, Code, MapPin } from 'lucide-react';
import { journeyData } from '../data/journey';
import { SectionHeader } from './SectionHeader';
import { fadeUpVariant, viewportOnce } from '../animations/variants';

export function Journey() {
  return (
    <section id="journey" className="relative border-t border-white/6 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="04 / Experience & Education"
          heading="INTERNSHIPS & ACADEMIC TIMELINE."
          description="Industry internship experience and academic foundation in Computer Science and Data Analytics."
        />

        <div className="relative ml-3 border-l border-white/12 pl-7 sm:ml-4 sm:pl-10 space-y-10">
          {journeyData.map((entry, idx) => {
            const isEducation = entry.type === 'Education';
            const Icon = isEducation ? GraduationCap : Code;

            return (
              <motion.article
                key={entry.id}
                variants={fadeUpVariant}
                custom={idx * 0.08}
                initial="hidden"
                whileInView="visible"
                viewport={viewportOnce}
                className="relative rounded-2xl border border-white/10 bg-[#15181E] p-6 transition hover:border-[#C5FF4A]/35 sm:p-7"
              >
                {/* Timeline Node */}
                <span
                  aria-hidden="true"
                  className={`absolute -left-[41px] sm:-left-[53px] top-7 flex h-6 w-6 items-center justify-center rounded-full border ${
                    isEducation
                      ? 'border-[#C5FF4A] bg-[#08090B] text-[#C5FF4A]'
                      : 'border-[#A78BFA] bg-[#08090B] text-[#A78BFA]'
                  }`}
                >
                  <Icon className="h-3 w-3" />
                </span>

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`rounded-md px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider ${
                      isEducation
                        ? 'bg-[#C5FF4A]/12 text-[#C5FF4A]'
                        : 'bg-[#A78BFA]/12 text-[#A78BFA]'
                    }`}
                  >
                    {entry.type}
                  </span>
                  <span className="font-mono text-xs text-[#9298A3]">{entry.period}</span>
                </div>

                <h3 className="mt-4 font-display text-xl font-bold text-[#F5F5F5] sm:text-2xl">
                  {entry.title}
                </h3>

                <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-[#9298A3]">
                  <span className="font-medium text-[#F5F5F5]/90">{entry.organization}</span>
                  <span className="inline-flex items-center gap-1 text-xs">
                    <MapPin className="h-3.5 w-3.5 text-[#C5FF4A]" />
                    {entry.location}
                  </span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#9298A3]">
                  {entry.description}
                </p>

                <ul className="mt-5 flex flex-wrap gap-2">
                  {entry.focusPoints.map((point) => (
                    <li
                      key={point}
                      className="rounded-lg border border-white/8 bg-[#101216] px-3 py-1.5 font-mono text-xs text-[#F5F5F5]"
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
