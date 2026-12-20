import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Check } from 'lucide-react';
import { content } from '../data/content';

export function Journey() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  const x = useTransform(scrollYProgress, [0, 1], ['0%', '-62%']);

  return (
    <section
      ref={sectionRef}
      className="mx-3 my-12 rounded-[2rem] bg-paper text-ink md:mx-6 md:h-[300vh]"
    >
      <div className="flex flex-col justify-center overflow-hidden px-6 py-16 md:sticky md:top-0 md:h-screen md:px-12 md:py-12">
        <div className="mx-auto w-full max-w-[1320px]">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-ink/15 pb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-ink/70">
            <span className="inline-flex items-center gap-2 font-medium text-ink">
              <span className="h-2 w-2 rounded-full bg-fire" />
              08 / JOURNEY
            </span>
            <span>EDUCATION · LEADERSHIP · QUANT</span>
          </div>
          <h2 className="mb-10 font-display text-4xl uppercase tracking-tight text-ink sm:text-6xl">
            EDUCATION &amp; EXPERIENCE.
          </h2>
        </div>

        {/* Desktop horizontal scroll track */}
        <motion.div
          style={{ x }}
          className="hidden md:flex gap-6 pl-4"
        >
          {content.journey.map((item) => (
            <article
              key={item.index}
              className="relative flex h-[320px] w-[420px] shrink-0 flex-col justify-between overflow-hidden rounded-3xl bg-ink p-7 text-cream"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="rounded-full bg-fire px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-cream">
                  {item.category}
                </span>
                <span className="font-mono text-xs text-muted">{item.years}</span>
              </div>

              <div>
                <h3 className="font-display text-3xl uppercase leading-none text-cream">{item.title}</h3>
                <p className="mt-2 font-mono text-xs text-fire">{item.place}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted">{item.detail}</p>
              </div>

              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-2 -bottom-4 font-display text-8xl text-cream/8"
              >
                {item.index}
              </span>
            </article>
          ))}

          {/* Certifications Card */}
          <article className="flex h-[320px] w-[440px] shrink-0 flex-col justify-between rounded-3xl border border-ink/20 bg-paper p-7 text-ink">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-ink/70">
              CERTIFICATIONS &amp; MILESTONES
            </span>
            <ul className="space-y-3">
              {content.certifications.map((cert) => (
                <li key={cert} className="flex items-start gap-2.5 text-sm font-medium">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-fire" />
                  <span>{cert}</span>
                </li>
              ))}
            </ul>
          </article>
        </motion.div>

        {/* Mobile horizontal swipe row */}
        <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 md:hidden">
          {content.journey.map((item) => (
            <article
              key={item.index}
              className="relative flex min-h-[260px] w-[84vw] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-3xl bg-ink p-6 text-cream"
            >
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-fire px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-cream">
                  {item.category}
                </span>
                <span className="font-mono text-xs text-muted">{item.years}</span>
              </div>
              <div>
                <h3 className="font-display text-2xl uppercase text-cream">{item.title}</h3>
                <p className="mt-1 font-mono text-xs text-fire">{item.place}</p>
                <p className="mt-2 text-xs text-muted">{item.detail}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
