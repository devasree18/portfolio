import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDownRight, Download, Mail, Terminal } from 'lucide-react';
import { personalData } from '../data/personal';
import { MagneticButton } from './MagneticButton';
import { EASE_PREMIUM } from '../animations/variants';

interface HeroProps {
  onResumeClick: () => void;
}

type TerminalCommand = 'whoami' | 'stack' | 'projects' | 'status';

const TERMINAL_OUTPUTS: Record<TerminalCommand, string[]> = {
  whoami: [
    'name: DEVA SREE M',
    'role: Full Stack Developer (MERN Stack)',
    'location: Coimbatore, Tamil Nadu, India',
    'education: B.Sc CS & Data Analytics @ KPRCAS (CGPA 7.2)',
  ],
  stack: [
    'languages: Python, Java, C, JavaScript',
    'frontend:  HTML, CSS, React.js, Responsive Design',
    'backend:   MERN Stack, Flask, REST APIs',
    'databases: SQL, MongoDB | Tools: Git, GitHub, Render',
  ],
  projects: [
    '01. Smart Radar Detection & Alert System (IoT)',
    '02. Hospital Management System (Full-Stack)',
    '03. Advanced Student Analytics Dashboard',
    '04. College Management System (Role-Based)',
  ],
  status: [
    'status: OPEN TO OPPORTUNITIES',
    'internships: SHNOOR Int. LLC, SaiKet, Hazhtech',
    'email:  devasree536@gmail.com',
  ],
};

export function Hero({ onResumeClick }: HeroProps) {
  const prefersReduced = useReducedMotion();
  const [activeCommand, setActiveCommand] = useState<TerminalCommand>('whoami');
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (prefersReduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setMousePos({ x, y });
  };

  return (
    <section
      id="home"
      onMouseMove={handleMouseMove}
      className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-20 sm:pt-32 sm:pb-24"
    >
      {/* Subtle engineering grid & cursor-following ambient light */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-engineering-grid opacity-70" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          background: `radial-gradient(600px circle at ${mousePos.x}% ${mousePos.y}%, rgba(197, 255, 74, 0.06), transparent 60%)`,
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Editorial Intro & CTAs */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE_PREMIUM }}
              className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-[#101216] px-4 py-2 text-xs font-mono tracking-wider text-[#F5F5F5]"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#C5FF4A] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#C5FF4A]" />
              </span>
              <span className="text-[#9298A3]">STATUS:</span>
              <span className="text-[#C5FF4A]">{personalData.availability}</span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08, ease: EASE_PREMIUM }}
              className="mb-3 font-mono text-xs tracking-[0.22em] text-[#C5FF4A] uppercase sm:text-sm"
            >
              {personalData.heroGreeting}
            </motion.p>

            <h1 className="font-display text-4xl font-extrabold leading-[0.98] tracking-tight text-[#F5F5F5] sm:text-6xl xl:text-[4.4rem]">
              {personalData.heroHeadline.map((line, index) => (
                <motion.span
                  key={line}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.6,
                    delay: 0.14 + index * 0.09,
                    ease: EASE_PREMIUM,
                  }}
                  className={`block ${index === 2 ? 'text-[#C5FF4A]' : ''}`}
                >
                  {line}
                </motion.span>
              ))}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.42, ease: EASE_PREMIUM }}
              className="mt-6 max-w-xl text-base leading-relaxed text-[#9298A3] sm:text-lg"
            >
              {personalData.heroIntro}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.5, ease: EASE_PREMIUM }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <MagneticButton
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-[#C5FF4A] px-6 py-3.5 text-sm font-semibold text-[#08090B] shadow-[0_8px_28px_rgba(197,255,74,0.2)] transition hover:bg-[#d5ff73]"
              >
                <span>Explore My Work</span>
                <ArrowDownRight className="h-4 w-4" />
              </MagneticButton>

              <MagneticButton
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-white/14 bg-[#15181E] px-6 py-3.5 text-sm font-semibold text-[#F5F5F5] transition hover:border-[#C5FF4A]/50 hover:text-[#C5FF4A]"
              >
                <Mail className="h-4 w-4" />
                <span>Let&apos;s Connect</span>
              </MagneticButton>

              <MagneticButton
                onClick={onResumeClick}
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-transparent px-5 py-3.5 text-sm font-medium text-[#9298A3] transition hover:border-white/25 hover:text-[#F5F5F5] cursor-pointer"
              >
                <Download className="h-4 w-4" />
                <span>Download Resume</span>
              </MagneticButton>
            </motion.div>
          </div>

          {/* Right Column: Interactive Terminal + Technical Identity Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.28, ease: EASE_PREMIUM }}
            className="lg:col-span-5 space-y-4"
          >
            {/* Interactive Developer Terminal */}
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#101216] shadow-2xl">
              <div className="flex items-center justify-between border-b border-white/8 bg-[#15181E] px-4 py-3">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#EF4444]/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#F59E0B]/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#10B981]/80" />
                </div>
                <div className="flex items-center gap-1.5 font-mono text-[11px] text-[#9298A3]">
                  <Terminal className="h-3 w-3 text-[#C5FF4A]" />
                  <span>{personalData.terminalHandle}</span>
                </div>
              </div>

              <div className="p-4 sm:p-5">
                <div className="flex flex-wrap gap-1.5 border-b border-white/8 pb-3">
                  {(['whoami', 'stack', 'projects', 'status'] as const).map((cmd) => (
                    <button
                      key={cmd}
                      type="button"
                      onClick={() => setActiveCommand(cmd)}
                      className={`rounded-md px-2.5 py-1 font-mono text-xs transition cursor-pointer ${
                        activeCommand === cmd
                          ? 'bg-[#C5FF4A] text-[#08090B] font-semibold'
                          : 'bg-[#15181E] text-[#9298A3] hover:text-[#F5F5F5]'
                      }`}
                    >
                      $ {cmd}
                    </button>
                  ))}
                </div>

                <div className="mt-4 min-h-[124px] font-mono text-xs leading-relaxed">
                  <div className="mb-2 text-[#9298A3]">
                    <span className="text-[#C5FF4A]">→</span> {activeCommand}
                  </div>
                  <div className="space-y-1.5 text-[#F5F5F5]">
                    {TERMINAL_OUTPUTS[activeCommand].map((line) => (
                      <div key={line} className="break-words">
                        {line}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Technical Identity Card */}
            <div className="rounded-2xl border border-white/10 bg-[#15181E]/90 p-5">
              <div className="mb-3 flex items-center justify-between border-b border-white/8 pb-2.5 font-mono text-[11px] tracking-widest text-[#9298A3] uppercase">
                <span>IDENTITY // SPEC</span>
                <span className="text-[#A78BFA]">v2026</span>
              </div>
              <dl className="grid grid-cols-2 gap-x-4 gap-y-3 font-mono text-xs">
                {personalData.identityCard.map((item) => (
                  <div key={item.label}>
                    <dt className="text-[10px] tracking-wider text-[#9298A3]">{item.label}</dt>
                    <dd
                      className={`mt-0.5 font-semibold ${
                        item.label === 'STATUS' ? 'text-[#C5FF4A]' : 'text-[#F5F5F5]'
                      }`}
                    >
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
