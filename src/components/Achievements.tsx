import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, ArrowRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { content, type AchievementItem } from '../data/content';
import { SectionLabel } from './SectionLabel';

export function Achievements() {
  const [selected, setSelected] = useState<AchievementItem | null>(null);
  const [photoIdx, setPhotoIdx] = useState(0);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  const openModal = (item: AchievementItem, trigger: HTMLButtonElement) => {
    lastTriggerRef.current = trigger;
    setSelected(item);
    setPhotoIdx(0);
  };

  const closeModal = () => {
    setSelected(null);
    lastTriggerRef.current?.focus();
  };

  useEffect(() => {
    if (!selected) return;
    document.body.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeModal();
      if (e.key === 'ArrowRight') setPhotoIdx((i) => (i + 1) % selected.photos.length);
      if (e.key === 'ArrowLeft') setPhotoIdx((i) => (i - 1 + selected.photos.length) % selected.photos.length);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [selected]);

  return (
    <section id="achievements" className="mx-auto max-w-[1320px] px-6 py-24 md:px-12 md:py-32">
      <SectionLabel left="03 / ACHIEVEMENTS" right="COMPETITIONS · 2026" />

      <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <h2 className="font-display text-5xl leading-[0.9] uppercase tracking-tight text-cream sm:text-7xl">
            TRACK <br /> RECORD.
          </h2>
          <p className="mt-4 max-w-md text-sm text-muted sm:text-base">
            ICPC preliminaries, national hackathons, organizing committees, and WorldQuant BRAIN research.
          </p>
        </div>
        <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
          OPEN A CARD FOR GALLERY &amp; DETAILS
        </span>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {content.achievements.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={(e) => openModal(item, e.currentTarget)}
            className={`group relative flex min-h-[300px] flex-col justify-between overflow-hidden rounded-3xl border border-cream/10 bg-ink-2 p-7 text-left transition-colors hover:border-fire/60 cursor-pointer ${
              idx === 0 ? 'md:col-span-2 md:min-h-[360px]' : ''
            }`}
          >
            <img
              src={item.photos[0].src}
              alt={item.title}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover opacity-55 transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/65 to-transparent" />

            <div className="relative z-10 flex items-center justify-between gap-3">
              <span className="rounded-full bg-fire px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-widest text-cream">
                {item.rank}
              </span>
              <span className="font-mono text-xs text-fire">{item.date}</span>
            </div>

            <div className="relative z-10 mt-auto">
              <h3 className="font-display text-3xl uppercase tracking-tight text-cream sm:text-4xl">
                {item.title}
              </h3>
              <p className="mt-2 max-w-xl text-sm text-muted">{item.summary}</p>
              <div className="mt-4 flex items-center justify-between border-t border-cream/10 pt-3 font-mono text-[11px] uppercase tracking-wider text-cream/80">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-fire" />
                  {item.venue}
                </span>
                <span className="inline-flex items-center gap-1 text-fire">
                  {item.photos.length} {item.photos.length === 1 ? 'PHOTO' : 'PHOTOS'}
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </div>
          </button>
        ))}
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={selected.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-ink/90 p-4 backdrop-blur-md"
            onClick={closeModal}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex w-full max-w-4xl flex-col gap-5 rounded-3xl border border-cream/15 bg-ink-2 p-6 sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="rounded-full bg-fire px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-cream">
                    {selected.rank}
                  </span>
                  <h3 className="mt-3 font-display text-3xl uppercase text-cream">{selected.title}</h3>
                  <p className="font-mono text-xs text-muted">
                    {selected.date} · {selected.venue}
                  </p>
                </div>
                <button
                  type="button"
                  aria-label="Close gallery"
                  onClick={closeModal}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-cream/20 text-cream hover:border-fire hover:text-fire cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="relative overflow-hidden rounded-2xl border border-cream/10 bg-ink">
                <img
                  src={selected.photos[photoIdx].src}
                  alt={selected.photos[photoIdx].caption}
                  className="aspect-[16/10] w-full object-cover"
                />
                {selected.photos.length > 1 && (
                  <>
                    <button
                      type="button"
                      aria-label="Previous photo"
                      onClick={() => setPhotoIdx((i) => (i - 1 + selected.photos.length) % selected.photos.length)}
                      className="absolute top-1/2 left-3 -translate-y-1/2 rounded-full bg-ink/80 p-2 text-cream hover:text-fire cursor-pointer"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      aria-label="Next photo"
                      onClick={() => setPhotoIdx((i) => (i + 1) % selected.photos.length)}
                      className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full bg-ink/80 p-2 text-cream hover:text-fire cursor-pointer"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>

              <p className="text-center font-serif text-lg italic text-cream/90">
                {selected.photos[photoIdx].caption}
              </p>

              <div className="flex justify-center gap-2">
                {selected.photos.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    aria-label={`Photo ${idx + 1}`}
                    onClick={() => setPhotoIdx(idx)}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      idx === photoIdx ? 'w-6 bg-fire' : 'w-2 bg-cream/25'
                    }`}
                  />
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
