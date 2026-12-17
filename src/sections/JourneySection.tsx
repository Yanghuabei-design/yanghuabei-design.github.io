import { SectionHeader } from '../components/SectionHeader';
import { Reveal } from '../components/Reveal';
import { journeyData } from '../data/journey';

export function JourneySection() {
  return (
    <section
      id="journey"
      className="relative py-24 sm:py-32 bg-[#11191E]/50 border-t border-[rgba(180,200,205,0.12)]"
    >
      <div className="mx-auto max-w-[1320px] px-6 sm:px-10 lg:px-14">
        <SectionHeader
          index="04 / CHRONOLOGY"
          title="RESEARCH JOURNEY"
          subtitle="Key academic milestones across education, research training, submissions, and competitions."
        />

        <div className="relative">
          {/* Vertical hairline timeline spine */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute left-[240px] lg:left-[300px] top-2 bottom-2 w-[1px] bg-gradient-to-b from-[#9DB8C0]/45 via-[rgba(180,200,205,0.16)] to-transparent"
          />

          <div className="space-y-12 md:space-y-16">
            {journeyData.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 0.06}>
                <div className="group relative grid grid-cols-1 md:grid-cols-[240px_1fr] lg:grid-cols-[300px_1fr] gap-4 md:gap-12 lg:gap-16 items-baseline">
                  {/* Left: Large Typographic Year & Period */}
                  <div className="md:pr-10 md:text-right flex md:flex-col items-baseline md:items-end justify-between md:justify-start gap-2">
                    <span className="font-display text-2xl sm:text-3xl font-light tracking-[0.08em] text-[#E5E8E6] group-hover:text-[#9DB8C0] transition-colors duration-300">
                      {item.year}
                    </span>
                    {item.periodDetail && (
                      <span className="text-[11.5px] tracking-[0.12em] uppercase text-[#68777C] font-light">
                        {item.periodDetail}
                      </span>
                    )}
                  </div>

                  {/* Spine Node Dot */}
                  <span
                    aria-hidden="true"
                    className="hidden md:block absolute left-[237px] lg:left-[297px] top-3 w-[7px] h-[7px] rounded-full bg-[#0B1014] border border-[#9DB8C0]/75 group-hover:bg-[#9DB8C0] transition-colors duration-300"
                  />

                  {/* Right: Concise Editorial Event Entry */}
                  <div className="pb-10 md:pb-12 border-b border-[rgba(180,200,205,0.1)]">
                    <div className="flex flex-wrap items-center gap-3 mb-2">
                      <span className="font-display text-[10.5px] tracking-[0.2em] uppercase text-[#9DB8C0]">
                        {item.category}
                      </span>
                      {item.organization && (
                        <>
                          <span className="text-[#68777C]">·</span>
                          <span className="text-xs tracking-[0.06em] text-[#929FA2]">
                            {item.organization}
                          </span>
                        </>
                      )}
                    </div>

                    <h3 className="font-display text-lg sm:text-xl font-light text-[#E5E8E6] tracking-[0.02em]">
                      {item.title}
                    </h3>

                    <p className="mt-2.5 text-sm sm:text-[14.5px] leading-relaxed text-[#929FA2] font-light max-w-2xl">
                      {item.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
