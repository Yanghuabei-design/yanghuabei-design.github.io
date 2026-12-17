import { ArrowUpRight, Newspaper, Trophy } from 'lucide-react';
import { SectionHeader } from '../components/SectionHeader';
import { Reveal } from '../components/Reveal';
import { projectsData } from '../data/projects';

export function ProjectsSection() {
  return (
    <section
      id="projects"
      className="relative py-24 sm:py-32 bg-[#0B1014] border-t border-[rgba(180,200,205,0.12)]"
    >
      <div className="mx-auto max-w-[1320px] px-6 sm:px-10 lg:px-14">
        <SectionHeader
          index="03 / SYSTEMS & COMPETITIONS"
          title="SELECTED PROJECTS"
        />

        <div className="divide-y divide-[rgba(180,200,205,0.14)] border-b border-[rgba(180,200,205,0.14)]">
          {projectsData.map((project, idx) => (
            <Reveal key={project.id} delay={idx * 0.06}>
              <article className="group py-10 sm:py-12 first:pt-2 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
                {/* Left Column (4/12 ≈ 33%): Compact Official RELAY Emblem Thumbnail */}
                {project.logoImage && (
                  <div className="lg:col-span-4">
                    <div className="relative w-full max-w-[380px] mx-auto lg:max-w-none overflow-hidden bg-[#0E151A] border border-[rgba(180,200,205,0.14)] transition-colors duration-500 group-hover:border-[#9DB8C0]/35">
                      <img
                        src={project.logoImage}
                        alt={project.logoAlt || `${project.name} Logo`}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-auto object-contain transition-transform duration-700 ease-out group-hover:scale-[1.018] select-none"
                      />
                    </div>
                  </div>
                )}

                {/* Right Column (8/12 ≈ 67%): Structured Project Hierarchy */}
                <div
                  className={`${
                    project.logoImage ? 'lg:col-span-8' : 'lg:col-span-12'
                  } flex flex-col gap-3`}
                >
                  {/* Top Metadata Row: Index · Date · Affiliation · Advisor */}
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-light text-[#929FA2]">
                    <span className="font-display text-[11px] tracking-[0.22em] text-[#9DB8C0]">
                      {project.indexLabel}
                    </span>
                    <span className="h-[1px] w-4 bg-[rgba(180,200,205,0.24)]" />
                    <span className="font-display text-[11.5px] tracking-[0.12em] uppercase text-[#929FA2]">
                      {project.date}
                    </span>
                    <span className="text-[#68777C]">·</span>
                    <span>{project.affiliation}</span>
                    {project.advisor && (
                      <>
                        <span className="text-[#68777C]">·</span>
                        <span className="text-[#929FA2]/90">
                          Advisor: {project.advisor}
                        </span>
                      </>
                    )}
                  </div>

                  {/* Prominent Project Name & Subtitle */}
                  <div className="space-y-1">
                    <h3 className="font-display text-2xl sm:text-[27px] font-light tracking-[0.14em] text-[#E5E8E6] leading-tight">
                      {project.name}
                    </h3>
                    <p className="font-display text-[14.5px] sm:text-[16px] font-light text-[#9DB8C0] leading-snug tracking-[0.01em]">
                      {project.subtitle}
                    </p>
                  </div>

                  {/* Muted Gold Award Highlight with Refined Small Trophy Icon */}
                  {project.award && (
                    <div className="my-0.5 inline-flex items-start sm:items-center gap-2.5 py-1.5 px-3 bg-[#C8B27A]/[0.055] border-l-2 border-[#C8B27A]/65 w-fit">
                      <Trophy
                        aria-hidden="true"
                        className="w-3.5 h-3.5 mt-0.5 sm:mt-0 shrink-0 stroke-[1.55] text-[#C8B27A]"
                      />
                      <span className="text-[13px] sm:text-[13.5px] leading-snug text-[#C8B27A] font-normal tracking-[0.01em]">
                        {project.award}
                      </span>
                    </div>
                  )}

                  {/* Concise Academic Description */}
                  <p className="text-[13.5px] sm:text-sm leading-[1.74] text-[#929FA2]/92 font-light max-w-3xl">
                    {project.description}
                  </p>

                  {/* Bottom Footer: Tags & External News Action */}
                  <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex flex-wrap items-center gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[10.5px] tracking-[0.1em] uppercase text-[#929FA2]/85 border border-[rgba(180,200,205,0.14)] px-2.5 py-0.5"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {(project.newsUrl ||
                      project.projectUrl ||
                      project.paperUrl ||
                      project.codeUrl) && (
                      <div className="flex flex-wrap items-center gap-5">
                        {project.newsUrl && (
                          <a
                            href={project.newsUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="editorial-link text-xs font-display tracking-[0.16em] uppercase text-[#9DB8C0] hover:text-[#E5E8E6]"
                          >
                            <Newspaper className="w-3.5 h-3.5 stroke-[1.45]" />
                            <span>News</span>
                            <ArrowUpRight className="w-3.5 h-3.5 stroke-[1.4]" />
                          </a>
                        )}

                        {project.projectUrl && (
                          <a
                            href={project.projectUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="editorial-link text-xs font-display tracking-[0.16em] uppercase text-[#9DB8C0] hover:text-[#E5E8E6]"
                          >
                            <span>Project</span>
                            <ArrowUpRight className="w-3.5 h-3.5 stroke-[1.4]" />
                          </a>
                        )}

                        {project.paperUrl && (
                          <a
                            href={project.paperUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="editorial-link text-xs font-display tracking-[0.16em] uppercase text-[#9DB8C0] hover:text-[#E5E8E6]"
                          >
                            <span>Paper</span>
                            <ArrowUpRight className="w-3.5 h-3.5 stroke-[1.4]" />
                          </a>
                        )}

                        {project.codeUrl && (
                          <a
                            href={project.codeUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="editorial-link text-xs font-display tracking-[0.16em] uppercase text-[#9DB8C0] hover:text-[#E5E8E6]"
                          >
                            <span>Code</span>
                            <ArrowUpRight className="w-3.5 h-3.5 stroke-[1.4]" />
                          </a>
                        )}
                      </div>
                    )}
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
