import { useRef } from 'react';
import { motion, useScroll, useTransform, type MotionValue } from 'motion/react';
import { ArrowUpRight, Github } from 'lucide-react';
import { content } from '../data/content';
import { SectionLabel } from './SectionLabel';

function Word({
  word,
  progress,
  range,
}: {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.2, 1]);
  const isHighlight = word.startsWith('*') && word.endsWith('*');
  const clean = isHighlight ? word.slice(1, -1) : word;

  return (
    <motion.span
      style={{ opacity }}
      className={isHighlight ? 'font-serif italic text-fire' : 'text-cream'}
    >
      {clean}{' '}
    </motion.span>
  );
}

export function About() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.8', 'end 0.45'],
  });

  const words = content.about.sentence.split(' ');

  return (
    <section id="about" ref={containerRef} className="mx-auto max-w-[1320px] px-6 py-24 md:px-12 md:py-32">
      <SectionLabel left="01 / ABOUT ME" right="THE PERSON BEHIND THE WORK" />
      <h2 className="mb-8 font-mono text-xs uppercase tracking-[0.2em] text-muted">About me</h2>

      <p className="max-w-5xl text-3xl leading-[1.18] tracking-tight sm:text-5xl lg:text-[3.35rem]">
        {words.map((w, i) => {
          const start = i / words.length;
          const end = Math.min(1, start + 1 / words.length);
          return <Word key={i} word={w} progress={scrollYProgress} range={[start, end]} />;
        })}
      </p>

      <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-6">
          <p className="text-base leading-relaxed text-muted sm:text-lg">{content.about.bio}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#contact" className="btn-primary">
              <span>Let&apos;s talk</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href={content.profile.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost"
            >
              <Github className="h-4 w-4" />
              <span>GitHub</span>
            </a>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 rounded-3xl border border-cream/10 bg-ink-2 p-6 sm:p-8 lg:col-span-6">
          {content.about.infoGrid.map((item) => (
            <div key={item.label} className="border-b border-cream/10 pb-4 last:border-b-0">
              <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                {item.label}
              </div>
              <div className="mt-1.5 text-sm font-medium text-cream sm:text-base">{item.value}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
