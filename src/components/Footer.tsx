import { PERSONAL_INFO } from '../data/portfolioData';
import { GitHubIcon, LeetCodeIcon, LinkedInIcon } from './Icons';

interface FooterProps {
  onOpenResume: () => void;
}

const CURRENT_YEAR = new Date().getFullYear();

export function Footer({ onOpenResume }: FooterProps) {
  return (
    <footer className="relative z-10 border-t border-white/[0.08] bg-[#080808] py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-5 sm:flex-row sm:items-center sm:px-8 lg:px-10">
        <div className="flex items-center gap-3">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-[#111111] font-display text-xs font-bold text-white">
            {PERSONAL_INFO.brandMark}
          </span>
          <div>
            <p className="text-sm font-medium text-white">{PERSONAL_INFO.fullName}</p>
            <p className="text-xs text-[#A1A1AA]">
              © {CURRENT_YEAR} · Engineered in {PERSONAL_INFO.location}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-xs text-[#A1A1AA]">
          <a href="#about" className="transition-colors hover:text-white">
            About
          </a>
          <a href="#skills" className="transition-colors hover:text-white">
            Skills
          </a>
          <a href="#projects" className="transition-colors hover:text-white">
            Projects
          </a>
          <a href="#education" className="transition-colors hover:text-white">
            Education
          </a>
          <button
            type="button"
            onClick={onOpenResume}
            className="transition-colors hover:text-white cursor-pointer"
          >
            Resume
          </button>
          <a
            href={PERSONAL_INFO.socials.existingPortfolio}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-white"
          >
            Archive Portfolio
          </a>
        </div>

        <div className="flex items-center gap-2.5">
          <a
            href={PERSONAL_INFO.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.08] bg-[#111111] text-[#A1A1AA] transition-colors hover:border-white/25 hover:text-white"
          >
            <GitHubIcon className="h-4 w-4" />
          </a>
          <a
            href={PERSONAL_INFO.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.08] bg-[#111111] text-[#A1A1AA] transition-colors hover:border-white/25 hover:text-white"
          >
            <LinkedInIcon className="h-4 w-4" />
          </a>
          <a
            href={PERSONAL_INFO.socials.leetcode}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LeetCode"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.08] bg-[#111111] text-[#A1A1AA] transition-colors hover:border-white/25 hover:text-white"
          >
            <LeetCodeIcon className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
