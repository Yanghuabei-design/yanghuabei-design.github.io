import { useEffect, useState } from 'react';
import { ArrowUpRight, Check, Copy, Maximize2, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { SectionHeader } from '../components/SectionHeader';
import { Reveal } from '../components/Reveal';
import {
  publicationsData,
  type Publication,
  type PublicationStatus,
} from '../data/publications';

const STATUS_STYLES: Record<
  PublicationStatus,
  { dot: string; text: string; border: string }
> = {
  Published: {
    dot: 'bg-[#9DB8C0]',
    text: 'text-[#E5E8E6]',
    border: 'border-[#9DB8C0]/40',
  },
  Accepted: {
    dot: 'bg-[#9DB8C0]/85',
    text: 'text-[#9DB8C0]',
    border: 'border-[#9DB8C0]/30',
  },
  'Under Review': {
    dot: 'bg-[#929FA2]/70',
    text: 'text-[#929FA2]',
    border: 'border-[rgba(180,200,205,0.22)]',
  },
  Submitted: {
    dot: 'bg-[#68777C]',
    text: 'text-[#929FA2]',
    border: 'border-[rgba(180,200,205,0.18)]',
  },
};

async function copyTextToClipboard(text: string): Promise<boolean> {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall through to legacy textarea copy (e.g. file:// standalone preview)
    }
  }
  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.left = '-9999px';
    textarea.style.top = '0';
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export function PublicationsSection() {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [lightboxPub, setLightboxPub] = useState<Publication | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!lightboxPub) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxPub(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxPub]);

  const handleCopyBibtex = async (pub: Publication) => {
    const ok = await copyTextToClipboard(pub.bibtex);
    if (ok) {
      setCopiedId(pub.id);
      window.setTimeout(() => {
        setCopiedId((prev) => (prev === pub.id ? null : prev));
      }, 2200);
    }
  };

  return (
    <section
      id="publications"
      className="relative py-24 sm:py-32 bg-[#11191E]/65 border-t border-[rgba(180,200,205,0.12)]"
    >
      <div className="mx-auto max-w-[1320px] px-6 sm:px-10 lg:px-14">
        <SectionHeader
          index="02 / SCHOLARSHIP"
          title="SELECTED PUBLICATIONS"
        />

        {/* Editorial Split Publication List: Left ~42% Teaser Plate, Right ~58% Text & Actions */}
        <div className="divide-y divide-[rgba(180,200,205,0.14)] border-b border-[rgba(180,200,205,0.14)]">
          {publicationsData.map((pub, idx) => {
            const statusStyle = pub.status ? STATUS_STYLES[pub.status] : null;
            const isCopied = copiedId === pub.id;
            const primaryHref = pub.acceptedUrl || pub.arxivUrl || pub.projectUrl;

            return (
              <Reveal key={pub.id} delay={idx * 0.06}>
                <article className="group py-10 sm:py-12 first:pt-2 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
                  {/* Left Column (5/12 ≈ 42%): Darkroom-Blended Main Teaser Figure */}
                  <div className="lg:col-span-5">
                    <button
                      type="button"
                      onClick={() => setLightboxPub(pub)}
                      aria-label={`Expand figure for ${pub.title}`}
                      className="group/fig relative block w-full overflow-hidden bg-[#0E151A] border border-[rgba(180,200,205,0.14)] p-1.5 sm:p-2 transition-colors duration-500 group-hover:border-[#9DB8C0]/35 cursor-zoom-in focus:outline-none"
                    >
                      <div className="relative overflow-hidden">
                        <img
                          src={pub.coverImage}
                          alt={pub.coverAlt || pub.title}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-auto object-contain brightness-[0.86] contrast-[1.03] saturate-[0.88] transition-all duration-700 ease-out group-hover:brightness-[0.97] group-hover:saturate-100 group-hover/fig:scale-[1.012]"
                        />

                        {/* Atmospheric Edge Feathering & Directional Side-Light Wash */}
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 shadow-[inset_0_0_28px_10px_rgba(14,21,26,0.68)] transition-opacity duration-500 group-hover:opacity-65"
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0E151A]/18 via-transparent to-[#0E151A]/42 transition-opacity duration-500 group-hover:opacity-45"
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0E151A]/38 via-transparent to-[#0E151A]/20 transition-opacity duration-500 group-hover:opacity-45"
                        />
                      </div>

                      <span className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-2 py-0.5 bg-[#0B1014]/85 backdrop-blur-sm border border-[rgba(180,200,205,0.2)] text-[9.5px] font-display tracking-[0.18em] uppercase text-[#E5E8E6] opacity-0 group-hover/fig:opacity-100 transition-opacity duration-300">
                        <Maximize2 className="w-2.5 h-2.5 stroke-[1.5]" />
                        <span>Zoom</span>
                      </span>
                    </button>
                  </div>

                  {/* Right Column (7/12 ≈ 58%): Meta, Title, Authors, Concise Summary, Links & Cite */}
                  <div className="lg:col-span-7 flex flex-col gap-3">
                    {/* Top Index & Venue Meta Line */}
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span className="font-display text-[11px] tracking-[0.22em] text-[#9DB8C0]">
                          {pub.indexLabel}
                        </span>
                        <span className="h-[1px] w-4 bg-[rgba(180,200,205,0.24)]" />
                        <span className="font-display text-xs tracking-[0.14em] uppercase text-[#929FA2]">
                          {pub.arxivId
                            ? `arXiv:${pub.arxivId} · ${pub.year}`
                            : `${pub.venue} · ${pub.year}`}
                        </span>

                        {/* Reserved for future formal acceptance */}
                        {pub.status && statusStyle && (
                          <span
                            className={`inline-flex items-center gap-1.5 px-2 py-0.5 border ${statusStyle.border} ${statusStyle.text} text-[10px] tracking-[0.15em] uppercase font-display`}
                          >
                            <span
                              className={`w-1.5 h-1.5 rounded-full ${statusStyle.dot}`}
                            />
                            {pub.status}
                          </span>
                        )}
                      </div>

                      <div className="hidden sm:flex flex-wrap items-center gap-x-3 gap-y-1">
                        {pub.tags.map((tag, tIdx) => (
                          <span
                            key={tag}
                            className="text-[10.5px] tracking-[0.08em] uppercase text-[#68777C]"
                          >
                            {tIdx > 0 && <span className="mr-3 text-[#68777C]/45">/</span>}
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Title */}
                    <h3 className="font-display text-lg sm:text-[21px] font-light leading-snug tracking-[0.02em] text-[#E5E8E6]">
                      {primaryHref ? (
                        <a
                          href={primaryHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:text-white transition-colors duration-300"
                        >
                          {pub.title}
                        </a>
                      ) : (
                        pub.title
                      )}
                    </h3>

                    {/* Authors */}
                    <p className="text-[13px] sm:text-[13.5px] text-[#929FA2] font-light leading-relaxed">
                      {pub.authors.map((author, aIdx) => (
                        <span key={`${author.name}-${aIdx}`}>
                          {aIdx > 0 && ', '}
                          <span
                            className={
                              author.isMe
                                ? 'text-[#E5E8E6] font-normal border-b border-[#9DB8C0]/60 pb-[1px]'
                                : 'text-[#929FA2]'
                            }
                          >
                            {author.name}
                            {author.equalContribution ? '*' : ''}
                          </span>
                        </span>
                      ))}
                    </p>

                    {/* Concise Editorial Introduction */}
                    <p className="text-[13.5px] sm:text-sm leading-[1.72] text-[#929FA2]/92 font-light">
                      {pub.description}
                    </p>

                    {/* Bottom Action Row: arXiv / GitHub / (Future Accepted Link) / One-Click Cite */}
                    <div className="pt-1.5 flex flex-wrap items-center gap-x-6 gap-y-2">
                      {pub.arxivUrl && (
                        <a
                          href={pub.arxivUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="editorial-link text-[11.5px] font-display tracking-[0.16em] uppercase text-[#9DB8C0] hover:text-[#E5E8E6]"
                        >
                          <span>arXiv</span>
                          <ArrowUpRight className="w-3.5 h-3.5 stroke-[1.4]" />
                        </a>
                      )}

                      {pub.codeUrl && (
                        <a
                          href={pub.codeUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="editorial-link text-[11.5px] font-display tracking-[0.16em] uppercase text-[#9DB8C0] hover:text-[#E5E8E6]"
                        >
                          <span>GitHub</span>
                          <ArrowUpRight className="w-3.5 h-3.5 stroke-[1.4]" />
                        </a>
                      )}

                      {pub.acceptedUrl && (
                        <a
                          href={pub.acceptedUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="editorial-link text-[11.5px] font-display tracking-[0.16em] uppercase text-[#9DB8C0] hover:text-[#E5E8E6]"
                        >
                          <span>Paper</span>
                          <ArrowUpRight className="w-3.5 h-3.5 stroke-[1.4]" />
                        </a>
                      )}

                      {pub.projectUrl && (
                        <a
                          href={pub.projectUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="editorial-link text-[11.5px] font-display tracking-[0.16em] uppercase text-[#9DB8C0] hover:text-[#E5E8E6]"
                        >
                          <span>Project</span>
                          <ArrowUpRight className="w-3.5 h-3.5 stroke-[1.4]" />
                        </a>
                      )}

                      <button
                        type="button"
                        onClick={() => handleCopyBibtex(pub)}
                        aria-label={`Copy BibTeX citation for ${pub.title}`}
                        className={`editorial-link text-[11.5px] font-display tracking-[0.16em] uppercase cursor-pointer focus:outline-none ${
                          isCopied
                            ? 'text-[#E5E8E6]'
                            : 'text-[#929FA2] hover:text-[#E5E8E6]'
                        }`}
                      >
                        {isCopied ? (
                          <>
                            <Check className="w-3.5 h-3.5 stroke-[1.6] text-[#9DB8C0]" />
                            <span className="text-[#9DB8C0]">Copied BibTeX</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3 stroke-[1.4]" />
                            <span>Cite</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>

      {/* Minimalist Full-Resolution Figure Lightbox */}
      <AnimatePresence>
        {lightboxPub && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={lightboxPub.title}
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setLightboxPub(null)}
            className="fixed inset-0 z-50 bg-[#0B1014]/92 backdrop-blur-md flex items-center justify-center p-4 sm:p-10 cursor-zoom-out"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-6xl w-full flex flex-col gap-4 cursor-default"
            >
              <div className="flex items-center justify-between gap-4">
                <p className="font-display text-xs sm:text-sm tracking-[0.1em] text-[#E5E8E6] font-light truncate">
                  {lightboxPub.title}
                </p>
                <button
                  type="button"
                  onClick={() => setLightboxPub(null)}
                  aria-label="Close figure preview"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[rgba(180,200,205,0.22)] text-xs font-display tracking-[0.16em] uppercase text-[#929FA2] hover:text-[#E5E8E6] hover:border-[#9DB8C0]/55 transition-colors cursor-pointer"
                >
                  <span>Close</span>
                  <X className="w-3.5 h-3.5 stroke-[1.5]" />
                </button>
              </div>

              <div className="border border-[rgba(180,200,205,0.24)] bg-[#EAEEEC] p-3 sm:p-5 overflow-auto max-h-[80vh]">
                <img
                  src={lightboxPub.coverImageFull || lightboxPub.coverImage}
                  alt={lightboxPub.coverAlt || lightboxPub.title}
                  className="w-full h-auto object-contain"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
