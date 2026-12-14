import { useState } from 'react';
import { ArrowRight, Download, Eye, Mail, MapPin } from 'lucide-react';
import { HERO_COPY, PERSONAL_INFO } from '../data/portfolioData';
import { GitHubIcon, LeetCodeIcon, LinkedInIcon } from './Icons';

interface HeroSectionProps {
  onOpenResume: () => void;
}

export function HeroSection({ onOpenResume }: HeroSectionProps) {
  const [imageMissing, setImageMissing] = useState(false);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative z-10 flex min-h-screen items-center pt-28 pb-20 sm:pt-32 lg:pt-28"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
          {/* Left Column */}
          <div className="order-2 lg:order-1 lg:col-span-7">
            {/* Eyebrow */}
            <div className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-white/[0.08] bg-[#111111]/80 px-3.5 py-1.5 backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-[#E11D48] shadow-[0_0_10px_#E11D48]" />
              <span className="font-mono text-xs font-medium tracking-[0.22em] text-[#A1A1AA]">
                {HERO_COPY.eyebrow}
              </span>
            </div>

            {/* Primary Name Heading */}
            <h1 className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.5rem] lg:leading-[1.06]">
              {HERO_COPY.name}
            </h1>

            {/* Role Tagline */}
            <p className="mt-3 font-mono text-xs tracking-wide text-[#A1A1AA] sm:text-sm">
              {PERSONAL_INFO.title}
            </p>

            {/* Professional Headline */}
            <h2 className="mt-6 font-display text-2xl font-semibold tracking-tight text-white/95 sm:text-3xl">
              Building{' '}
              <span className="bg-gradient-to-r from-white via-white to-[#E11D48] bg-clip-text text-transparent">
                Intelligent Digital Experiences.
              </span>
            </h2>

            {/* Supporting Description */}
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
              {HERO_COPY.description}
            </p>

            {/* Three Primary Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => scrollToSection('projects')}
                className="group inline-flex items-center gap-2 rounded-xl bg-[#E11D48] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_8px_28px_rgba(225,29,72,0.3)] transition-all duration-200 hover:bg-[#BE123C] hover:shadow-[0_12px_34px_rgba(225,29,72,0.45)] cursor-pointer"
              >
                <span>Explore My Work</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </button>

              <a
                href={PERSONAL_INFO.resumePath}
                download="Tanishq_Abhilash_Shastri_Resume.pdf"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#171717] px-5 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:border-[#E11D48]/50 hover:bg-[#1f1f1f]"
              >
                <Download className="h-4 w-4 text-[#E11D48]" />
                <span>Download Resume</span>
              </a>

              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-5 py-3.5 text-sm font-semibold text-white/90 transition-all duration-200 hover:border-white/25 hover:bg-white/[0.07] hover:text-white cursor-pointer"
              >
                <Mail className="h-4 w-4 text-[#A1A1AA]" />
                <span>Contact Me</span>
              </button>
            </div>

            {/* Social Links & Quick Resume Preview */}
            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/[0.08] pt-6">
              <div className="flex items-center gap-3">
                <a
                  href={PERSONAL_INFO.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/[0.08] bg-[#111111] px-3.5 py-2 text-xs font-medium text-[#A1A1AA] transition-all duration-200 hover:border-[#E11D48]/40 hover:text-white"
                >
                  <GitHubIcon className="h-4 w-4" />
                  <span>GitHub</span>
                </a>
                <a
                  href={PERSONAL_INFO.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/[0.08] bg-[#111111] px-3.5 py-2 text-xs font-medium text-[#A1A1AA] transition-all duration-200 hover:border-[#E11D48]/40 hover:text-white"
                >
                  <LinkedInIcon className="h-4 w-4" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={PERSONAL_INFO.socials.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/[0.08] bg-[#111111] px-3.5 py-2 text-xs font-medium text-[#A1A1AA] transition-all duration-200 hover:border-[#E11D48]/40 hover:text-white"
                >
                  <LeetCodeIcon className="h-4 w-4" />
                  <span>LeetCode</span>
                </a>
              </div>

              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#A1A1AA] underline-offset-4 transition-colors hover:text-white hover:underline cursor-pointer"
              >
                <Eye className="h-3.5 w-3.5 text-[#E11D48]" />
                <span>Preview Resume PDF</span>
              </button>
            </div>
          </div>

          {/* Right Column: Portrait Frame */}
          <div className="order-1 flex justify-center lg:order-2 lg:col-span-5 lg:justify-end">
            <div className="relative flex items-center justify-center">
              {/* Background Ambient Crimson Depth Glow */}
              <div
                className="absolute -inset-6 rounded-full bg-gradient-to-tr from-[#E11D48]/25 via-[#E11D48]/5 to-transparent blur-3xl"
                aria-hidden="true"
              />

              {/* Outer Architectural Orbital Ring */}
              <div
                className="absolute -inset-4 rounded-full border border-white/[0.07]"
                aria-hidden="true"
              />
              <div
                className="absolute -inset-8 hidden rounded-full border border-dashed border-white/[0.045] sm:block"
                aria-hidden="true"
              />

              {/* Main Portrait Container */}
              <div className="relative h-72 w-72 overflow-hidden rounded-full border border-[#E11D48]/40 bg-[#111111] p-2 shadow-[0_0_60px_rgba(225,29,72,0.18)] sm:h-88 sm:w-88 lg:h-[23.5rem] lg:w-[23.5rem]">
                <div className="relative h-full w-full overflow-hidden rounded-full border border-white/10 bg-[#171717]">
                  {!imageMissing ? (
                    <img
                      src={PERSONAL_INFO.profileImagePath}
                      alt="M. Tanishq Abhilash Shastri"
                      className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
                      onError={() => setImageMissing(true)}
                    />
                  ) : (
                    /* Clean temporary placeholder when /assets/tanishq-profile.png has not been uploaded yet */
                    <div className="bg-dot-matrix relative flex h-full w-full flex-col items-center justify-center px-6 text-center">
                      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#080808]/35 to-[#080808]/90" />
                      <div className="relative z-10 flex flex-col items-center">
                        <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-[#E11D48]/40 bg-[#111111]/90 font-display text-2xl font-bold tracking-tight text-white shadow-[0_0_25px_rgba(225,29,72,0.2)]">
                          {PERSONAL_INFO.brandMark}
                        </div>
                        <p className="mt-4 font-display text-sm font-semibold tracking-wide text-white">
                          {PERSONAL_INFO.fullName}
                        </p>
                        <p className="mt-1.5 rounded-full border border-white/10 bg-[#080808]/80 px-3 py-1 font-mono text-[10px] text-[#A1A1AA]">
                          Awaiting /assets/tanishq-profile.png
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Subtle crimson rim vignette */}
                  <div
                    className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-inset ring-white/10 shadow-[inset_0_-24px_45px_rgba(8,8,8,0.55)]"
                    aria-hidden="true"
                  />
                </div>
              </div>

              {/* Floating Minimal Location Pill */}
              <div className="glass-surface absolute -bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full px-4 py-1.5 shadow-xl whitespace-nowrap">
                <MapPin className="h-3.5 w-3.5 text-[#E11D48]" />
                <span className="text-xs font-medium text-white/90">{PERSONAL_INFO.location}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
