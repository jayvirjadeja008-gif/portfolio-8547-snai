import { useEffect, useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { content } from '../data/content';

const NAV_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar() {
  const [activeId, setActiveId] = useState<string>('top');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.getElementById(l.id)).filter(Boolean) as HTMLElement[];
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: '-40% 0px -50% 0px', threshold: 0 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <>
      <header className="fixed top-4 left-1/2 z-50 w-[calc(100%-2rem)] max-w-[1200px] -translate-x-1/2">
        <nav
          aria-label="Primary Navigation"
          className="flex items-center justify-between rounded-full border border-cream/10 bg-ink-2/80 px-5 py-2.5 shadow-[0_12px_40px_rgba(0,0,0,0.55)] backdrop-blur-md"
        >
          <a href="#top" className="font-display text-xl tracking-wide text-cream hover:text-fire transition-colors">
            {content.profile.initials}
          </a>

          <ul className="hidden md:flex items-center gap-7">
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.id;
              return (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className={`relative font-mono text-[11px] uppercase tracking-[0.2em] transition-colors ${
                      isActive ? 'text-fire' : 'text-cream/75 hover:text-cream'
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <span
                        className="absolute -bottom-2 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-fire"
                        aria-hidden="true"
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-3">
            <a href="#contact" className="btn-primary !px-4 !py-2 !text-[11px]">
              <span>Hire me</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            <button
              type="button"
              aria-label="Open menu"
              onClick={() => setMenuOpen(true)}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-cream/20 text-cream md:hidden cursor-pointer"
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </nav>
      </header>

      {menuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="fixed inset-0 z-[60] flex flex-col justify-between bg-ink p-8"
        >
          <div className="flex items-center justify-between">
            <span className="font-display text-2xl text-cream">{content.profile.initials}</span>
            <button
              type="button"
              aria-label="Close menu"
              onClick={() => setMenuOpen(false)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-cream/20 text-cream cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <ul className="flex flex-col gap-4">
            {NAV_LINKS.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  onClick={() => setMenuOpen(false)}
                  className="font-display text-5xl uppercase tracking-tight text-cream hover:text-fire transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="font-mono text-xs uppercase tracking-widest text-muted">
            {content.profile.email}
          </div>
        </div>
      )}
    </>
  );
}
