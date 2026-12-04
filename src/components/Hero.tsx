import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Download, Sparkles } from 'lucide-react';
import { personalData } from '../data/personal';
import { projectsData, type Project } from '../data/projects';
import { MagneticButton } from './MagneticButton';
import { EASE_PREMIUM } from '../animations/variants';

interface HeroProps {
  onResumeClick: () => void;
  onSelectProject?: (project: Project) => void;
}

const TECH_MARQUEE = [
  'React.js',
  'MongoDB',
  'Python',
  'Flask',
  'JavaScript',
  'SQL',
  'Java',
  'REST APIs',
  'Git & GitHub',
  'Render',
];

const VERIFIED_STATS = [
  { value: '3', label: 'Internships' },
  { value: '4', label: 'Full-Stack & IoT Projects' },
  { value: '7.2', label: 'B.Sc CS & DA CGPA' },
];

export function Hero({ onResumeClick, onSelectProject }: HeroProps) {
  const [hoveredDeckIndex, setHoveredDeckIndex] = useState<number | null>(null);

  return (
    <section
      id="home"
      className="relative overflow-hidden pt-24 pb-12 sm:pt-28 sm:pb-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Sevora-inspired Editorial Bento Container */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE_PREMIUM }}
          className="relative overflow-hidden rounded-[28px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 shadow-[var(--card-shadow)] sm:p-10 lg:p-14"
        >
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gallery-dots opacity-45" />

          <div className="relative z-10 grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
            {/* Left Column: Editorial Serif + Outlined Headline (Sevora + Bazil) */}
            <div className="lg:col-span-7">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-muted)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-ink)]">
                <span aria-hidden="true">👋</span>
                <span>Hi, I&apos;m Deva Sree M — Coimbatore, India</span>
              </div>

              <h1 className="leading-[0.95] tracking-tight">
                <span className="block font-serif-editorial text-5xl text-[var(--text-ink)] sm:text-7xl xl:text-[5.25rem]">
                  Full Stack
                </span>
                <span className="block font-serif-editorial italic text-5xl text-[var(--text-muted)] sm:text-7xl xl:text-[5.25rem]">
                  Developer
                </span>
                <span className="mt-1 block font-display text-3xl font-extrabold uppercase tracking-tight text-outline-editorial sm:text-5xl xl:text-[3.5rem]">
                  &amp; Data Analyst
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-[var(--text-muted)] sm:text-lg">
                {personalData.heroIntro}
              </p>

              {/* Pill CTAs */}
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <MagneticButton
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-pill)] px-6 py-3 text-sm font-semibold text-[var(--accent-pill-text)] shadow-md transition hover:opacity-90"
                >
                  <span>View projects</span>
                  <ArrowUpRight className="h-4 w-4" />
                </MagneticButton>

                <MagneticButton
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-6 py-3 text-sm font-semibold text-[var(--text-ink)] transition hover:bg-[var(--bg-muted)]"
                >
                  <span>Get in touch</span>
                </MagneticButton>

                <button
                  type="button"
                  onClick={onResumeClick}
                  className="inline-flex items-center gap-1.5 rounded-full px-4 py-3 text-sm font-medium text-[var(--text-muted)] transition hover:text-[var(--text-ink)] cursor-pointer"
                >
                  <Download className="h-4 w-4" />
                  <span>Resume PDF</span>
                </button>
              </div>

              {/* Sevora-style Verified Resume Metrics */}
              <div className="mt-10 grid grid-cols-3 gap-4 border-t border-[var(--border-hairline)] pt-7 max-w-lg">
                {VERIFIED_STATS.map((stat) => (
                  <div key={stat.label}>
                    <div className="font-serif-editorial text-3xl text-[var(--text-ink)] sm:text-4xl">
                      {stat.value}
                    </div>
                    <div className="mt-0.5 text-xs text-[var(--text-muted)] leading-snug">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: Ref 3 Fanned Interactive Card Deck + Sevora Frosted Availability Card */}
            <div className="lg:col-span-5 flex flex-col items-center lg:items-end justify-center">
              <div className="relative w-full max-w-sm">
                {/* Hand-drawn playful annotation (Ref 3) */}
                <div className="mb-3 flex items-center justify-end gap-2 font-mono text-[11px] text-[var(--text-muted)]">
                  <span>Click any card to inspect</span>
                  <span aria-hidden="true" className="text-sm">↘</span>
                </div>

                {/* Fanned Interactive Project Stack */}
                <div className="relative h-64 sm:h-72 w-full flex items-center justify-center">
                  {projectsData.map((project, idx) => {
                    const baseRotate = (idx - 1.5) * 6;
                    const baseX = (idx - 1.5) * 18;
                    const isHovered = hoveredDeckIndex === idx;
                    const isDarkCard = idx % 2 === 0;

                    return (
                      <motion.button
                        key={project.id}
                        type="button"
                        onMouseEnter={() => setHoveredDeckIndex(idx)}
                        onMouseLeave={() => setHoveredDeckIndex(null)}
                        onClick={() => {
                          if (onSelectProject) {
                            onSelectProject(project);
                          } else {
                            document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
                          }
                        }}
                        animate={{
                          rotate: isHovered ? 0 : baseRotate,
                          x: isHovered ? baseX * 1.15 : baseX,
                          y: isHovered ? -18 : Math.abs(idx - 1.5) * 4,
                          scale: isHovered ? 1.05 : 1,
                          zIndex: isHovered ? 30 : 10 + idx,
                        }}
                        transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                        className={`absolute w-52 sm:w-56 rounded-2xl border p-4 text-left shadow-xl cursor-pointer ${
                          isDarkCard
                            ? 'border-white/15 bg-[#111214] text-[#F5F5F3]'
                            : 'border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-ink)]'
                        }`}
                      >
                        <div className="flex items-center justify-between font-mono text-[10px] opacity-70">
                          <span>#{project.number}</span>
                          <span>{project.period}</span>
                        </div>
                        <div className="mt-3 font-display text-sm font-bold leading-snug">
                          {project.title}
                        </div>
                        <div className="mt-1.5 text-[11px] opacity-75 line-clamp-2">
                          {project.description}
                        </div>
                        <div className="mt-4 flex flex-wrap gap-1">
                          {project.technologies.slice(0, 2).map((t) => (
                            <span
                              key={t}
                              className={`rounded-full px-2 py-0.5 font-mono text-[9px] ${
                                isDarkCard
                                  ? 'bg-white/10 text-[#C5FF4A]'
                                  : 'bg-[var(--bg-muted)] text-[var(--text-ink)]'
                              }`}
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </motion.button>
                    );
                  })}
                </div>

                {/* Sevora-inspired Frosted Glass Floating Availability Card */}
                <div className="relative z-40 mt-4 flex items-center justify-between gap-4 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-glass)] p-4 backdrop-blur-xl shadow-lg">
                  <div>
                    <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                      <Sparkles className="h-3 w-3 text-[var(--text-ink)]" />
                      <span>Open for Roles &amp; Projects</span>
                    </div>
                    <div className="mt-0.5 text-sm font-semibold text-[var(--text-ink)]">
                      Available for MERN &amp; Full-Stack
                    </div>
                    <div className="text-xs text-[var(--text-muted)]">
                      Future 6.0 Hackathon Runner-Up
                    </div>
                  </div>
                  <a
                    href="#contact"
                    aria-label="Contact Deva Sree"
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-pill)] text-[var(--accent-pill-text)] transition hover:scale-105"
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Sevora-inspired Tech Stack Strip */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 px-4 py-3 text-xs font-mono tracking-wider text-[var(--text-muted)] uppercase">
          {TECH_MARQUEE.map((item) => (
            <span
              key={item}
              className="transition hover:text-[var(--text-ink)]"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
