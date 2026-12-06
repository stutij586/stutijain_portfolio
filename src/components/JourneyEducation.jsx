import { Briefcase, GraduationCap, Users } from 'lucide-react';
import { education, journeyItems, profile } from '../data/portfolioData';
import { Reveal, SectionHeader } from './Reveal';

export function JourneyEducation() {
  return (
    <section id="journey" className="border-b border-[#DDD3C2] py-16 sm:py-22 dark:border-[#2E2B26]">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeader
            number="04"
            kicker="Journey, Hackathons & Education"
            title={
              <>
                Learning milestones &amp;{' '}
                <span className="italic text-[#7A5B40] dark:text-[#C8A27A]">academic grounding.</span>
              </>
            }
            subtitle="In place of formal work experience, here is my active journey across Smart India Hackathons, student tech communities, and Computer Science academics."
          />
        </Reveal>

        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left Column: Hackathons, MLSA & Internship Availability */}
          <div className="space-y-6 lg:col-span-7">
            <Reveal>
              <div className="rounded-2xl border border-[#D8CEBC] bg-[#F4EFE4] p-6 dark:border-[#302C26] dark:bg-[#1C1A17]">
                <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-[#7A5B40] uppercase dark:text-[#C8A27A]">
                  <Briefcase className="h-3.5 w-3.5" />
                  <span>Internship Status · Transparent &amp; Ready</span>
                </div>
                <h3 className="font-editorial mt-2 text-2xl font-medium text-[#1E1B18] dark:text-[#F2ECE1]">
                  Seeking my first industry internship
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5C5349] dark:text-[#B5AA99]">
                  I have not completed any internships yet—I am actively looking for a mentored
                  engineering environment where I can apply my Java, Python, OOP, DBMS, and growing
                  MERN stack skills to real codebases.
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {profile.targetRoles.map((role) => (
                    <span
                      key={role}
                      className="rounded-md border border-[#D6CBB8] bg-[#FBF8F3] px-2.5 py-1 text-xs font-medium text-[#3E3730] dark:border-[#34302A] dark:bg-[#161513] dark:text-[#DDD4C7]"
                    >
                      {role}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={60}>
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-[#6E6459] uppercase dark:text-[#A99E8E]">
                  <Users className="h-3.5 w-3.5 text-[#8C6D52] dark:text-[#C8A27A]" />
                  <span>Hackathons &amp; Community Involvement</span>
                </div>

                {journeyItems.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-xl border border-[#E2D8C7] bg-[#FBF8F3] p-5 sm:p-6 dark:border-[#2C2823] dark:bg-[#1A1815]"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono-meta text-xs font-medium text-[#8C6D52] dark:text-[#C8A27A]">
                        {item.period} · {item.org}
                      </span>
                      <span className="font-mono-meta rounded-full border border-[#DFD5C3] bg-[#F4EFE4] px-2.5 py-0.5 text-[10px] tracking-wider text-[#5C5349] uppercase dark:border-[#34302A] dark:bg-[#23201C] dark:text-[#C9BFAF]">
                        {item.badge}
                      </span>
                    </div>
                    <h4 className="font-editorial mt-2 text-xl font-medium text-[#1E1B18] dark:text-[#F2ECE1]">
                      {item.title}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-[#5C5349] dark:text-[#B5AA99]">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          {/* Right Column: Academic Education */}
          <div className="lg:col-span-5">
            <Reveal delay={100}>
              <div className="mb-4 flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-[#6E6459] uppercase dark:text-[#A99E8E]">
                <GraduationCap className="h-4 w-4 text-[#8C6D52] dark:text-[#C8A27A]" />
                <span>Education</span>
              </div>

              <div className="space-y-4">
                {education.map((edu, index) => (
                  <div
                    key={edu.degree}
                    className={`rounded-xl border p-5 sm:p-6 ${
                      index === 0
                        ? 'border-[#C8B8A2] bg-[#F4EFE4]/85 dark:border-[#4A3E30] dark:bg-[#1E1B17]'
                        : 'border-[#E2D8C7] bg-[#FBF8F3] dark:border-[#2C2823] dark:bg-[#1A1815]'
                    }`}
                  >
                    <span className="font-mono-meta text-xs text-[#8C6D52] dark:text-[#C8A27A]">
                      {edu.period}
                    </span>
                    <h4 className="font-editorial mt-1.5 text-xl font-medium text-[#1E1B18] dark:text-[#F2ECE1]">
                      {edu.degree}
                    </h4>
                    <p className="mt-1.5 text-sm font-medium text-[#4D443B] dark:text-[#D5CAB9]">
                      {edu.institution}
                    </p>
                    <p className="mt-0.5 text-xs text-[#6E6459] dark:text-[#9E9384]">{edu.board}</p>
                    <div className="mt-3 inline-block rounded-md border border-[#D8CEBC] bg-[#FBF8F3] px-3 py-1 text-xs font-semibold text-[#6F533C] dark:border-[#3A352E] dark:bg-[#161513] dark:text-[#C8A27A]">
                      {edu.score}
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
