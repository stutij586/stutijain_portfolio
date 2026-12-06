import { useState } from 'react';
import { ArrowUpRight, Info } from 'lucide-react';
import { projectFilters, projects } from '../data/portfolioData';
import { Reveal, SectionHeader } from './Reveal';

export function ProjectsSection({ onSelectProject }) {
  const [filter, setFilter] = useState('all');

  const visibleProjects =
    filter === 'all' ? projects : projects.filter((p) => p.filterType === filter);

  return (
    <section id="projects" className="border-b border-[#DDD3C2] py-16 sm:py-22 dark:border-[#2E2B26]">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeader
            number="03"
            kicker="Selected Case Studies"
            title={
              <>
                Concepts, hackathons &amp;{' '}
                <span className="italic text-[#7A5B40] dark:text-[#C8A27A]">work in progress.</span>
              </>
            }
            subtitle="Every project below is presented transparently with its current stage—distinguishing hackathon concepts and ongoing explorations from finished production builds."
          />
        </Reveal>

        {/* Authenticity Note + Filter */}
        <Reveal>
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex flex-wrap gap-2">
              {projectFilters.map((item) => {
                const active = filter === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setFilter(item.id)}
                    className={`rounded-full px-4 py-2 text-xs font-medium transition sm:text-sm ${
                      active
                        ? 'bg-[#1E1B18] text-[#FBF8F3] dark:bg-[#E8DEC9] dark:text-[#161513]'
                        : 'border border-[#D8CEBC] bg-[#F4EFE4] text-[#5C5349] hover:border-[#8C6D52] hover:text-[#1E1B18] dark:border-[#302C26] dark:bg-[#1C1A17] dark:text-[#B5AA99] dark:hover:border-[#C8A27A] dark:hover:text-[#F2ECE1]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            <div className="inline-flex items-center gap-2 text-xs text-[#6E6459] dark:text-[#9E9384]">
              <Info className="h-3.5 w-3.5 shrink-0 text-[#8C6D52] dark:text-[#C8A27A]" />
              <span>Click any card to read the full 7-part case study.</span>
            </div>
          </div>
        </Reveal>

        {/* Large Editorial Case Study Previews */}
        <div className="grid gap-6 lg:grid-cols-2">
          {visibleProjects.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col justify-between rounded-2xl border border-[#DDD3C2] bg-[#F6F1E7]/75 p-6 transition duration-300 hover:-translate-y-0.5 hover:border-[#9E8164] hover:bg-[#F4EFE4] hover:shadow-[0_18px_40px_-24px_rgba(62,48,34,0.2)] sm:p-8 dark:border-[#2E2B26] dark:bg-[#1B1916] dark:hover:border-[#8C6D52] dark:hover:bg-[#1F1D1A]"
            >
              <div>
                {/* Top Editorial Bar */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5DCCB] pb-4 dark:border-[#2A2621]">
                  <div className="flex items-center gap-3">
                    <span className="font-editorial text-2xl font-medium text-[#8C6D52] dark:text-[#C8A27A]">
                      {project.index}
                    </span>
                    <span className="font-mono-meta text-[11px] tracking-wider text-[#6E6459] uppercase dark:text-[#9E9384]">
                      {project.year}
                    </span>
                  </div>

                  <span
                    className={`font-mono-meta rounded-full border px-3 py-1 text-[10px] tracking-wider uppercase ${
                      project.statusTone === 'amber'
                        ? 'border-[#C8A27A]/60 bg-[#FAF2E6] text-[#7A5533] dark:border-[#6E563E] dark:bg-[#282118] dark:text-[#E2C29D]'
                        : 'border-[#CFC3AE] bg-[#EFE8DA] text-[#4D443B] dark:border-[#3A352E] dark:bg-[#25221D] dark:text-[#D5CAB9]'
                    }`}
                  >
                    {project.status}
                  </span>
                </div>

                {/* Title & Subtitle */}
                <p className="font-mono-meta mt-5 text-[11px] tracking-[0.14em] text-[#8C6D52] uppercase dark:text-[#C8A27A]">
                  {project.category}
                </p>
                <h3 className="font-editorial mt-2 text-2xl leading-snug font-medium text-[#1E1B18] sm:text-[1.75rem] dark:text-[#F2ECE1]">
                  {project.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#4D443B] dark:text-[#C9BFAF]">
                  {project.subtitle}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#6E6459] dark:text-[#9E9384]">
                  {project.summary}
                </p>
              </div>

              {/* Tech & Action */}
              <div className="mt-7 pt-5 border-t border-[#E5DCCB] dark:border-[#2A2621]">
                <div className="flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-[#DFD5C3] bg-[#FBF8F3] px-2.5 py-1 text-[11px] font-medium text-[#5C5349] dark:border-[#302C26] dark:bg-[#161513] dark:text-[#B5AA99]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-5 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#1E1B18] transition group-hover:text-[#7A5B40] dark:text-[#F2ECE1] dark:group-hover:text-[#C8A27A]"
                  >
                    <span>Read Full Case Study</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>

                  <span className="font-mono-meta text-[10px] tracking-wider text-[#8C7F70] uppercase dark:text-[#867B6E]">
                    Repo / Figma Pending
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
