import { motion } from 'framer-motion';
import { Code2, Cpu, Layers, Compass } from 'lucide-react';
import { personalData } from '../data/personal';
import { SectionHeader } from './SectionHeader';
import { staggerContainer, staggerItem, fadeUpVariant, viewportOnce } from '../animations/variants';

const HIGHLIGHT_ICONS = [Layers, Compass, Cpu, Code2];

export function About() {
  return (
    <section id="about" className="relative border-t border-white/6 bg-[#101216]/60 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="01 / About Me"
          heading={personalData.about.heading}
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
                className="text-base leading-relaxed text-[#9298A3] sm:text-lg"
              >
                {paragraph}
              </p>
            ))}

            <div className="rounded-2xl border border-white/10 bg-[#15181E] p-5 sm:p-6">
              <div className="font-mono text-xs tracking-wider text-[#C5FF4A] uppercase">
                Engineering Philosophy
              </div>
              <p className="mt-2 font-display text-lg font-semibold text-[#F5F5F5] sm:text-xl">
                &ldquo;I don&apos;t just write code. I design, engineer and build complete digital products.&rdquo;
              </p>
            </div>
          </motion.div>

          {/* Highlight Grid */}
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
                  className="group rounded-2xl border border-white/8 bg-[#15181E] p-5 transition duration-300 hover:border-[#C5FF4A]/35"
                >
                  <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#101216] text-[#C5FF4A] transition group-hover:bg-[#C5FF4A] group-hover:text-[#08090B]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-base font-bold text-[#F5F5F5]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#9298A3]">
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
