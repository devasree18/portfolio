import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Github, ShieldCheck, Globe, Cpu } from 'lucide-react';
import { projectsData, type Project } from '../data/projects';
import { SectionHeader } from './SectionHeader';
import { CaseStudyModal } from './CaseStudyModal';
import { useIsTouchDevice } from '../hooks/useIsTouchDevice';
import { fadeUpVariant, viewportOnce } from '../animations/variants';

function ProjectVisualPreview({ project }: { project: Project }) {
  const isViolet = project.accent === 'violet';
  const accentColor = isViolet ? '#A78BFA' : '#C5FF4A';

  return (
    <div className="relative h-52 w-full overflow-hidden rounded-xl border border-white/8 bg-[#0B0D11] p-5 sm:h-60">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          background: `radial-gradient(circle at 80% 20%, ${
            isViolet ? 'rgba(167,139,250,0.16)' : 'rgba(197,255,74,0.14)'
          }, transparent 65%)`,
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-engineering-grid opacity-40"
      />

      {/* Architectural preview header */}
      <div className="relative z-10 flex items-center justify-between font-mono text-[11px] text-[#9298A3]">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full" style={{ backgroundColor: accentColor }} />
          <span>SYS // {project.number}</span>
        </span>
        <span className="rounded border border-white/10 bg-[#15181E] px-2 py-0.5 text-[10px]">
          {project.category}
        </span>
      </div>

      {/* Architectural Node Diagram */}
      <div className="relative z-10 mt-6 flex flex-col justify-between gap-3">
        <div className="grid grid-cols-3 gap-2.5 text-center font-mono text-[10px]">
          <div className="rounded-lg border border-white/10 bg-[#15181E]/90 p-2.5 text-[#F5F5F5]">
            <Globe className="mx-auto mb-1.5 h-4 w-4" style={{ color: accentColor }} />
            <span>Client UI</span>
          </div>
          <div className="rounded-lg border border-white/10 bg-[#15181E]/90 p-2.5 text-[#F5F5F5]">
            <Cpu className="mx-auto mb-1.5 h-4 w-4" style={{ color: accentColor }} />
            <span>Core Logic</span>
          </div>
          <div className="rounded-lg border border-white/10 bg-[#15181E]/90 p-2.5 text-[#F5F5F5]">
            <ShieldCheck className="mx-auto mb-1.5 h-4 w-4" style={{ color: accentColor }} />
            <span>Data / Auth</span>
          </div>
        </div>

        <div className="rounded-lg border border-white/8 bg-[#101216]/90 px-3 py-2 font-mono text-[11px] text-[#9298A3] truncate">
          <span style={{ color: accentColor }}>&gt;</span> {project.technologies.slice(0, 4).join(' + ')}
        </div>
      </div>
    </div>
  );
}

function ProjectCard({
  project,
  index,
  onSelectCaseStudy,
}: {
  project: Project;
  index: number;
  onSelectCaseStudy: (project: Project) => void;
}) {
  const isTouch = useIsTouchDevice();
  const prefersReduced = useReducedMotion();
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (isTouch || prefersReduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rotateX: -y * 5, rotateY: x * 5 });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  return (
    <motion.article
      variants={fadeUpVariant}
      custom={index * 0.08}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ rotateX: tilt.rotateX, rotateY: tilt.rotateY }}
      transition={{ type: 'spring', stiffness: 260, damping: 24 }}
      style={{ transformPerspective: 1000 }}
      className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-[#15181E] p-5 transition-colors duration-300 hover:border-[#C5FF4A]/40 sm:p-6"
    >
      <div>
        <ProjectVisualPreview project={project} />

        <div className="mt-6 flex items-center justify-between">
          <span className="font-mono text-xs tracking-widest text-[#C5FF4A]">
            PROJECT {project.number}
          </span>
          <span className="font-mono text-[11px] text-[#9298A3]">{project.subtitle}</span>
        </div>

        <h3 className="mt-2 font-display text-2xl font-bold text-[#F5F5F5]">
          {project.title}
        </h3>

        <p className="mt-3 text-sm leading-relaxed text-[#9298A3]">
          {project.description}
        </p>

        <ul className="mt-4 space-y-1.5 border-l border-white/10 pl-3 text-xs text-[#9298A3]">
          {project.highlights.slice(0, 3).map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-white/8 bg-[#101216] px-2.5 py-1 font-mono text-[11px] text-[#F5F5F5]"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-white/8 pt-4">
        <button
          type="button"
          onClick={() => onSelectCaseStudy(project)}
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#C5FF4A] px-3.5 py-2 text-xs font-semibold text-[#08090B] transition hover:bg-[#d5ff73] cursor-pointer"
        >
          <span>View Case Study</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </button>

        <div className="flex items-center gap-2">
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`${project.title} GitHub repository`}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/12 bg-[#101216] px-3 py-2 text-xs text-[#F5F5F5] transition hover:border-[#C5FF4A]/50"
            >
              <Github className="h-3.5 w-3.5" />
              <span>GitHub</span>
            </a>
          ) : (
            <span
              title="Configure githubUrl in src/data/projects.ts"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/8 bg-[#101216]/60 px-3 py-2 text-xs text-[#9298A3]"
            >
              <Github className="h-3.5 w-3.5" />
              <span>Repo Soon</span>
            </span>
          )}

          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`${project.title} live demo`}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/12 bg-[#101216] px-3 py-2 text-xs text-[#F5F5F5] transition hover:border-[#C5FF4A]/50"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span>Live</span>
            </a>
          ) : null}
        </div>
      </div>
    </motion.article>
  );
}

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section id="projects" className="relative border-t border-white/6 bg-[#101216]/60 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="03 / Featured Work"
          heading="SELECTED PROJECTS."
          description="Full-stack web applications, decentralized auditing platforms, and modular frontend systems engineered with clean architecture."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {projectsData.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              onSelectCaseStudy={setSelectedProject}
            />
          ))}
        </div>
      </div>

      <CaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
