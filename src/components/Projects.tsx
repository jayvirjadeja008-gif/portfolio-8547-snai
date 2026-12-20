import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { ArrowRight, ArrowUpRight, Github, Lock, X } from 'lucide-react';
import { content, type ProjectItem } from '../data/content';
import { SectionLabel } from './SectionLabel';

function ProjectStackCard({
  project,
  index,
  total,
  onOpen,
}: {
  project: ProjectItem;
  index: number;
  total: number;
  onOpen: (p: ProjectItem) => void;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'end start'],
  });
  const scale = useTransform(scrollYProgress, [0.5, 1], [1, 0.94 - (total - index) * 0.004]);

  return (
    <div
      ref={cardRef}
      style={{ top: `calc(88px + ${Math.min(index, 4) * 18}px)` }}
      className="md:sticky"
    >
      <motion.article
        style={{ scale }}
        className="grid grid-cols-1 gap-8 rounded-[2rem] border border-cream/10 bg-ink-2 p-6 shadow-[0_24px_60px_rgba(0,0,0,0.65)] sm:p-10 lg:grid-cols-12 lg:items-center"
      >
        {/* Right preview on mobile top, desktop right */}
        <div className="order-1 overflow-hidden rounded-2xl border border-cream/10 bg-ink lg:order-2 lg:col-span-6">
          <div className="flex items-center justify-between border-b border-cream/10 px-4 py-2.5">
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f56]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#27c93f]" />
            </div>
            <span className="font-mono text-[10px] uppercase tracking-widest text-muted">
              {project.previewLabel}
            </span>
          </div>
          <img
            src={project.previewImage}
            alt={`${project.name} preview`}
            loading="lazy"
            className="aspect-[16/10] w-full object-cover"
          />
        </div>

        {/* Left details */}
        <div className="order-2 flex flex-col gap-4 lg:order-1 lg:col-span-6">
          <div className="flex items-center justify-between gap-3">
            <span className="rounded-full bg-fire px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-widest text-cream">
              {project.badge}
            </span>
            <span className="font-mono text-xs text-muted">{project.index}</span>
          </div>

          <div>
            <h3 className="font-display text-3xl uppercase leading-none tracking-tight text-cream sm:text-5xl">
              {project.name}
            </h3>
            <p className="mt-2 font-serif text-xl italic text-fire">{project.subtitle}</p>
          </div>

          <p className="text-sm leading-relaxed text-muted sm:text-base">{project.description}</p>

          <div className="flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <span
                key={t}
                className="rounded-full border border-cream/15 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-cream/80"
              >
                {t}
              </span>
            ))}
          </div>

          <div className="mt-2 flex flex-wrap gap-3">
            <button type="button" onClick={() => onOpen(project)} className="btn-primary">
              <span>Case study</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost"
              >
                <span>Live</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            )}

            {project.githubUrl === 'private' ? (
              <button
                type="button"
                disabled
                className="btn-ghost opacity-50 !cursor-not-allowed hover:border-cream/25 hover:text-cream"
              >
                <Lock className="h-3.5 w-3.5" />
                <span>Code private</span>
              </button>
            ) : (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost"
              >
                <Github className="h-4 w-4" />
                <span>GitHub</span>
              </a>
            )}
          </div>
        </div>
      </motion.article>
    </div>
  );
}

export function Projects() {
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    if (!activeProject) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveProject(null);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [activeProject]);

  const handleNext = () => {
    if (!activeProject) return;
    const idx = content.projects.findIndex((p) => p.id === activeProject.id);
    setActiveProject(content.projects[(idx + 1) % content.projects.length]);
  };

  return (
    <section id="projects" className="mx-auto max-w-[1320px] px-6 py-24 md:px-12 md:py-32">
      <SectionLabel left="04 / SELECTED WORK" right="SCROLL THROUGH · OPEN A CASE STUDY" />

      <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <h2 className="font-display text-5xl leading-[0.9] uppercase tracking-tight text-cream sm:text-7xl">
            SELECTED <br /> WORK.
          </h2>
          <p className="mt-4 max-w-lg text-sm text-muted sm:text-base">
            Cloud, fintech, voice AI, DevSecOps, FinOps agents, web games, and circular-economy prototypes built across national hackathons.
          </p>
        </div>
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-fire">
          08 PROJECTS · HACKATHONS &amp; BUILDS
        </span>
      </div>

      <div className="flex flex-col gap-10">
        {content.projects.map((project, idx) => (
          <ProjectStackCard
            key={project.id}
            project={project}
            index={idx}
            total={content.projects.length}
            onOpen={setActiveProject}
          />
        ))}
      </div>

      <AnimatePresence>
        {activeProject && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${activeProject.name} Case Study`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-ink/90 p-4 backdrop-blur-md"
            onClick={() => setActiveProject(null)}
          >
            <motion.div
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 40, opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-cream/15 bg-ink-2 p-6 sm:p-10"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-fire">
                    {activeProject.caseStudy.categoryPath}
                  </span>
                  <h3 className="mt-2 font-display text-4xl uppercase leading-none text-cream sm:text-5xl">
                    {activeProject.name}
                  </h3>
                  <p className="mt-1 font-serif text-xl italic text-cream/85">
                    {activeProject.subtitle}
                  </p>
                </div>
                <button
                  type="button"
                  aria-label="Close case study"
                  onClick={() => setActiveProject(null)}
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-cream/20 text-cream hover:border-fire hover:text-fire cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="mt-6 overflow-hidden rounded-2xl border border-cream/10 bg-ink">
                <img
                  src={activeProject.previewImage}
                  alt={activeProject.name}
                  className="aspect-[16/9] w-full object-cover"
                />
              </div>

              <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
                <div>
                  <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-fire">The Problem</h4>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{activeProject.caseStudy.problem}</p>
                </div>
                <div>
                  <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-fire">What I Built</h4>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{activeProject.caseStudy.whatIBuilt}</p>
                </div>
                <div>
                  <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-fire">My Role</h4>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{activeProject.caseStudy.myRole}</p>
                </div>
                <div>
                  <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-fire">Results</h4>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{activeProject.caseStudy.results}</p>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-cream/10 pt-6">
                <div className="flex flex-wrap gap-3">
                  {activeProject.liveUrl && (
                    <a
                      href={activeProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary"
                    >
                      <span>Live demo</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  )}
                  {activeProject.githubUrl !== 'private' && (
                    <a
                      href={activeProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-ghost"
                    >
                      <Github className="h-4 w-4" />
                      <span>GitHub</span>
                    </a>
                  )}
                </div>

                <button type="button" onClick={handleNext} className="btn-ghost">
                  <span>Next project</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
