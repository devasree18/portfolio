import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Printer, Mail, Phone, MapPin, FileText } from 'lucide-react';
import { personalData } from '../data/personal';
import { skillCategories } from '../data/skills';
import { projectsData } from '../data/projects';
import { journeyData } from '../data/journey';
import { achievementsData } from '../data/achievements';
import { EASE_PREMIUM } from '../animations/variants';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.25, ease: EASE_PREMIUM }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-white/10 bg-[#101216] p-6 sm:p-8 shadow-2xl"
          >
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/10 pb-5">
              <div>
                <div className="flex items-center gap-2 font-mono text-xs text-[#C5FF4A] uppercase tracking-widest">
                  <FileText className="h-3.5 w-3.5" />
                  <span>Verified Resume Preview</span>
                </div>
                <h3 id="resume-modal-title" className="mt-1 font-display text-2xl font-bold text-[#F5F5F5]">
                  {personalData.name}
                </h3>
                <p className="text-sm text-[#9298A3]">{personalData.role}</p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#C5FF4A] px-3.5 py-2 text-xs font-semibold text-[#08090B] transition hover:bg-[#d6ff75] cursor-pointer"
                >
                  <Printer className="h-3.5 w-3.5" />
                  <span>Print / Save PDF</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume modal"
                  className="rounded-lg border border-white/10 bg-[#15181E] p-2 text-[#9298A3] transition hover:border-white/25 hover:text-[#F5F5F5] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {!personalData.resume.isConfigured && (
              <div className="mt-4 rounded-xl border border-[#A78BFA]/30 bg-[#A78BFA]/10 px-4 py-3 text-xs text-[#F5F5F5]">
                <strong className="text-[#A78BFA]">Setup Note:</strong> Place your PDF file at{' '}
                <code className="font-mono text-[#C5FF4A]">public/{personalData.resume.fileName}</code> and set{' '}
                <code className="font-mono">resume.isConfigured = true</code> in{' '}
                <code className="font-mono">src/data/personal.ts</code> to enable direct one-click PDF download.
              </div>
            )}

            <div className="mt-6 space-y-6 text-sm">
              <div className="flex flex-wrap gap-4 text-xs text-[#9298A3]">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-[#C5FF4A]" />
                  {personalData.location}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Mail className="h-3.5 w-3.5 text-[#C5FF4A]" />
                  {personalData.email}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Phone className="h-3.5 w-3.5 text-[#C5FF4A]" />
                  {personalData.phone}
                </span>
              </div>

              <div>
                <h4 className="font-mono text-xs uppercase tracking-wider text-[#C5FF4A]">Education</h4>
                <div className="mt-2 rounded-xl border border-white/8 bg-[#15181E] p-4">
                  <div className="flex flex-wrap justify-between gap-2">
                    <strong className="text-[#F5F5F5]">{journeyData[0].title}</strong>
                    <span className="font-mono text-xs text-[#9298A3]">{journeyData[0].period}</span>
                  </div>
                  <p className="text-xs text-[#9298A3] mt-1">
                    {journeyData[0].organization} — {journeyData[0].location}
                  </p>
                </div>
              </div>

              <div>
                <h4 className="font-mono text-xs uppercase tracking-wider text-[#C5FF4A]">Technical Skills</h4>
                <div className="mt-2 grid gap-2.5 sm:grid-cols-2">
                  {skillCategories.map((cat) => (
                    <div key={cat.id} className="rounded-xl border border-white/8 bg-[#15181E] p-3">
                      <div className="text-xs font-semibold text-[#F5F5F5]">{cat.title}</div>
                      <div className="mt-1 text-xs text-[#9298A3]">{cat.items.join(' • ')}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-mono text-xs uppercase tracking-wider text-[#C5FF4A]">Projects</h4>
                <div className="mt-2 space-y-2.5">
                  {projectsData.map((proj) => (
                    <div key={proj.id} className="rounded-xl border border-white/8 bg-[#15181E] p-3.5">
                      <div className="font-semibold text-[#F5F5F5]">
                        {proj.title} — <span className="font-normal text-[#9298A3]">{proj.subtitle}</span>
                      </div>
                      <p className="mt-1 text-xs text-[#9298A3]">{proj.description}</p>
                      <div className="mt-1.5 font-mono text-[11px] text-[#C5FF4A]">
                        {proj.technologies.join(' · ')}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-mono text-xs uppercase tracking-wider text-[#C5FF4A]">
                  Achievements & Certifications
                </h4>
                <ul className="mt-2 space-y-1.5 text-xs text-[#9298A3]">
                  {achievementsData.map((item) => (
                    <li key={item.id} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C5FF4A]" />
                      <span>
                        <strong className="text-[#F5F5F5]">{item.title}</strong> ({item.issuer})
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
