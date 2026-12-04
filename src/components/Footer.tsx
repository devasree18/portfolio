import { Github, Linkedin, Mail, ArrowUp } from 'lucide-react';
import { personalData } from '../data/personal';
import { NAV_ITEMS } from './Navbar';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/8 bg-[#08090B] py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <div className="font-display text-xl font-bold tracking-wider text-[#F5F5F5]">
              {personalData.name}
            </div>
            <p className="mt-1.5 font-mono text-xs tracking-widest text-[#C5FF4A] uppercase">
              DESIGNED WITH INTENT. BUILT WITH CODE.
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-xs font-medium uppercase tracking-wider text-[#9298A3]">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="transition hover:text-[#C5FF4A]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={`mailto:${personalData.email}`}
              aria-label="Send email"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#15181E] text-[#9298A3] transition hover:border-[#C5FF4A]/50 hover:text-[#C5FF4A]"
            >
              <Mail className="h-4 w-4" />
            </a>

            {personalData.socials.github.isConfigured && personalData.socials.github.url && (
              <a
                href={personalData.socials.github.url}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub Profile"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#15181E] text-[#9298A3] transition hover:border-[#C5FF4A]/50 hover:text-[#C5FF4A]"
              >
                <Github className="h-4 w-4" />
              </a>
            )}

            {personalData.socials.linkedin.isConfigured && personalData.socials.linkedin.url && (
              <a
                href={personalData.socials.linkedin.url}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn Profile"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#15181E] text-[#9298A3] transition hover:border-[#C5FF4A]/50 hover:text-[#C5FF4A]"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            )}

            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              aria-label="Scroll to top"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#15181E] text-[#9298A3] transition hover:border-[#C5FF4A]/50 hover:text-[#C5FF4A] cursor-pointer"
            >
              <ArrowUp className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-white/8 pt-6 font-mono text-xs text-[#9298A3] sm:flex-row sm:items-center">
          <span>© {year} {personalData.name}. All rights reserved.</span>
          <span>{personalData.location}</span>
        </div>
      </div>
    </footer>
  );
}
