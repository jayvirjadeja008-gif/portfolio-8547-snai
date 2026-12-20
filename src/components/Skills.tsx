import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { content } from '../data/content';
import { SectionLabel } from './SectionLabel';

export function Skills() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const ribbonSkills = Array.from(new Set(content.skillGroups.flatMap((g) => g.tools)));
  const doubled = [...ribbonSkills, ...ribbonSkills];

  return (
    <section id="skills" className="overflow-hidden py-24 md:py-32">
      <div className="mx-auto max-w-[1320px] px-6 md:px-12">
        <SectionLabel left="06 / SKILLS" right="LANGUAGES · ML · SYSTEMS · CLOUD" />

        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <h2 className="font-display text-5xl leading-[0.9] uppercase tracking-tight sm:text-7xl">
            <span className="block text-cream">WHAT I</span>
            <span className="block bg-gradient-to-r from-fire to-[#8b0d14] bg-clip-text text-transparent">
              CAN DO.
            </span>
          </h2>
          <p className="max-w-xs text-sm text-muted">
            Six areas, one toolkit. Open a row to see the tools inside.
          </p>
        </div>

        <div className="border-t border-cream/10">
          {content.skillGroups.map((group, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={group.index} className="border-b border-cream/10">
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 py-6 text-left cursor-pointer"
                >
                  <div className="flex items-center gap-6">
                    <span className="font-mono text-xs text-fire">{group.index}</span>
                    <span
                      className={`font-display text-2xl uppercase tracking-tight transition-colors sm:text-4xl ${
                        isOpen ? 'text-fire' : 'text-cream hover:text-fire'
                      }`}
                    >
                      {group.area}
                    </span>
                  </div>
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-all ${
                      isOpen ? 'rotate-180 border-fire text-fire' : 'border-cream/20 text-cream'
                    }`}
                  >
                    <ChevronDown className="h-4 w-4" />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <div className="grid grid-cols-1 gap-6 pb-8 md:grid-cols-12 md:items-center">
                        <p className="text-sm text-muted md:col-span-5">{group.description}</p>
                        <div className="flex flex-wrap gap-2 md:col-span-7 md:justify-end">
                          {group.tools.map((tool) => (
                            <span
                              key={tool}
                              className="rounded-full border border-cream/15 bg-ink-2 px-4 py-1.5 font-mono text-xs text-cream"
                            >
                              {tool}
                            </span>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>

      {/* Two crossing marquee ribbons */}
      <div className="relative mt-24 py-10">
        <div className="-mx-6 -rotate-3 bg-fire py-3.5 text-ink shadow-xl">
          <div className="animate-marquee-left items-center gap-6 whitespace-nowrap">
            {doubled.map((item, idx) => (
              <span key={idx} className="inline-flex items-center gap-6 font-display text-2xl uppercase tracking-wide">
                <span>{item}</span>
                <span aria-hidden="true">✦</span>
              </span>
            ))}
          </div>
        </div>

        <div className="-mx-6 -mt-4 rotate-2 border-y border-cream/15 bg-ink-2 py-3.5 shadow-xl">
          <div className="animate-marquee-right items-center gap-6 whitespace-nowrap">
            {doubled.map((item, idx) => (
              <span
                key={idx}
                className="inline-flex items-center gap-6 font-display text-2xl uppercase tracking-wide text-transparent"
                style={{ WebkitTextStroke: '1px #F2ECE1' }}
              >
                <span>{item}</span>
                <span className="text-fire" style={{ WebkitTextStroke: '0px' }} aria-hidden="true">
                  ✦
                </span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
