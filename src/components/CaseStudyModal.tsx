import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Github, ExternalLink, CheckCircle2, Layers } from 'lucide-react';
import type { Project } from '../data/projects';
import { EASE_PREMIUM } from '../animations/variants';

interface CaseStudyModalProps {
  project: Project | null;
  onClose: () => void;
}

export function CaseStudyModal({ project, onClose }: CaseStudyModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.28, ease: EASE_PREMIUM }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/10 bg-[#101216] p-6 sm:p-8 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
              <div>
                <div className="font-mono text-xs tracking-widest text-[#C5FF4A] uppercase">
                  PROJECT {project.number} // {project.category}
                </div>
                <h3 id="case-study-title" className="mt-1.5 font-display text-2xl font-bold text-[#F5F5F5] sm:text-3xl">
                  {project.title}
                </h3>
                <p className="text-sm text-[#9298A3]">{project.subtitle}</p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="rounded-lg border border-white/10 bg-[#15181E] p-2 text-[#9298A3] transition hover:border-white/25 hover:text-[#F5F5F5] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-6 space-y-6">
              <div>
                <h4 className="font-mono text-xs tracking-wider text-[#9298A3] uppercase">Overview</h4>
                <p className="mt-2 text-sm leading-relaxed text-[#F5F5F5] sm:text-base">
                  {project.description}
                </p>
              </div>

              <div className="rounded-xl border border-white/10 bg-[#15181E] p-4">
                <div className="flex items-center gap-2 font-mono text-xs tracking-wider text-[#A78BFA] uppercase">
                  <Layers className="h-3.5 w-3.5" />
                  <span>System Architecture</span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#9298A3]">
                  {project.architecture}
                </p>
              </div>

              <div>
                <h4 className="font-mono text-xs tracking-wider text-[#9298A3] uppercase">
                  Key Engineering Highlights
                </h4>
                <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                  {project.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-2.5 rounded-xl border border-white/8 bg-[#15181E] p-3 text-xs text-[#F5F5F5]"
                    >
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C5FF4A]" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-mono text-xs tracking-wider text-[#9298A3] uppercase">Tech Stack</h4>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-white/10 bg-[#15181E] px-3 py-1 font-mono text-xs text-[#C5FF4A]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
                {project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-[#15181E] px-4 py-2.5 text-xs font-semibold text-[#F5F5F5] transition hover:border-[#C5FF4A]/50"
                  >
                    <Github className="h-4 w-4" />
                    <span>View Repository</span>
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-2 rounded-xl border border-white/8 bg-[#15181E]/60 px-4 py-2.5 text-xs text-[#9298A3]">
                    <Github className="h-4 w-4" />
                    <span>GitHub URL configurable in projects.ts</span>
                  </span>
                )}

                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#C5FF4A] px-4 py-2.5 text-xs font-semibold text-[#08090B] transition hover:bg-[#d5ff73]"
                  >
                    <ExternalLink className="h-4 w-4" />
                    <span>Live Demo</span>
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
