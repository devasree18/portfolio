import { Github, Linkedin, Mail, ArrowUp } from 'lucide-react';
import { personalData } from '../data/personal';
import { NAV_ITEMS } from './Navbar';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <div className="font-serif-editorial text-2xl text-[var(--text-ink)]">
              {personalData.name}
            </div>
            <p className="mt-1 font-mono text-[11px] tracking-widest text-[var(--text-muted)] uppercase">
              DESIGNED WITH INTENT. BUILT WITH CODE.
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-xs font-medium uppercase tracking-wider text-[var(--text-muted)]">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`} className="transition hover:text-[var(--text-ink)]">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={`mailto:${personalData.email}`}
              aria-label="Send email"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-muted)] text-[var(--text-ink)] transition hover:border-[var(--border-strong)]"
            >
              <Mail className="h-4 w-4" />
            </a>

            <a
              href={personalData.socials.github.url}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub Profile"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-muted)] text-[var(--text-ink)] transition hover:border-[var(--border-strong)]"
            >
              <Github className="h-4 w-4" />
            </a>

            <a
              href={personalData.socials.linkedin.url}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn Profile"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-muted)] text-[var(--text-ink)] transition hover:border-[var(--border-strong)]"
            >
              <Linkedin className="h-4 w-4" />
            </a>

            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              aria-label="Scroll to top"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--accent-pill)] text-[var(--accent-pill-text)] transition hover:opacity-90 cursor-pointer"
            >
              <ArrowUp className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-[var(--border-hairline)] pt-6 font-mono text-xs text-[var(--text-muted)] sm:flex-row sm:items-center">
          <span>© {year} {personalData.name}. All rights reserved.</span>
          <span>{personalData.location}</span>
        </div>
      </div>
    </footer>
  );
}
