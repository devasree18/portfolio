import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, Menu, X } from 'lucide-react';
import { useActiveSection } from '../hooks/useActiveSection';
import { personalData } from '../data/personal';
import { EASE_PREMIUM } from '../animations/variants';

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'journey', label: 'Journey' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
] as const;

interface NavbarProps {
  onResumeClick: () => void;
}

export function Navbar({ onResumeClick }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const activeId = useActiveSection(NAV_ITEMS.map((item) => item.id));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-40 transition-all duration-300 ${
        scrolled ? 'pt-3 px-3 sm:px-6' : 'pt-4 px-4 sm:px-8'
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className={`mx-auto flex max-w-7xl items-center justify-between rounded-2xl px-4 py-3 transition-all duration-300 sm:px-6 ${
          scrolled
            ? 'border border-white/10 bg-[#08090B]/80 backdrop-blur-xl shadow-[0_12px_40px_rgba(0,0,0,0.45)]'
            : 'border border-transparent bg-transparent'
        }`}
      >
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="group flex items-center gap-2.5 font-display text-base font-bold tracking-wider text-[#F5F5F5] sm:text-lg"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-[#15181E] font-mono text-xs text-[#C5FF4A] transition group-hover:border-[#C5FF4A]/50">
            {personalData.initials}
          </span>
          <span>{personalData.shortName}</span>
        </a>

        {/* Desktop Links */}
        <ul className="hidden items-center gap-1 lg:flex">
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
                  className={`relative z-10 block rounded-lg px-3.5 py-2 text-xs font-medium tracking-wide uppercase transition-colors ${
                    isActive ? 'text-[#08090B]' : 'text-[#9298A3] hover:text-[#F5F5F5]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-lg bg-[#C5FF4A]"
                    />
                  )}
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onResumeClick}
            className="hidden sm:inline-flex items-center gap-2 rounded-xl border border-white/12 bg-[#15181E] px-3.5 py-2 text-xs font-semibold text-[#F5F5F5] transition hover:border-[#C5FF4A]/50 hover:text-[#C5FF4A] cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Resume</span>
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/12 bg-[#15181E] text-[#F5F5F5] transition hover:border-[#C5FF4A]/50 lg:hidden cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: EASE_PREMIUM }}
            className="mx-auto mt-2 max-w-7xl rounded-2xl border border-white/10 bg-[#101216]/95 p-4 backdrop-blur-xl shadow-2xl lg:hidden"
          >
            <ul className="flex flex-col gap-1">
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
                      className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition ${
                        isActive
                          ? 'bg-[#C5FF4A] text-[#08090B] font-semibold'
                          : 'text-[#9298A3] hover:bg-white/5 hover:text-[#F5F5F5]'
                      }`}
                    >
                      <span>{item.label}</span>
                      <span className="font-mono text-[10px] opacity-60">#{item.id}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
            <div className="mt-3 border-t border-white/10 pt-3">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onResumeClick();
                }}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#15181E] border border-white/12 px-4 py-3 text-xs font-semibold text-[#F5F5F5] transition hover:border-[#C5FF4A]/50 cursor-pointer"
              >
                <Download className="h-4 w-4 text-[#C5FF4A]" />
                <span>Download Resume</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
