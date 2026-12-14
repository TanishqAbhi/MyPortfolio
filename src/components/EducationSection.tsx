import { Award, Calendar, GraduationCap, MapPin } from 'lucide-react';
import { ACHIEVEMENT, EDUCATION } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

export function EducationSection() {
  return (
    <section id="education" className="relative z-10 border-t border-white/[0.06] py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeader
          index="04"
          heading="EDUCATION & RECOGNITION"
          subtitle="Academic foundation & technical milestones."
        />

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Education Timeline */}
          <div className="lg:col-span-7">
            <div className="relative space-y-5 before:absolute before:top-6 before:bottom-6 before:left-5 before:hidden before:w-px before:bg-gradient-to-b before:from-[#E11D48]/60 before:via-white/15 before:to-transparent sm:before:block">
              {EDUCATION.map((edu, index) => (
                <div
                  key={edu.id}
                  className="card-surface relative rounded-2xl p-6 sm:ml-12 sm:p-7"
                >
                  {/* Timeline Node */}
                  <span
                    className={`absolute top-8 -left-[3.35rem] hidden h-3.5 w-3.5 rounded-full border-2 sm:block ${
                      index === 0
                        ? 'border-[#E11D48] bg-[#E11D48] shadow-[0_0_12px_rgba(225,29,72,0.75)]'
                        : 'border-white/30 bg-[#080808]'
                    }`}
                    aria-hidden="true"
                  />

                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-[#080808] text-[#E11D48]">
                        <GraduationCap className="h-4 w-4" />
                      </span>
                      <span className="font-mono text-xs uppercase tracking-wider text-[#A1A1AA]">
                        {edu.status}
                      </span>
                    </div>

                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E11D48]/30 bg-[#E11D48]/10 px-3 py-1 font-mono text-xs font-semibold text-white">
                      {edu.score}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-xl font-bold text-white">
                    {edu.institution}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-white/85">{edu.degree}</p>

                  <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#A1A1AA]">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-[#E11D48]" />
                      {edu.period}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-[#E11D48]" />
                      {edu.location}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Achievement Spotlight */}
          <div className="lg:col-span-5">
            <div className="card-surface sticky top-28 overflow-hidden rounded-2xl p-7 sm:p-8">
              <div className="mb-6 flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#E11D48]/35 bg-[#E11D48]/10 text-[#E11D48] shadow-[0_0_24px_rgba(225,29,72,0.18)]">
                  <Award className="h-6 w-6" />
                </div>
                <span className="rounded-full border border-white/10 bg-[#080808] px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-[#A1A1AA]">
                  Achievement
                </span>
              </div>

              <p className="font-mono text-xs font-semibold tracking-widest text-[#E11D48] uppercase">
                {ACHIEVEMENT.credential}
              </p>

              <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-white">
                {ACHIEVEMENT.title}
              </h3>

              <p className="mt-4 text-sm leading-relaxed text-[#A1A1AA] sm:text-[15px]">
                {ACHIEVEMENT.description}
              </p>

              <div className="mt-8 border-t border-white/[0.08] pt-5">
                <p className="font-mono text-[11px] text-[#A1A1AA]">
                  Verified academic & technical honors from curriculum and state exhibition showcase.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
