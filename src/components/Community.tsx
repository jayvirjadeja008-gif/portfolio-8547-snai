import { ArrowUpRight } from 'lucide-react';
import { content } from '../data/content';
import { SectionLabel } from './SectionLabel';

export function Community() {
  const c = content.community;

  return (
    <section className="mx-auto max-w-[1320px] px-6 py-24 md:px-12 md:py-32">
      <SectionLabel left={`07 / ${c.sectionLabel}`} right={c.handle} />

      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <h2 className="font-display text-5xl leading-[0.92] uppercase tracking-tight text-cream sm:text-7xl">
            {c.headingLine1}
            <span className="block font-serif italic font-normal lowercase text-fire">
              {c.headingLine2}
            </span>
          </h2>
          <p className="mt-6 max-w-lg text-sm leading-relaxed text-muted sm:text-base">
            {c.description}
          </p>
          <div className="mt-8">
            <a
              href={c.ctaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              <span>{c.ctaLabel}</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="relative lg:col-span-6">
          <div
            className="pointer-events-none absolute -inset-6 rounded-full bg-fire/12 blur-3xl"
            aria-hidden="true"
          />
          <div className="relative rounded-3xl border border-cream/15 bg-ink-2 p-8 sm:p-10">
            <div className="font-display text-6xl text-fire sm:text-7xl">{c.statValue}</div>
            <div className="mt-1 font-mono text-xs uppercase tracking-[0.2em] text-muted">
              {c.statLabel}
            </div>

            <div className="mt-8 border-t border-cream/10 pt-6">
              <div className="mb-4 font-mono text-[11px] uppercase tracking-[0.2em] text-cream/70">
                {c.highlightsTitle}
              </div>
              <ul className="divide-y divide-cream/10">
                {c.highlights.map((item, idx) => (
                  <li
                    key={item}
                    className="flex items-center gap-4 py-3.5 text-sm text-cream/90 transition-all hover:translate-x-2 hover:text-fire"
                  >
                    <span className="font-mono text-xs text-fire">0{idx + 1}</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
