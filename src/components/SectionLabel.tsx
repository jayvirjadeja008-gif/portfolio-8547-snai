interface SectionLabelProps {
  left: string;
  right: string;
}

export function SectionLabel({ left, right }: SectionLabelProps) {
  return (
    <div className="mb-10 border-b border-cream/10 pb-4">
      <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
        <span className="inline-flex items-center gap-2.5 text-cream">
          <span className="h-2 w-2 rounded-full bg-fire" aria-hidden="true" />
          {left}
        </span>
        <span>{right}</span>
      </div>
    </div>
  );
}
