import { useState } from 'react';
import { BookOpenCheck, Layers } from 'lucide-react';
import { learningRoadmap, skillCategories, skills } from '../data/portfolioData';
import { Reveal, SectionHeader } from './Reveal';

const stageBadgeStyle = {
  'Strong Foundation':
    'border-[#B89B78] bg-[#EFE5D5] text-[#5C4128] dark:border-[#6E563E] dark:bg-[#2B231B] dark:text-[#E5C8A6]',
  'Core Foundation':
    'border-[#CFC3AE] bg-[#F4EFE4] text-[#4D443B] dark:border-[#3A352E] dark:bg-[#23201C] dark:text-[#DDD4C7]',
  'Currently Learning':
    'border-[#D5C3AA] bg-[#FAF4EA] text-[#7A5B40] dark:border-[#4A3C2E] dark:bg-[#211D18] dark:text-[#C8A27A]',
  default:
    'border-[#DDD3C2] bg-[#F6F1E7] text-[#5C5349] dark:border-[#322E28] dark:bg-[#1E1C19] dark:text-[#B5AA99]',
};

export function SkillsRoadmap() {
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredSkills =
    activeCategory === 'all'
      ? skills
      : skills.filter((skill) => skill.category === activeCategory);

  return (
    <section id="skills" className="border-b border-[#DDD3C2] py-16 sm:py-22 dark:border-[#2E2B26]">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeader
            number="02"
            kicker="Technical Toolkit & Roadmap"
            title={
              <>
                Core foundations &amp;{' '}
                <span className="italic text-[#7A5B40] dark:text-[#C8A27A]">active learning.</span>
              </>
            }
            subtitle="A transparent view of my technical stack—distinguishing established core knowledge (Java, Python, OOP, DBMS) from the full-stack MERN and DSA skills I am actively building."
          />
        </Reveal>

        {/* Category Filter Tabs */}
        <Reveal>
          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="mb-8 flex flex-wrap gap-2"
          >
            {skillCategories.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`rounded-full px-4 py-2 text-xs font-medium transition sm:text-sm ${
                    isActive
                      ? 'bg-[#1E1B18] text-[#FBF8F3] dark:bg-[#E8DEC9] dark:text-[#161513]'
                      : 'border border-[#D8CEBC] bg-[#F4EFE4] text-[#5C5349] hover:border-[#8C6D52] hover:text-[#1E1B18] dark:border-[#302C26] dark:bg-[#1C1A17] dark:text-[#B5AA99] dark:hover:border-[#C8A27A] dark:hover:text-[#F2ECE1]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Skills Grid */}
        <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredSkills.map((skill) => {
            const badgeClass = stageBadgeStyle[skill.stage] || stageBadgeStyle.default;
            return (
              <div
                key={skill.name}
                className="flex flex-col justify-between rounded-xl border border-[#E2D8C7] bg-[#FBF8F3] p-5 transition hover:border-[#B8A58E] dark:border-[#2C2823] dark:bg-[#1A1815] dark:hover:border-[#5C4B3B]"
              >
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-editorial text-xl font-medium text-[#1E1B18] dark:text-[#F2ECE1]">
                    {skill.name}
                  </h3>
                  <span
                    className={`font-mono-meta shrink-0 rounded-full border px-2.5 py-0.5 text-[10px] tracking-wide uppercase ${badgeClass}`}
                  >
                    {skill.stage}
                  </span>
                </div>
                <p className="mt-2.5 text-sm text-[#6E6459] dark:text-[#A99E8E]">{skill.note}</p>
              </div>
            );
          })}
        </div>

        {/* Currently Learning / Roadmap Strip */}
        <Reveal delay={80} className="mt-14">
          <div className="rounded-2xl border border-[#D8CEBC] bg-[#F4EFE4]/80 p-6 sm:p-8 dark:border-[#302C26] dark:bg-[#1B1916]">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-[#DED4C4] pb-4 dark:border-[#2C2823]">
              <div className="flex items-center gap-2.5">
                <BookOpenCheck className="h-5 w-5 text-[#7A5B40] dark:text-[#C8A27A]" />
                <div>
                  <h3 className="font-editorial text-2xl font-medium text-[#1E1B18] dark:text-[#F2ECE1]">
                    Currently Learning &amp; Development Roadmap
                  </h3>
                  <p className="text-xs text-[#6E6459] dark:text-[#9E9384]">
                    Structured progression toward Full Stack (MERN) and Java Software Engineering roles
                  </p>
                </div>
              </div>
              <span className="font-mono-meta inline-flex items-center gap-1.5 text-[11px] tracking-wider text-[#8C6D52] uppercase dark:text-[#C8A27A]">
                <Layers className="h-3.5 w-3.5" /> 3-Stage Track
              </span>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {learningRoadmap.map((stage, idx) => (
                <div
                  key={stage.phase}
                  className="flex flex-col justify-between rounded-xl border border-[#DFD5C3] bg-[#FBF8F3] p-5 dark:border-[#2E2A24] dark:bg-[#161513]"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono-meta text-xs text-[#8C6D52] dark:text-[#C8A27A]">
                        0{idx + 1}
                      </span>
                      <span className="font-mono-meta rounded bg-[#EFE8DA] px-2 py-0.5 text-[10px] tracking-wider text-[#5C5349] uppercase dark:bg-[#25221D] dark:text-[#C9BFAF]">
                        {stage.status}
                      </span>
                    </div>
                    <h4 className="font-editorial mt-3 text-xl font-medium text-[#1E1B18] dark:text-[#F2ECE1]">
                      {stage.phase}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-[#6E6459] dark:text-[#A99E8E]">
                      {stage.summary}
                    </p>
                  </div>

                  <ul className="mt-4 space-y-1.5 border-t border-[#ECE4D5] pt-3 text-xs font-medium text-[#3E3730] dark:border-[#26231F] dark:text-[#DDD4C7]">
                    {stage.items.map((item) => (
                      <li key={item} className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#8C6D52] dark:bg-[#C8A27A]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
