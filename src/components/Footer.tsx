import { ArrowUpRight } from 'lucide-react';
import { profileData } from '../data/profile';

export function Footer() {
  return (
    <footer className="bg-[#0B1014] border-t border-[rgba(180,200,205,0.12)] py-14">
      <div className="mx-auto max-w-[1320px] px-6 sm:px-10 lg:px-14 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div className="space-y-2">
          <p className="font-serif italic text-xl sm:text-2xl text-[#9DB8C0] tracking-[0.02em]">
            “{profileData.closingQuote}”
          </p>
          <p className="text-[11px] tracking-[0.14em] uppercase text-[#68777C]">
            © {new Date().getFullYear()} {profileData.name} ·{' '}
            {profileData.schoolAffiliation.name}, SJTU
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-7 gap-y-3 text-xs tracking-[0.14em] uppercase text-[#929FA2]">
          <a
            href={profileData.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="editorial-link hover:text-[#E5E8E6]"
          >
            <span>GitHub</span>
            <ArrowUpRight className="w-3.5 h-3.5 stroke-[1.4] text-[#68777C]" />
          </a>

          <a
            href={profileData.links.googleScholar}
            target="_blank"
            rel="noopener noreferrer"
            className="editorial-link hover:text-[#E5E8E6]"
          >
            <span>Google Scholar</span>
            <ArrowUpRight className="w-3.5 h-3.5 stroke-[1.4] text-[#68777C]" />
          </a>

          <a
            href={profileData.links.email}
            className="editorial-link lowercase tracking-[0.04em] text-[#929FA2] hover:text-[#E5E8E6]"
          >
            <span>{profileData.links.emailAddress}</span>
          </a>

          {profileData.links.cvPath && (
            <a
              href={profileData.links.cvPath}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-link text-[#9DB8C0] hover:text-[#E5E8E6]"
            >
              <span>CV</span>
              <ArrowUpRight className="w-3.5 h-3.5 stroke-[1.4]" />
            </a>
          )}
        </div>
      </div>
    </footer>
  );
}
