import { BrainCircuit, Compass, Cpu, Sparkles } from 'lucide-react';
import { ABOUT_COPY, PERSONAL_INFO } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

const PILLAR_ICONS = [Cpu, BrainCircuit, Compass, Sparkles];

export function AboutSection() {
  return (
    <section id="about" className="relative z-10 border-t border-white/[0.06] bg-[#111111]/45 py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeader
          index="01"
          heading={ABOUT_COPY.heading}
          subtitle={ABOUT_COPY.subtitle}
        />

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Narrative Summary */}
          <div className="lg:col-span-6">
            <div className="card-surface rounded-2xl p-7 sm:p-9">
              <div className="mb-6 flex items-center justify-between border-b border-white/[0.08] pb-5">
                <div>
                  <p className="font-mono text-xs tracking-widest text-[#E11D48] uppercase">
                    Professional Overview
                  </p>
                  <p className="mt-1 font-display text-lg font-semibold text-white">
                    {PERSONAL_INFO.fullName}
                  </p>
                </div>
                <span className="rounded-full border border-white/10 bg-[#080808] px-3 py-1 font-mono text-[11px] text-[#A1A1AA]">
                  ECE · Full Stack · AI
                </span>
              </div>

              <div className="space-y-5 text-[15px] leading-relaxed text-[#A1A1AA] sm:text-base">
                {ABOUT_COPY.paragraphs.map((paragraph, index) => (
                  <p key={index} className={index === 0 ? 'text-white/90' : undefined}>
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="mt-8 grid grid-cols-2 gap-4 border-t border-white/[0.08] pt-6 sm:grid-cols-3">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#A1A1AA]">
                    Base
                  </p>
                  <p className="mt-1 text-sm font-medium text-white">Hyderabad, India</p>
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#A1A1AA]">
                    Degree
                  </p>
                  <p className="mt-1 text-sm font-medium text-white">B.Tech ECE (2026)</p>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#A1A1AA]">
                    Focus
                  </p>
                  <p className="mt-1 text-sm font-medium text-white">Full Stack & GenAI</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Engineering Pillars Bento */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
            {ABOUT_COPY.pillars.map((pillar, idx) => {
              const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
              return (
                <div
                  key={pillar.title}
                  className="card-surface group flex flex-col justify-between rounded-2xl p-6"
                >
                  <div>
                    <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-[#080808] text-[#E11D48] transition-colors duration-300 group-hover:border-[#E11D48]/40 group-hover:bg-[#E11D48]/10">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-display text-lg font-semibold text-white">
                      {pillar.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
                      {pillar.detail}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center gap-2 font-mono text-[11px] text-[#A1A1AA]/70">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#E11D48]/75" />
                    <span>0{idx + 1}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
