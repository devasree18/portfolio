import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, Menu, Moon, Sun, X } from 'lucide-react';
import { useActiveSection } from '../hooks/useActiveSection';
import { personalData } from '../data/personal';
import { EASE_PREMIUM } from '../animations/variants';

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'journey', label: 'Experience' },
  { id: 'achievements', label: 'Certificates' },
  { id: 'contact', label: 'Contact' },
] as const;

interface NavbarProps {
  onResumeClick: () => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

export function Navbar({ onResumeClick, theme, onToggleTheme }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const activeId = useActiveSection(NAV_ITEMS.map((item) => item.id));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="fixed top-0 right-0 left-0 z-40 px-4 pt-4 sm:px-6">
      <nav
        aria-label="Primary navigation"
        className={`mx-auto flex max-w-5xl items-center justify-between rounded-full border px-3 py-2 transition-all duration-300 sm:px-4 ${
          scrolled
            ? 'border-[var(--border-strong)] bg-[var(--bg-glass)] backdrop-blur-xl shadow-[var(--card-shadow)]'
            : 'border-[var(--border-hairline)] bg-[var(--bg-surface)]/90 backdrop-blur-md shadow-sm'
        }`}
      >
        {/* Left Avatar / Monogram */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="flex items-center gap-2.5 pl-1"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--accent-pill)] font-display text-xs font-bold text-[var(--accent-pill-text)]">
            {personalData.initials}
          </span>
          <span className="hidden font-display text-sm font-bold tracking-tight text-[var(--text-ink)] sm:inline">
            Deva Sree<span className="text-[var(--text-muted)]">.</span>
          </span>
        </a>

        {/* Center Links (Ref 3 Floating Pill Style) */}
        <ul className="hidden items-center gap-0.5 lg:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <li key={item.id} className="relative">
                <a
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  className={`relative z-10 block rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    isActive
                      ? 'text-[var(--accent-pill-text)]'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-ink)]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill-active"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full bg-[var(--accent-pill)]"
                    />
                  )}
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-muted)] text-[var(--text-ink)] transition hover:border-[var(--border-strong)] cursor-pointer"
          >
            {theme === 'light' ? <Moon className="h-3.5 w-3.5" /> : <Sun className="h-3.5 w-3.5" />}
          </button>

          <button
            type="button"
            onClick={onResumeClick}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-pill)] px-4 py-2 text-xs font-semibold text-[var(--accent-pill-text)] transition hover:opacity-90 cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Resume</span>
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-muted)] text-[var(--text-ink)] lg:hidden cursor-pointer"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2, ease: EASE_PREMIUM }}
            className="mx-auto mt-2 max-w-5xl rounded-3xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 shadow-2xl lg:hidden"
          >
            <ul className="grid gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(item.id);
                      }}
                      className={`flex items-center justify-between rounded-2xl px-4 py-2.5 text-sm font-medium transition ${
                        isActive
                          ? 'bg-[var(--accent-pill)] text-[var(--accent-pill-text)] font-semibold'
                          : 'text-[var(--text-muted)] hover:bg-[var(--bg-muted)] hover:text-[var(--text-ink)]'
                      }`}
                    >
                      <span>{item.label}</span>
                      <span className="font-mono text-[10px] opacity-60">#{item.id}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
            <div className="mt-3 border-t border-[var(--border-hairline)] pt-3">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onResumeClick();
                }}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[var(--accent-pill)] px-4 py-2.5 text-xs font-semibold text-[var(--accent-pill-text)] cursor-pointer"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Download Resume</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
