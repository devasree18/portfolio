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
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.25, ease: EASE_PREMIUM }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-6 sm:p-8 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 border-b border-[var(--border-hairline)] pb-5">
              <div>
                <div className="font-mono text-xs tracking-widest text-[var(--text-muted)] uppercase">
                  PROJECT {project.number} · {project.period}
                </div>
                <h3 id="case-study-title" className="mt-1.5 font-serif-editorial text-3xl text-[var(--text-ink)] sm:text-4xl">
                  {project.title}
                </h3>
                <p className="text-sm text-[var(--text-muted)]">{project.subtitle}</p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-muted)] p-2 text-[var(--text-muted)] transition hover:text-[var(--text-ink)] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-6 space-y-6">
              <div>
                <h4 className="font-mono text-xs tracking-wider text-[var(--text-muted)] uppercase">Overview</h4>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-ink)] sm:text-base">
                  {project.description}
                </p>
              </div>

              <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-muted)] p-4">
                <div className="flex items-center gap-2 font-mono text-xs tracking-wider text-[var(--text-ink)] uppercase">
                  <Layers className="h-3.5 w-3.5" />
                  <span>System Architecture</span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                  {project.architecture}
                </p>
              </div>

              <div>
                <h4 className="font-mono text-xs tracking-wider text-[var(--text-muted)] uppercase">
                  Key Highlights
                </h4>
                <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                  {project.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-2.5 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-muted)] p-3 text-xs text-[var(--text-ink)]"
                    >
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--text-ink)]" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-mono text-xs tracking-wider text-[var(--text-muted)] uppercase">Tech Stack</h4>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-muted)] px-3 py-1 font-mono text-xs text-[var(--text-ink)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 border-t border-[var(--border-hairline)] pt-5">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-pill)] px-5 py-2.5 text-xs font-semibold text-[var(--accent-pill-text)] transition hover:opacity-90"
                  >
                    <Github className="h-4 w-4" />
                    <span>View on GitHub</span>
                  </a>
                )}

                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] px-5 py-2.5 text-xs font-semibold text-[var(--text-ink)] transition hover:bg-[var(--bg-muted)]"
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
