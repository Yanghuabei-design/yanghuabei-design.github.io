import { Maximize2 } from 'lucide-react';

interface PaperFigureProps {
  src: string;
  alt: string;
  onExpand?: () => void;
}

// The parent article's group controls the lighting. Only the figure itself zooms.
const frame = 'group/fig relative block w-full overflow-hidden bg-[#0E151A] border border-[rgba(180,200,205,0.14)] p-1.5 sm:p-2 transition-colors duration-500 group-hover:border-[#9DB8C0]/35 cursor-zoom-in group-focus-within:border-[#9DB8C0]/35 focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-[#9DB8C0]';

export function PaperFigure({ src, alt, onExpand }: PaperFigureProps) {
  const content = (
    <>
      <div className="relative overflow-hidden">
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          className="w-full h-auto object-contain brightness-[0.86] contrast-[1.03] saturate-[0.88] transition-all duration-700 ease-out group-hover:brightness-[0.97] group-focus-within:brightness-[0.97] group-hover:saturate-100 group-focus-within:saturate-100 group-hover/fig:scale-[1.012]"
        />

        {/* Atmospheric Edge Feathering & Directional Side-Light Wash */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 shadow-[inset_0_0_28px_10px_rgba(14,21,26,0.68)] transition-opacity duration-500 group-hover:opacity-65 group-focus-within:opacity-65"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0E151A]/18 via-transparent to-[#0E151A]/42 transition-opacity duration-500 group-hover:opacity-45 group-focus-within:opacity-45"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0E151A]/38 via-transparent to-[#0E151A]/20 transition-opacity duration-500 group-hover:opacity-45 group-focus-within:opacity-45"
        />
      </div>

      <span className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-2 py-0.5 bg-[#0B1014]/85 backdrop-blur-sm border border-[rgba(180,200,205,0.2)] text-[9.5px] font-display tracking-[0.18em] uppercase text-[#E5E8E6] opacity-0 group-hover/fig:opacity-100 transition-opacity duration-300">
        <Maximize2 className="w-2.5 h-2.5 stroke-[1.5]" />
        <span>Zoom</span>
      </span>
    </>
  );

  return onExpand ? (
    <button type="button" className={frame} onClick={onExpand} aria-label={`Expand figure for ${alt}`}>
      {content}
    </button>
  ) : (
    <a className={frame} href={src} target="_blank" rel="noreferrer" aria-label={`Open full-size figure: ${alt}`}>
      {content}
    </a>
  );
}
