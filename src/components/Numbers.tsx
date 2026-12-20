import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'motion/react';
import { content, type NumberStat } from '../data/content';
import { SectionLabel } from './SectionLabel';

function AnimatedStat({ stat, index }: { stat: NumberStat; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [display, setDisplay] = useState(stat.numericTarget !== undefined ? '0' : stat.value);

  useEffect(() => {
    if (!inView || stat.numericTarget === undefined) return;
    const target = stat.numericTarget;
    const decimals = stat.decimals ?? 0;
    const suffix = stat.suffix ?? '';
    const duration = 1100;
    const start = performance.now();

    let raf = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const current = target * eased;
      setDisplay(`${current.toFixed(decimals)}${suffix}`);
      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setDisplay(`${target.toFixed(decimals)}${suffix}`);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, stat]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="flex flex-col justify-between px-4 py-6 first:pl-0"
    >
      <span className="font-mono text-xs text-fire">{stat.index}</span>
      <div className="my-3 font-display text-4xl uppercase tracking-tight text-cream sm:text-5xl">
        {stat.numericTarget !== undefined ? display : stat.value}
      </div>
      <p className="text-xs leading-relaxed text-muted">{stat.description}</p>
    </motion.div>
  );
}

export function Numbers() {
  return (
    <section className="mx-auto max-w-[1320px] px-6 py-16 md:px-12 md:py-24">
      <SectionLabel left="02 / THE NUMBERS" right="REAL RESULTS" />
      <div className="grid grid-cols-2 divide-y divide-cream/10 border-y border-cream/10 md:grid-cols-5 md:divide-x md:divide-y-0">
        {content.numbers.map((stat, idx) => (
          <AnimatedStat key={stat.index} stat={stat} index={idx} />
        ))}
      </div>
    </section>
  );
}
