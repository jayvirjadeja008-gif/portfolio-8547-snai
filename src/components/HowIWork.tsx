import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { content } from '../data/content';
import { SectionLabel } from './SectionLabel';

export function HowIWork() {
  const allSkills = Array.from(new Set(content.skillGroups.flatMap((g) => g.tools)));

  return (
    <section className="mx-auto max-w-[1320px] px-6 py-24 md:px-12 md:py-32">
      <SectionLabel left="05 / HOW I WORK" right="EDUCATION · PROCESS · PHILOSOPHY" />

      {/* Part A: Education & Skill Cloud */}
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <h3 className="mb-6 font-mono text-xs uppercase tracking-[0.2em] text-muted">EDUCATION</h3>
          <div className="relative space-y-8 border-l border-fire/50 pl-6">
            {content.education.map((edu) => (
              <div key={edu.degree} className="relative">
                <span
                  className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full bg-fire"
                  aria-hidden="true"
                />
                <span className="font-mono text-xs text-fire">{edu.years}</span>
                <h4 className="mt-1 text-lg font-semibold text-cream">{edu.degree}</h4>
                <p className="text-sm text-muted">{edu.place}</p>
                <p className="mt-1 font-mono text-xs text-cream/70">{edu.score}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6">
          <h3 className="mb-6 font-mono text-xs uppercase tracking-[0.2em] text-muted">SKILLS</h3>
          <div className="flex flex-wrap gap-2.5">
            {allSkills.map((skill) => (
              <span
                key={skill}
                className="rounded-full border border-cream/15 px-4 py-2 font-mono text-[11px] uppercase tracking-wider text-cream/85 transition-colors hover:border-fire hover:text-fire"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Part B: 5-step Work Process */}
      <div className="mt-24">
        <h3 className="mb-10 font-mono text-xs uppercase tracking-[0.2em] text-muted">WORK PROCESS</h3>
        <div className="relative grid grid-cols-1 gap-8 md:grid-cols-5">
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.9, ease: 'easeOut' }}
            className="pointer-events-none absolute top-4 right-0 left-0 hidden h-[1px] origin-left bg-fire/40 md:block"
            aria-hidden="true"
          />
          {content.processSteps.map((step) => (
            <div key={step.num} className="relative pt-2">
              <div className="mb-3 inline-block bg-ink pr-3 font-display text-4xl text-fire">
                {step.num}
              </div>
              <h4 className="font-display text-2xl uppercase tracking-tight text-cream">{step.name}</h4>
              <p className="mt-2 text-xs leading-relaxed text-muted">{step.line}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Part C: Quote */}
      <div className="my-24 border-y border-cream/10 py-14 text-center">
        <span className="font-serif text-6xl leading-none text-fire" aria-hidden="true">
          &ldquo;
        </span>
        <blockquote className="mx-auto max-w-3xl font-serif text-3xl italic leading-snug text-cream sm:text-5xl">
          {content.quote}
        </blockquote>
        <p className="mt-6 font-script text-4xl text-fire">{content.profile.firstName}</p>
      </div>

      {/* Part D: Call to action */}
      <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
        <h3 className="font-display text-5xl leading-[0.9] uppercase tracking-tight text-cream sm:text-7xl">
          LET&apos;S CREATE <br /> SOMETHING GREAT TOGETHER.
        </h3>
        <a href="#contact" className="btn-primary">
          <span>Start a conversation</span>
          <ArrowUpRight className="h-4 w-4" />
        </a>
      </div>
    </section>
  );
}
