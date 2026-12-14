import { ArrowUpRight, ExternalLink, Layers } from 'lucide-react';
import { PERSONAL_INFO, PROJECTS } from '../data/portfolioData';
import { GitHubIcon } from './Icons';
import { SectionHeader } from './SectionHeader';

export function ProjectsSection() {
  return (
    <section
      id="projects"
      className="relative z-10 border-t border-white/[0.06] bg-[#111111]/45 py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeader
            index="03"
            heading="SELECTED WORK"
            subtitle="Production applications & full-stack engineering."
          />

          <a
            href={PERSONAL_INFO.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="mb-14 inline-flex items-center gap-2 self-start rounded-xl border border-white/10 bg-[#171717] px-4 py-2.5 text-xs font-medium text-white transition-all duration-200 hover:border-[#E11D48]/50 hover:bg-[#1f1f1f] sm:self-end"
          >
            <GitHubIcon className="h-4 w-4 text-[#A1A1AA]" />
            <span>More on GitHub</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#E11D48]" />
          </a>
        </div>

        <div className="space-y-6">
          {PROJECTS.map((project) => (
            <article
              key={project.id}
              className="card-surface group relative overflow-hidden rounded-2xl p-6 sm:p-8 lg:p-10"
            >
              {/* Subtle top-right accent gradient on hover */}
              <div
                className="pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full bg-[#E11D48]/0 blur-3xl transition-all duration-500 group-hover:bg-[#E11D48]/10"
                aria-hidden="true"
              />

              <div className="relative grid gap-8 lg:grid-cols-12 lg:items-start">
                {/* Left Column: Title, Summary, Actions */}
                <div className="lg:col-span-5">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs font-semibold tracking-widest text-[#E11D48]">
                      PROJECT {project.index}
                    </span>
                    <span className="h-px w-6 bg-white/15" />
                    <span className="font-mono text-xs text-[#A1A1AA]">{project.category}</span>
                  </div>

                  <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                    {project.title}
                  </h3>

                  <p className="mt-4 text-sm leading-relaxed text-[#A1A1AA] sm:text-[15px]">
                    {project.summary}
                  </p>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-[#E11D48] px-4 py-2.5 text-xs font-semibold text-white shadow-[0_4px_18px_rgba(225,29,72,0.25)] transition-all duration-200 hover:bg-[#BE123C]"
                    >
                      <span>View Live Project</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#0c0c0c] px-4 py-2.5 text-xs font-semibold text-white transition-all duration-200 hover:border-white/30 hover:bg-[#1a1a1a]"
                    >
                      <GitHubIcon className="h-3.5 w-3.5 text-[#A1A1AA]" />
                      <span>GitHub Repository</span>
                    </a>
                  </div>
                </div>

                {/* Right Column: Engineering Highlights & Tech Stack */}
                <div className="lg:col-span-7 lg:border-l lg:border-white/[0.07] lg:pl-8">
                  <div className="mb-3 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#A1A1AA]">
                    <Layers className="h-3.5 w-3.5 text-[#E11D48]" />
                    <span>Engineering Highlights</span>
                  </div>

                  <ul className="space-y-3 text-sm leading-relaxed text-[#A1A1AA]">
                    {project.highlights.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#E11D48]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 border-t border-white/[0.07] pt-5">
                    <p className="mb-3 font-mono text-[11px] uppercase tracking-wider text-[#A1A1AA]">
                      Technologies Used
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-white/[0.08] bg-[#080808] px-3 py-1 font-mono text-xs text-white/90"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
