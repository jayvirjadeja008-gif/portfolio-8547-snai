import { useRef, useState } from 'react';
import { motion, AnimatePresence, useMotionValueEvent, useScroll, useTransform } from 'motion/react';
import { content } from '../data/content';

const FLOATING_CARDS = [
  { img: '/images/prj-aws.svg', pos: 'top-14 left-6 md:left-16 -rotate-6' },
  { img: '/images/prj-swipit.svg', pos: 'top-16 right-6 md:right-16 rotate-6' },
  { img: '/images/prj-voice.svg', pos: 'bottom-20 left-10 md:left-24 rotate-3 hidden md:block' },
  { img: '/images/ach-quant.svg', pos: 'bottom-20 right-10 md:right-24 -rotate-3 hidden md:block' },
];

export function Story() {
  const sectionRef = useRef<HTMLElement>(null);
  const [stepIdx, setStepIdx] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    if (v < 0.34) setStepIdx(0);
    else if (v < 0.68) setStepIdx(1);
    else setStepIdx(2);
  });

  const barScale = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const circleRotate = useTransform(scrollYProgress, [0, 1], [0, 180]);
  const parallaxUp = useTransform(scrollYProgress, [0, 1], [35, -35]);
  const parallaxDown = useTransform(scrollYProgress, [0, 1], [-25, 25]);

  const active = content.storySteps[stepIdx];

  return (
    <section ref={sectionRef} className="relative h-[260vh] md:h-[300vh]">
      <div className="sticky top-0 flex h-[88vh] md:h-screen flex-col items-center justify-center overflow-hidden bg-ink px-6">
        {/* Faint rotating circle */}
        <motion.div
          style={{ rotate: circleRotate }}
          aria-hidden="true"
          className="pointer-events-none absolute h-[460px] w-[460px] rounded-full border border-cream/8 sm:h-[620px] sm:w-[620px]"
        />

        {/* 4 Floating cards (2 on mobile) */}
        {FLOATING_CARDS.map((card, i) => (
          <motion.div
            key={i}
            style={{ y: i % 2 === 0 ? parallaxUp : parallaxDown }}
            className={`pointer-events-none absolute w-36 overflow-hidden rounded-2xl border border-cream/15 bg-ink-2 shadow-2xl sm:w-48 ${card.pos}`}
            aria-hidden="true"
          >
            <img
              src={content.projects[(stepIdx * 2 + i) % content.projects.length].previewImage}
              alt=""
              loading="lazy"
              className="aspect-[16/10] w-full object-cover opacity-75"
            />
          </motion.div>
        ))}

        {/* Center step */}
        <div className="relative z-10 flex max-w-2xl flex-col items-center text-center">
          <span className="font-mono text-xs uppercase tracking-[0.22em] text-fire">{active.label}</span>

          <div className="my-3 h-[20vw] max-h-[210px] min-h-[84px] overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.h2
                key={active.step}
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -50, opacity: 0 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="bg-gradient-to-b from-fire to-[#7c0d14] bg-clip-text font-display text-[18vw] leading-none uppercase tracking-tight text-transparent"
              >
                {active.step}
              </motion.h2>
            </AnimatePresence>
          </div>

          <p className="max-w-lg text-sm leading-relaxed text-muted sm:text-base">{active.line}</p>
        </div>

        {/* Bottom progress rail */}
        <div className="absolute bottom-8 left-1/2 w-[calc(100%-3rem)] max-w-md -translate-x-1/2">
          <div className="mb-2 flex justify-between font-mono text-[10px] uppercase tracking-[0.2em]">
            {['01 THINK', '02 BUILD', '03 SHIP'].map((label, i) => (
              <span key={label} className={stepIdx === i ? 'text-cream' : 'text-muted/60'}>
                {label}
              </span>
            ))}
          </div>
          <div className="h-[2px] w-full bg-cream/10">
            <motion.div style={{ scaleX: barScale }} className="h-full origin-left bg-fire" />
          </div>
        </div>
      </div>
    </section>
  );
}
