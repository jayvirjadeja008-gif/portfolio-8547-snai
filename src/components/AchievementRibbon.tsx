import { content } from '../data/content';

export function AchievementRibbon() {
  const items = [...content.ribbonItems, ...content.ribbonItems];
  return (
    <div className="marquee-pause overflow-hidden border-y border-cream/10 bg-ink-2 py-4">
      <div className="animate-marquee-left items-center gap-8 whitespace-nowrap">
        {items.map((item, idx) => (
          <span key={idx} className="inline-flex items-center gap-8 font-display text-xl uppercase tracking-wide text-cream sm:text-2xl">
            <span>{item}</span>
            <span className="text-fire" aria-hidden="true">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
