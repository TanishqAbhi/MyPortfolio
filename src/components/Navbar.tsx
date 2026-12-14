import { useEffect, useState } from 'react';
import { FileText, Menu, X } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { GitHubIcon, LeetCodeIcon, LinkedInIcon } from './Icons';

interface NavbarProps {
  activeSection: string;
  onOpenResume: () => void;
}

const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'resume', label: 'Resume', isAction: true },
  { id: 'contact', label: 'Contact' },
] as const;

export function Navbar({ activeSection, onOpenResume }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleSectionNav = (id: string) => {
    setMobileMenuOpen(false);
    if (id === 'resume') {
      onOpenResume();
      return;
    }
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'border-b border-white/[0.08] bg-[#080808]/80 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.45)]'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
        {/* Left: Brand Mark TS + TANISHQ. */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleSectionNav('home');
          }}
          className="group flex items-center gap-3 focus:outline-none"
          aria-label="Tanishq Abhilash Shastri Home"
        >
          <span className="relative flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-[#111111] font-display text-sm font-bold tracking-tight text-white transition-all duration-300 group-hover:border-[#E11D48]/60 group-hover:shadow-[0_0_18px_rgba(225,29,72,0.28)]">
            {PERSONAL_INFO.brandMark}
            <span className="absolute -top-0.5 -right-0.5 h-2 w-2 rounded-full bg-[#E11D48]" />
          </span>
          <span className="font-display text-base font-bold tracking-[0.14em] text-white transition-colors group-hover:text-white/90">
            {PERSONAL_INFO.brandName}
          </span>
        </a>

        {/* Center: Desktop Navigation Links */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary Navigation">
          {NAV_LINKS.map((item) => {
            const isActive = activeSection === item.id;
            if ('isAction' in item && item.isAction) {
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={onOpenResume}
                  className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-medium text-[#A1A1AA] transition-colors duration-200 hover:bg-white/[0.05] hover:text-white cursor-pointer"
                >
                  <FileText className="h-3.5 w-3.5 text-[#E11D48]" />
                  {item.label}
                </button>
              );
            }
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleSectionNav(item.id);
                }}
                className={`relative rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors duration-200 ${
                  isActive
                    ? 'text-white bg-white/[0.07]'
                    : 'text-[#A1A1AA] hover:text-white hover:bg-white/[0.04]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute bottom-0.5 left-1/2 h-0.5 w-4 -translate-x-1/2 rounded-full bg-[#E11D48]" />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right: Social Icons + Contact CTA */}
        <div className="hidden items-center gap-2 lg:flex">
          <a
            href={PERSONAL_INFO.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Profile"
            title="GitHub"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.02] text-[#A1A1AA] transition-all duration-200 hover:border-white/20 hover:bg-white/[0.06] hover:text-white"
          >
            <GitHubIcon className="h-4 w-4" />
          </a>
          <a
            href={PERSONAL_INFO.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn Profile"
            title="LinkedIn"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.02] text-[#A1A1AA] transition-all duration-200 hover:border-white/20 hover:bg-white/[0.06] hover:text-white"
          >
            <LinkedInIcon className="h-4 w-4" />
          </a>
          <a
            href={PERSONAL_INFO.socials.leetcode}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LeetCode Profile"
            title="LeetCode"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.02] text-[#A1A1AA] transition-all duration-200 hover:border-white/20 hover:bg-white/[0.06] hover:text-white"
          >
            <LeetCodeIcon className="h-4 w-4" />
          </a>

          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleSectionNav('contact');
            }}
            className="ml-2 inline-flex items-center justify-center rounded-lg bg-[#E11D48] px-4 py-2 text-sm font-medium text-white shadow-[0_4px_18px_rgba(225,29,72,0.28)] transition-all duration-200 hover:bg-[#BE123C] hover:shadow-[0_6px_22px_rgba(225,29,72,0.42)]"
          >
            Contact
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#111111] text-white transition-colors hover:border-white/20 lg:hidden cursor-pointer"
          aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-white/[0.08] bg-[#080808]/95 px-5 py-6 backdrop-blur-2xl lg:hidden">
          <nav className="flex flex-col gap-1.5" aria-label="Mobile Navigation">
            {NAV_LINKS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSectionNav(item.id)}
                  className={`flex items-center justify-between rounded-xl px-4 py-3 text-left text-sm font-medium transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#E11D48]/15 text-white border border-[#E11D48]/30'
                      : 'text-[#A1A1AA] hover:bg-white/[0.05] hover:text-white'
                  }`}
                >
                  <span>{item.label}</span>
                  {item.id === 'resume' && <FileText className="h-4 w-4 text-[#E11D48]" />}
                </button>
              );
            })}
          </nav>

          <div className="mt-6 flex items-center justify-between border-t border-white/[0.08] pt-5">
            <div className="flex items-center gap-2.5">
              <a
                href={PERSONAL_INFO.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#111111] text-[#A1A1AA] hover:text-white"
              >
                <GitHubIcon className="h-4 w-4" />
              </a>
              <a
                href={PERSONAL_INFO.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#111111] text-[#A1A1AA] hover:text-white"
              >
                <LinkedInIcon className="h-4 w-4" />
              </a>
              <a
                href={PERSONAL_INFO.socials.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LeetCode"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#111111] text-[#A1A1AA] hover:text-white"
              >
                <LeetCodeIcon className="h-4 w-4" />
              </a>
            </div>

            <button
              type="button"
              onClick={() => handleSectionNav('contact')}
              className="rounded-lg bg-[#E11D48] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#BE123C] cursor-pointer"
            >
              Contact Me
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
