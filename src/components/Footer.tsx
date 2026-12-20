import { ArrowUp } from 'lucide-react';
import { content } from '../data/content';

export function Footer() {
  return (
    <footer className="overflow-hidden border-t border-cream/10 bg-ink pt-12">
      <div className="mx-auto flex max-w-[1320px] flex-wrap items-center justify-between gap-4 px-6 pb-8 font-mono text-xs uppercase tracking-widest text-muted md:px-12">
        <span>© 2026 {content.profile.name} · Built with React + Three.js</span>
        <a
          href="#top"
          className="inline-flex items-center gap-1.5 text-cream hover:text-fire transition-colors"
        >
          <span>BACK TO TOP</span>
          <ArrowUp className="h-3.5 w-3.5" />
        </a>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none select-none overflow-hidden text-center font-display text-[14vw] leading-[0.76] uppercase tracking-tighter text-cream/10"
      >
        {content.profile.name}
      </div>
    </footer>
  );
}
