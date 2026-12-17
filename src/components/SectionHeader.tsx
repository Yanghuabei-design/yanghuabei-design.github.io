import { Reveal } from './Reveal';

interface SectionHeaderProps {
  index: string;
  title: string;
  subtitle?: string;
  preserveCase?: boolean;
}

export function SectionHeader({
  index,
  title,
  subtitle,
  preserveCase = false,
}: SectionHeaderProps) {
  return (
    <Reveal className="mb-14 md:mb-20">
      <div className="flex flex-col gap-5">
        <div className="flex items-center gap-4">
          <span className="font-display text-[11px] tracking-[0.26em] text-[#68777C] uppercase">
            {index}
          </span>
          <div className="h-[1px] w-12 bg-[rgba(180,200,205,0.2)]" />
        </div>

        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 md:gap-12">
          <h2
            className={`font-display text-2xl sm:text-3xl md:text-[34px] font-light text-[#E5E8E6] ${
              preserveCase
                ? 'tracking-[0.06em]'
                : 'tracking-[0.14em] uppercase'
            }`}
          >
            {title}
          </h2>
          {subtitle && (
            <p className="max-w-md text-sm sm:text-[15px] leading-relaxed text-[#929FA2] font-light">
              {subtitle}
            </p>
          )}
        </div>

        <div className="mt-4 h-[1px] w-full bg-[rgba(180,200,205,0.16)] relative overflow-hidden">
          <div className="absolute left-0 top-0 h-full w-40 bg-gradient-to-r from-[#9DB8C0]/50 to-transparent" />
        </div>
      </div>
    </Reveal>
  );
}
