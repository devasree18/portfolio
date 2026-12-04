import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Github, ShieldCheck, Globe, Cpu } from 'lucide-react';
import { projectsData, type Project } from '../data/projects';
import { SectionHeader } from './SectionHeader';
import { CaseStudyModal } from './CaseStudyModal';
import { fadeUpVariant, viewportOnce } from '../animations/variants';

function ProjectVisualPreview({ project }: { project: Project }) {
  const isDarkPreview = project.accent === 'lime';

  return (
    <div
      className={`relative h-48 w-full overflow-hidden rounded-2xl border p-5 sm:h-52 ${
        isDarkPreview
          ? 'border-white/10 bg-[#111214] text-[#F5F5F3]'
          : 'border-[var(--border-hairline)] bg-[var(--bg-muted)] text-[var(--text-ink)]'
      }`}
    >
      <div className="relative z-10 flex items-center justify-between font-mono text-[11px] opacity-75">
        <span>#{project.number} · {project.period}</span>
        <span className="rounded-full border border-current/20 px-2.5 py-0.5 text-[10px]">
          {project.category}
        </span>
      </div>

      <div className="relative z-10 mt-6 grid grid-cols-3 gap-2.5 text-center font-mono text-[10px]">
        <div
          className={`rounded-xl border p-2.5 ${
            isDarkPreview ? 'border-white/10 bg-white/5' : 'border-[var(--border-hairline)] bg-[var(--bg-surface)]'
          }`}
        >
          <Globe className="mx-auto mb-1.5 h-4 w-4" />
          <span>Interface</span>
        </div>
        <div
          className={`rounded-xl border p-2.5 ${
            isDarkPreview ? 'border-white/10 bg-white/5' : 'border-[var(--border-hairline)] bg-[var(--bg-surface)]'
          }`}
        >
          <Cpu className="mx-auto mb-1.5 h-4 w-4" />
          <span>Logic</span>
        </div>
        <div
          className={`rounded-xl border p-2.5 ${
            isDarkPreview ? 'border-white/10 bg-white/5' : 'border-[var(--border-hairline)] bg-[var(--bg-surface)]'
          }`}
        >
          <ShieldCheck className="mx-auto mb-1.5 h-4 w-4" />
          <span>Data</span>
        </div>
      </div>

      <div
        className={`relative z-10 mt-4 rounded-xl px-3 py-1.5 font-mono text-[11px] truncate ${
          isDarkPreview ? 'bg-white/5 text-[#C5FF4A]' : 'bg-[var(--bg-surface)] text-[var(--text-muted)]'
        }`}
      >
        {project.technologies.join(' · ')}
      </div>
    </div>
  );
}

interface ProjectsProps {
  externalSelected?: Project | null;
  onClearExternal?: () => void;
}

export function Projects({ externalSelected, onClearExternal }: ProjectsProps) {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [filter, setFilter] = useState<'all' | 'fullstack' | 'data-iot'>('all');

  const activeModalProject = externalSelected ?? selectedProject;

  const filteredProjects = projectsData.filter((p) => {
    if (filter === 'all') return true;
    if (filter === 'fullstack') return p.category.includes('Full-Stack');
    return p.category.includes('IoT') || p.category.includes('Data');
  });

  return (
    <section id="projects" className="relative border-t border-[var(--border-hairline)] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeader
            eyebrow="03 / Selected Work"
            heading="Featured"
            italicWord="Projects."
            description="Full-stack web applications, interactive analytics dashboards, and real-time IoT monitoring systems."
          />

          <div className="mb-12 flex flex-wrap gap-2">
            {(
              [
                { id: 'all', label: 'All Projects' },
                { id: 'fullstack', label: 'Full-Stack' },
                { id: 'data-iot', label: 'Data & IoT' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`rounded-full px-4 py-2 text-xs font-medium transition cursor-pointer ${
                  filter === tab.id
                    ? 'bg-[var(--accent-pill)] text-[var(--accent-pill-text)] font-semibold'
                    : 'border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-muted)] hover:text-[var(--text-ink)]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {filteredProjects.map((project, index) => (
            <motion.article
              key={project.id}
              variants={fadeUpVariant}
              custom={index * 0.08}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className="group flex flex-col justify-between rounded-3xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 transition duration-300 hover:border-[var(--border-strong)] hover:-translate-y-1 shadow-sm sm:p-6"
            >
              <div>
                <ProjectVisualPreview project={project} />

                <div className="mt-5 flex items-center justify-between">
                  <span className="font-mono text-xs text-[var(--text-muted)]">
                    PROJECT {project.number}
                  </span>
                  <span className="font-mono text-[11px] text-[var(--text-muted)]">{project.subtitle}</span>
                </div>

                <h3 className="mt-2 font-display text-2xl font-bold text-[var(--text-ink)]">
                  {project.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-muted)]">
                  {project.description}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-hairline)] pt-4">
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-pill)] px-4 py-2 text-xs font-semibold text-[var(--accent-pill-text)] transition hover:opacity-90 cursor-pointer"
                >
                  <span>Case Study</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>

                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-muted)] px-4 py-2 text-xs font-medium text-[var(--text-ink)] transition hover:border-[var(--border-strong)]"
                  >
                    <Github className="h-3.5 w-3.5" />
                    <span>GitHub</span>
                  </a>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <CaseStudyModal
        project={activeModalProject}
        onClose={() => {
          setSelectedProject(null);
          onClearExternal?.();
        }}
      />
    </section>
  );
}
