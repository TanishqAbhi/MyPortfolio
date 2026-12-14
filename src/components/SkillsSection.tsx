import { useState } from 'react';
import {
  Bot,
  Cloud,
  Code2,
  Database,
  Layout,
  Server,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { SKILL_CATEGORIES, type SkillCategory } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

const CATEGORY_ICONS: Record<string, typeof Code2> = {
  languages: Code2,
  frontend: Layout,
  backend: Server,
  genai: Sparkles,
  agents: Bot,
  databases: Database,
  cloud: Cloud,
  tools: Wrench,
};

const FILTERS: { id: 'all' | SkillCategory['group']; label: string }[] = [
  { id: 'all', label: 'All Capabilities' },
  { id: 'languages', label: 'Languages & Core' },
  { id: 'fullstack', label: 'Full Stack Web' },
  { id: 'ai', label: 'AI & Agents' },
  { id: 'cloud', label: 'Data & Cloud' },
];

export function SkillsSection() {
  const [activeFilter, setActiveFilter] = useState<'all' | SkillCategory['group']>('all');

  const visibleCategories =
    activeFilter === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.group === activeFilter);

  return (
    <section id="skills" className="relative z-10 border-t border-white/[0.06] py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            index="02"
            heading="TECHNICAL EXPERTISE"
            subtitle="Technologies and tools I use to build digital solutions."
          />

          {/* Interactive Category Filter */}
          <div
            className="mb-10 flex flex-wrap gap-2 lg:mb-14"
            role="tablist"
            aria-label="Filter technical skills"
          >
            {FILTERS.map((filter) => {
              const selected = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-all duration-200 cursor-pointer ${
                    selected
                      ? 'bg-[#E11D48] text-white shadow-[0_4px_16px_rgba(225,29,72,0.35)]'
                      : 'border border-white/10 bg-[#111111] text-[#A1A1AA] hover:border-white/20 hover:text-white'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Skills Grid */}
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {visibleCategories.map((category) => {
            const Icon = CATEGORY_ICONS[category.id] ?? Code2;
            const isWide = category.id === 'tools' && activeFilter === 'all';
            return (
              <div
                key={category.id}
                className={`card-surface group rounded-2xl p-6 sm:p-7 ${
                  isWide ? 'md:col-span-2 xl:col-span-2' : ''
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#080808] text-[#E11D48] transition-colors duration-300 group-hover:border-[#E11D48]/40 group-hover:bg-[#E11D48]/10">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <span className="font-mono text-[11px] font-semibold tracking-wider text-[#E11D48]">
                        {category.code}.
                      </span>
                      <h3 className="font-display text-lg font-semibold text-white">
                        {category.title}
                      </h3>
                    </div>
                  </div>
                </div>

                <p className="mt-3.5 text-sm leading-relaxed text-[#A1A1AA]">
                  {category.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-white/[0.08] bg-[#0c0c0c] px-3 py-1.5 text-xs font-medium text-white/90 transition-colors duration-200 group-hover:border-white/15 hover:border-[#E11D48]/50 hover:text-white"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
