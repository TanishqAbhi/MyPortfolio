interface SectionHeaderProps {
  index: string;
  heading: string;
  subtitle: string;
}

export function SectionHeader({ index, heading, subtitle }: SectionHeaderProps) {
  return (
    <div className="mb-14 max-w-2xl">
      <div className="mb-3 flex items-center gap-3">
        <span className="font-mono text-xs font-semibold tracking-widest text-[#E11D48]">
          {index}
        </span>
        <span className="h-px w-8 bg-white/15" />
        <span className="font-mono text-xs font-medium tracking-[0.22em] text-[#A1A1AA] uppercase">
          {heading}
        </span>
      </div>
      <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
        {subtitle}
      </h2>
    </div>
  );
}
