import { SectionHeader } from '../components/SectionHeader';
import { Reveal } from '../components/Reveal';
import { profileData } from '../data/profile';

/**
 * Minimalist geometric line diagram representing each research pillar.
 * Pure 1px hairlines echoing the horizontal light trails of the portrait.
 */
function PillarLineMotif({ index }: { index: number }) {
  if (index === 0) {
    // Multi-Agent Systems: interconnected horizontal trajectories
    return (
      <svg
        viewBox="0 0 120 28"
        className="w-24 h-6 text-[#9DB8C0]/55 transition-opacity duration-500 group-hover:opacity-100 opacity-65"
        fill="none"
        aria-hidden="true"
      >
        <line x1="2" y1="7" x2="88" y2="7" stroke="currentColor" strokeWidth="1" />
        <line x1="24" y1="14" x2="116" y2="14" stroke="currentColor" strokeWidth="1" />
        <line x1="12" y1="21" x2="72" y2="21" stroke="currentColor" strokeWidth="1" />
        <circle cx="56" cy="7" r="1.8" fill="#E5E8E6" />
        <circle cx="82" cy="14" r="1.8" fill="#9DB8C0" />
        <circle cx="42" cy="21" r="1.8" fill="#9DB8C0" />
        <line x1="56" y1="7" x2="82" y2="14" stroke="currentColor" strokeWidth="0.75" strokeDasharray="2 2" />
        <line x1="42" y1="21" x2="56" y2="7" stroke="currentColor" strokeWidth="0.75" strokeDasharray="2 2" />
      </svg>
    );
  }
  if (index === 1) {
    // LLM Reasoning: converging deliberation paths
    return (
      <svg
        viewBox="0 0 120 28"
        className="w-24 h-6 text-[#9DB8C0]/55 transition-opacity duration-500 group-hover:opacity-100 opacity-65"
        fill="none"
        aria-hidden="true"
      >
        <path d="M4 6 C 42 6, 54 14, 92 14" stroke="currentColor" strokeWidth="1" />
        <path d="M4 22 C 42 22, 54 14, 92 14" stroke="currentColor" strokeWidth="1" />
        <line x1="4" y1="14" x2="114" y2="14" stroke="currentColor" strokeWidth="1" />
        <circle cx="92" cy="14" r="2" fill="#E5E8E6" />
      </svg>
    );
  }
  if (index === 2) {
    // Reinforcement Learning: iterative feedback arc & horizon
    return (
      <svg
        viewBox="0 0 120 28"
        className="w-24 h-6 text-[#9DB8C0]/55 transition-opacity duration-500 group-hover:opacity-100 opacity-65"
        fill="none"
        aria-hidden="true"
      >
        <line x1="4" y1="18" x2="114" y2="18" stroke="currentColor" strokeWidth="1" />
        <path d="M22 18 C 36 4, 74 4, 88 18" stroke="currentColor" strokeWidth="1" />
        <circle cx="22" cy="18" r="1.8" fill="#9DB8C0" />
        <circle cx="88" cy="18" r="1.8" fill="#E5E8E6" />
      </svg>
    );
  }
  // Collective & Emergent Intelligence (+ World Modeling): emergent constellation inside horizon frame
  return (
    <svg
      viewBox="0 0 120 28"
      className="w-24 h-6 text-[#9DB8C0]/55 transition-opacity duration-500 group-hover:opacity-100 opacity-65"
      fill="none"
      aria-hidden="true"
    >
      <rect x="14" y="5" width="76" height="18" stroke="currentColor" strokeWidth="0.85" strokeOpacity="0.55" />
      <circle cx="30" cy="17" r="1.6" fill="#9DB8C0" />
      <circle cx="48" cy="10" r="1.6" fill="#9DB8C0" />
      <circle cx="66" cy="16" r="1.6" fill="#9DB8C0" />
      <circle cx="80" cy="9" r="2" fill="#E5E8E6" />
      <path d="M30 17 L48 10 L66 16 L80 9" stroke="currentColor" strokeWidth="0.9" />
      <line x1="48" y1="10" x2="80" y2="9" stroke="currentColor" strokeWidth="0.7" strokeDasharray="2 2" />
      <line x1="2" y1="14" x2="114" y2="14" stroke="currentColor" strokeWidth="0.7" strokeOpacity="0.4" />
    </svg>
  );
}

export function ResearchSection() {
  return (
    <section
      id="research"
      className="relative py-24 sm:py-32 bg-[#0B1014] border-t border-[rgba(180,200,205,0.08)]"
    >
      <div className="mx-auto max-w-[1320px] px-6 sm:px-10 lg:px-14">
        <SectionHeader
          index="01 / INQUIRY"
          title="RESEARCH INTERESTS"
          subtitle={profileData.researchSubtitle}
        />

        {/* Editorial Vertical Index Rows (Strictly NO 2x2 SaaS dashboard cards) */}
        <div className="divide-y divide-[rgba(180,200,205,0.14)] border-b border-[rgba(180,200,205,0.14)]">
          {profileData.researchDirections.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.06}>
              <article className="group py-9 sm:py-11 grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-8 items-start transition-colors duration-500 hover:bg-[#11191E]/40 px-1 sm:px-3 -mx-1 sm:-mx-3">
                {/* Index Number + Minimal Line Motif */}
                <div className="md:col-span-3 flex items-center justify-between md:justify-start gap-6">
                  <span className="font-display text-sm sm:text-base tracking-[0.22em] text-[#9DB8C0] font-light">
                    {item.number}
                  </span>
                  <PillarLineMotif index={idx} />
                </div>

                {/* Direction Title */}
                <div className="md:col-span-4">
                  <h3 className="font-display text-xl sm:text-[22px] font-light tracking-[0.04em] text-[#E5E8E6] transition-transform duration-500 ease-out group-hover:translate-x-1.5">
                    {item.title}
                  </h3>
                </div>

                {/* Description & Quiet Sub-topics */}
                <div className="md:col-span-5 flex flex-col gap-3.5">
                  <p className="text-[15px] leading-relaxed text-[#929FA2] font-light group-hover:text-[#E5E8E6]/90 transition-colors duration-300">
                    {item.description}
                  </p>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
                    {item.keywords.map((kw, kIdx) => (
                      <span
                        key={kw}
                        className="text-[11.5px] tracking-[0.08em] text-[#68777C] font-light"
                      >
                        {kIdx > 0 && <span className="mr-4 text-[#68777C]/50">/</span>}
                        {kw}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
