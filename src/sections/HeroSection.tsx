import { useRef } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import { ArrowDown, ArrowUpRight, FileText, Mail } from 'lucide-react';
import { profileData } from '../data/profile';

const CINEMATIC_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function HeroSection() {
  const containerRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  // Subtle vertical parallax on desktop portrait only
  const portraitY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? ['0%', '0%'] : ['0%', '6%']
  );

  const scrollToResearch = () => {
    const el = document.getElementById('research');
    if (!el) return;
    window.scrollTo({
      top: el.getBoundingClientRect().top + window.scrollY - 72,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative min-h-screen lg:h-screen lg:max-h-[1080px] w-full bg-[#0B1014] overflow-hidden flex flex-col justify-between"
    >
      {/* Main Desktop Hybrid Grid & Mobile Re-composition */}
      <div className="mx-auto w-full max-w-[1440px] flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-12 items-stretch">
        {/* Left ~56% (7 of 12 cols): Cinematic Portrait */}
        <div className="relative lg:col-span-7 min-h-[58vh] sm:min-h-[64vh] lg:min-h-0 lg:h-full overflow-hidden flex items-center">
          <motion.div
            style={{ y: portraitY }}
            initial={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 0, scale: 1.025 }
            }
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.4, ease: CINEMATIC_EASE }}
            className="relative w-full h-full min-h-[58vh] sm:min-h-[64vh] lg:min-h-0"
          >
            <picture>
              <source
                media="(min-width: 1024px)"
                srcSet={profileData.portraitWide}
              />
              <img
                src={profileData.portraitVertical}
                alt="Zhuohan Bao — Artistic Portrait"
                fetchPriority="high"
                decoding="async"
                className="w-full h-full object-cover object-[36%_38%] lg:object-[22%_center] select-none"
              />
            </picture>

            {/* Seamless atmospheric feathering into #0B1014 darkroom canvas */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 hidden lg:block w-44 xl:w-64 bg-gradient-to-l from-[#0B1014] via-[#0B1014]/72 to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#0B1014]/65 to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-36 lg:h-44 bg-gradient-to-t from-[#0B1014] via-[#0B1014]/70 to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 hidden xl:block w-20 bg-gradient-to-r from-[#0B1014]/60 to-transparent"
            />
          </motion.div>
        </div>

        {/* Right ~44% (5 of 12 cols): Editorial Identity & Negative Space */}
        <div className="relative z-10 lg:col-span-5 flex flex-col justify-center px-6 sm:px-10 lg:pl-4 lg:pr-12 pt-6 pb-16 lg:py-20">
          <div className="max-w-xl">
            {/* Warm conversational lead-in directly preceding ZHUOHAN BAO */}
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.18, ease: CINEMATIC_EASE }}
              className="flex items-center gap-3.5 mb-4"
            >
              <span className="h-[1px] w-7 bg-[#9DB8C0]/60" />
              <span className="font-display text-xs sm:text-[13px] tracking-[0.14em] text-[#929FA2] font-light">
                {profileData.greetingLine}
              </span>
            </motion.div>

            {/* Name: Commanding large editorial display scale, light weight, generous tracking */}
            <motion.h1
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.95, delay: 0.3, ease: CINEMATIC_EASE }}
              className="font-display text-4xl sm:text-5xl lg:text-[46px] xl:text-[54px] 2xl:text-[58px] font-light tracking-[0.17em] text-[#E5E8E6] leading-[1.12] sm:whitespace-nowrap"
            >
              {profileData.displayNameUpper}
            </motion.h1>

            {/* Personal research motto */}
            <motion.p
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.44, ease: CINEMATIC_EASE }}
              className="mt-3.5 font-serif italic text-xl sm:text-[23px] text-[#9DB8C0] font-normal tracking-[0.02em]"
            >
              {profileData.tagline}
            </motion.p>

            {/* Hairline light-streak divider */}
            <motion.div
              initial={
                prefersReducedMotion
                  ? { opacity: 1, scaleX: 1 }
                  : { opacity: 0, scaleX: 0.2 }
              }
              animate={{ opacity: 1, scaleX: 1 }}
              transition={{ duration: 1.0, delay: 0.54, ease: CINEMATIC_EASE }}
              style={{ transformOrigin: 'left' }}
              className="my-6 h-[1px] w-full bg-gradient-to-r from-[#9DB8C0]/45 via-[rgba(180,200,205,0.16)] to-transparent"
            />

            {/* Role, Clickable Institutional Links with White Vector Logos, and Concise Bio */}
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.62, ease: CINEMATIC_EASE }}
              className="space-y-2.5"
            >
              <p className="text-sm sm:text-[15px] tracking-[0.08em] text-[#E5E8E6]/92 font-light">
                {profileData.roleLine}
              </p>

              <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[13px] sm:text-[13.5px] tracking-[0.02em] text-[#929FA2] font-light">
                <a
                  href={profileData.schoolAffiliation.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link group/sai inline-flex items-center gap-1.5 text-[#929FA2] hover:text-[#E5E8E6] whitespace-nowrap"
                >
                  <span>{profileData.schoolAffiliation.name}</span>
                  <img
                    src={profileData.schoolAffiliation.logoPath}
                    alt={profileData.schoolAffiliation.logoAlt}
                    className="h-[10.5px] sm:h-[11.5px] w-auto opacity-75 group-hover/sai:opacity-100 transition-opacity duration-300 select-none"
                  />
                </a>

                <span
                  aria-hidden="true"
                  className="hidden sm:inline-block h-3 w-[1px] bg-[rgba(180,200,205,0.24)]"
                />

                <a
                  href={profileData.universityAffiliation.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link group/sjtu inline-flex items-center gap-1.5 text-[#929FA2] hover:text-[#E5E8E6] whitespace-nowrap"
                >
                  <span>{profileData.universityAffiliation.name}</span>
                  <img
                    src={profileData.universityAffiliation.logoPath}
                    alt={profileData.universityAffiliation.logoAlt}
                    className="h-[15px] sm:h-[16px] w-[15px] sm:w-[16px] object-contain opacity-80 group-hover/sjtu:opacity-100 transition-opacity duration-300 select-none"
                  />
                </a>
              </div>

              {/* Concise Self-Introduction integrated directly into Hero */}
              <p className="pt-2 text-[13.5px] sm:text-[14px] leading-[1.74] text-[#929FA2]/88 font-light max-w-[520px]">
                {profileData.shortBio}
              </p>
            </motion.div>

            {/* Research Focus Inline List */}
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.74, ease: CINEMATIC_EASE }}
              className="mt-5 pt-4 border-t border-[rgba(180,200,205,0.08)]"
            >
              <span className="block font-display text-[10.5px] tracking-[0.2em] uppercase text-[#68777C] mb-2">
                Interested in
              </span>
              <p className="text-[13.5px] sm:text-sm leading-relaxed text-[#929FA2] font-light">
                {profileData.interestSummary.map((topic, index) => (
                  <span key={topic}>
                    {index > 0 && (
                      <span className="mx-2 text-[#68777C]" aria-hidden="true">
                        ·
                      </span>
                    )}
                    <span className="inline-block whitespace-nowrap text-[#929FA2] hover:text-[#E5E8E6] transition-colors duration-300">
                      {topic}
                    </span>
                  </span>
                ))}
              </p>
            </motion.div>

            {/* Bottom Links: GitHub / Google Scholar / Email / Download CV */}
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.88, ease: CINEMATIC_EASE }}
              className="mt-8 pt-5 border-t border-[rgba(180,200,205,0.12)] flex flex-wrap items-center gap-x-7 gap-y-3.5"
            >
              <a
                href={profileData.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link text-xs tracking-[0.16em] uppercase text-[#929FA2] hover:text-[#E5E8E6]"
              >
                <span>GitHub</span>
                <ArrowUpRight className="w-3.5 h-3.5 stroke-[1.4] text-[#68777C]" />
              </a>

              <a
                href={profileData.links.googleScholar}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link text-xs tracking-[0.16em] uppercase text-[#929FA2] hover:text-[#E5E8E6]"
              >
                <span>Google Scholar</span>
                <ArrowUpRight className="w-3.5 h-3.5 stroke-[1.4] text-[#68777C]" />
              </a>

              <a
                href={profileData.links.email}
                title={profileData.links.emailAddress}
                className="editorial-link text-xs tracking-[0.16em] uppercase text-[#929FA2] hover:text-[#E5E8E6]"
              >
                <Mail className="w-3.5 h-3.5 stroke-[1.4] text-[#68777C]" />
                <span>Email</span>
              </a>

              {profileData.links.cvPath && (
                <a
                  href={profileData.links.cvPath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link text-xs tracking-[0.16em] uppercase text-[#9DB8C0] hover:text-[#E5E8E6]"
                >
                  <FileText className="w-3.5 h-3.5 stroke-[1.4]" />
                  <span>Download CV</span>
                </a>
              )}
            </motion.div>
          </div>
        </div>
      </div>

      {/* Subtle Scroll Cue & Seamless Transition Line */}
      <div className="pointer-events-none absolute inset-x-0 bottom-5 z-20 hidden lg:block">
        <div className="mx-auto w-full max-w-[1320px] px-6 sm:px-10 lg:px-14 flex items-center justify-between">
          <span className="font-display text-[10px] tracking-[0.24em] uppercase text-[#68777C]/90">
            {profileData.corePhilosophy}
          </span>
          <button
            type="button"
            onClick={scrollToResearch}
            className="pointer-events-auto group flex items-center gap-2 text-[10px] font-display tracking-[0.24em] uppercase text-[#68777C] hover:text-[#9DB8C0] transition-colors cursor-pointer"
          >
            <span>Scroll</span>
            <ArrowDown className="w-3 h-3 stroke-[1.4] transition-transform duration-300 group-hover:translate-y-0.5" />
          </button>
        </div>
      </div>
    </section>
  );
}
