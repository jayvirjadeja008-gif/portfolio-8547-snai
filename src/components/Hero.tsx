import { lazy, Suspense, useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail, Globe } from 'lucide-react';
import { content } from '../data/content';

const Portrait = lazy(() => import('./Portrait'));

function useLiveClock(timezone: string) {
  const format = () => {
    try {
      return new Intl.DateTimeFormat('en-IN', {
        timeZone: timezone,
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
      }).format(new Date());
    } catch {
      return '00:00';
    }
  };
  const [time, setTime] = useState(format);
  useEffect(() => {
    const id = setInterval(() => setTime(format()), 30000);
    return () => clearInterval(id);
  }, [timezone]);
  return time;
}

export function Hero() {
  const istTime = useLiveClock(content.profile.timezone);
  const letters = content.hero.bgWord.split('');

  return (
    <section
      id="top"
      className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-ink px-6 pt-28 pb-10 md:px-12"
    >
      {/* Soft red radial glow */}
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-fire/15 blur-[130px]"
        aria-hidden="true"
      />

      {/* Giant background word */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 flex -translate-y-1/2 select-none justify-center overflow-hidden"
      >
        <div className="flex font-display text-[20vw] leading-none uppercase tracking-tighter">
          {letters.map((char, idx) => (
            <motion.span
              key={idx}
              initial={{ y: 80, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.65, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="bg-gradient-to-b from-cream/18 via-cream/8 to-transparent bg-clip-text text-transparent"
            >
              {char}
            </motion.span>
          ))}
        </div>
      </div>

      {/* Corner mono labels */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1320px] flex-wrap items-start justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
        <div className="flex flex-col gap-1">
          <span>{content.hero.leftLabels[0]}</span>
          <span>{content.hero.leftLabels[1]}</span>
        </div>
        <div className="flex flex-col items-end gap-1 text-right">
          <span className="text-cream">{content.hero.rightTopLabel}</span>
          <span>
            {content.profile.city.toUpperCase()} · {istTime} IST
          </span>
        </div>
      </div>

      {/* Main 3-part Hero Layout */}
      <div className="relative z-10 mx-auto my-auto grid w-full max-w-[1320px] grid-cols-1 items-center gap-8 py-8 lg:grid-cols-12">
        {/* Left column */}
        <div className="order-1 lg:col-span-5">
          <p className="font-script text-3xl text-fire sm:text-4xl">Hello, I&apos;m</p>
          <h1 className="mt-1 font-display text-6xl leading-[0.88] uppercase tracking-tight text-cream sm:text-7xl xl:text-8xl">
            <span className="block">{content.profile.firstName}</span>
            <span className="block">{content.profile.lastName}</span>
          </h1>
          <p className="mt-4 font-mono text-xs uppercase tracking-[0.18em] text-fire">
            {content.profile.role}
          </p>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-muted sm:text-base">
            {content.profile.tagline}
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#projects" className="btn-primary">
              <span>View projects</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a href="#contact" className="btn-ghost">
              <span>Hire me</span>
            </a>
          </div>
        </div>

        {/* Center portrait slot */}
        <div className="order-2 lg:col-span-4">
          <Suspense
            fallback={
              <div className="mx-auto h-[340px] w-[280px] animate-pulse rounded-full bg-fire/5 sm:h-[420px] sm:w-[340px]" />
            }
          >
            <Portrait />
          </Suspense>
        </div>

        {/* Right column stats */}
        <div className="order-3 flex flex-col gap-5 lg:col-span-3">
          <div className="flex items-start gap-3">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-cream/20 text-fire">
              <ArrowUpRight className="h-4 w-4" />
            </span>
            <p className="text-xs leading-relaxed text-muted">{content.hero.rightIntro}</p>
          </div>

          <div className="divide-y divide-cream/10 border-y border-cream/10">
            {content.heroStats.map((stat) => (
              <div key={stat.value} className="flex items-center justify-between gap-4 py-3.5">
                <span className="font-display text-2xl text-fire sm:text-3xl">{stat.value}</span>
                <span className="text-right font-mono text-[10px] uppercase leading-tight tracking-wider text-muted">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom scroll & socials */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1320px] items-center justify-between gap-4">
        <div className="hidden w-32 sm:block" />
        <a
          href="#about"
          className="inline-flex flex-col items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.25em] text-muted hover:text-cream transition-colors"
        >
          <span>SCROLL</span>
          <ArrowDown className="h-3.5 w-3.5 animate-bounce text-fire" />
        </a>
        <div className="flex items-center gap-2.5">
          <a
            href={content.profile.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-cream/20 text-cream transition-colors hover:border-fire hover:text-fire"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href={content.profile.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-cream/20 text-cream transition-colors hover:border-fire hover:text-fire"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href={content.profile.socials.swipit}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Swipit Live"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-cream/20 text-cream transition-colors hover:border-fire hover:text-fire"
          >
            <Globe className="h-4 w-4" />
          </a>
          <a
            href={`mailto:${content.profile.email}`}
            aria-label="Email"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-cream/20 text-cream transition-colors hover:border-fire hover:text-fire"
          >
            <Mail className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
