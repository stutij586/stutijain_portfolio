import { Printer } from 'lucide-react';
import { certifications, education, profile, projects } from '../data/portfolioData';
import { Reveal, SectionHeader } from './Reveal';

export function ResumeSection({ onPrintResume }) {
  return (
    <section id="resume" className="border-b border-[#DDD3C2] py-16 sm:py-22 dark:border-[#2E2B26]">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="no-print">
          <Reveal>
            <SectionHeader
              number="06"
              kicker="Curriculum Vitae"
              title={
                <>
                  Editorial,{' '}
                  <span className="italic text-[#7A5B40] dark:text-[#C8A27A]">
                    ATS-friendly resume.
                  </span>
                </>
              }
              subtitle="Formatted for both human reviewers and Applicant Tracking Systems—print or save directly as a clean PDF without page clutter."
            />
          </Reveal>

          <div className="mb-8 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#DFD5C3] bg-[#F4EFE4] px-5 py-4 dark:border-[#302C26] dark:bg-[#1C1A17]">
            <p className="text-sm text-[#4D443B] dark:text-[#C9BFAF]">
              Tip: In the print dialog, choose <strong>Save as PDF</strong> and disable browser headers/footers for a crisp single-sheet resume.
            </p>
            <button
              type="button"
              onClick={onPrintResume}
              className="inline-flex items-center gap-2 rounded-full bg-[#1E1B18] px-5 py-2.5 text-sm font-medium text-[#FBF8F3] transition hover:bg-[#3A322B] dark:bg-[#E8DEC9] dark:text-[#161513] dark:hover:bg-[#F5EFE3]"
            >
              <Printer className="h-4 w-4" />
              Download / Print Resume
            </button>
          </div>
        </div>

        {/* Printable ATS-Friendly Editorial Resume Sheet */}
        <div
          id="resume-print-area"
          className="mx-auto max-w-4xl rounded-2xl border border-[#D8CEBC] bg-[#FFFDF9] p-7 text-[#1E1B18] shadow-[0_24px_60px_-28px_rgba(62,48,34,0.16)] sm:p-12 dark:border-[#34302A] dark:bg-[#1C1A17] dark:text-[#F2ECE1]"
        >
          {/* Resume Header */}
          <header className="border-b border-[#CFC3AE] pb-5 dark:border-[#38332C]">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <h3 className="font-editorial text-3xl font-medium tracking-tight sm:text-4xl">
                  {profile.name}
                </h3>
                <p className="mt-1 text-sm font-medium text-[#6F533C] print-muted dark:text-[#C8A27A]">
                  B.Tech Computer Science &amp; Engineering (3rd Year) · Aspiring Software &amp; Full Stack Developer
                </p>
              </div>
              <div className="text-xs leading-relaxed text-[#5C5349] print-muted sm:text-right dark:text-[#B5AA99]">
                <div>{profile.location}</div>
                <div>{profile.email}</div>
                <div>github.com/stutij586 · linkedin.com/in/stuti-jain-2ab242365</div>
              </div>
            </div>
          </header>

          {/* Career Objective */}
          <section className="mt-5">
            <h4 className="font-mono-meta border-b border-[#E5DCCB] pb-1 text-[11px] font-semibold tracking-[0.16em] text-[#7A5B40] uppercase print-muted dark:border-[#2E2A24] dark:text-[#C8A27A]">
              Objective
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-[#3E3730] dark:text-[#D5CAB9]">
              Third-year Computer Science &amp; Engineering undergraduate (8.26 CGPA, 100% NPTEL Java score)
              seeking a <strong>Software Development Intern</strong>, <strong>Full Stack Developer Intern</strong>,{' '}
              <strong>MERN Stack Intern</strong>, or <strong>Java Developer Intern</strong> role. Strong
              academic foundation in Java, Python, OOP, and DBMS, actively expanding into MERN stack
              development and Data Structures &amp; Algorithms in Java.
            </p>
          </section>

          {/* Education */}
          <section className="mt-5">
            <h4 className="font-mono-meta border-b border-[#E5DCCB] pb-1 text-[11px] font-semibold tracking-[0.16em] text-[#7A5B40] uppercase print-muted dark:border-[#2E2A24] dark:text-[#C8A27A]">
              Education
            </h4>
            <div className="mt-2.5 space-y-2.5 text-sm">
              {education.map((edu) => (
                <div key={edu.degree} className="flex flex-col justify-between gap-0.5 sm:flex-row">
                  <div>
                    <div className="font-semibold text-[#1E1B18] dark:text-[#F2ECE1]">{edu.degree}</div>
                    <div className="text-xs text-[#5C5349] print-muted dark:text-[#B5AA99]">
                      {edu.institution} — {edu.board}
                    </div>
                  </div>
                  <div className="text-xs font-medium text-[#4D443B] sm:text-right dark:text-[#D5CAB9]">
                    <div>{edu.period}</div>
                    <div className="text-[#6F533C] print-muted dark:text-[#C8A27A]">{edu.score}</div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Technical Skills */}
          <section className="mt-5">
            <h4 className="font-mono-meta border-b border-[#E5DCCB] pb-1 text-[11px] font-semibold tracking-[0.16em] text-[#7A5B40] uppercase print-muted dark:border-[#2E2A24] dark:text-[#C8A27A]">
              Technical Skills
            </h4>
            <div className="mt-2.5 space-y-1.5 text-sm text-[#3E3730] dark:text-[#D5CAB9]">
              <p>
                <strong>Core &amp; Programming:</strong> Java (NPTEL 100%), Python, C, C++, Object-Oriented Programming (OOP), DBMS, Operating Systems, Networking Basics
              </p>
              <p>
                <strong>Currently Learning (Web, Backend &amp; DSA):</strong> HTML5, CSS3, JavaScript, React.js, Node.js, Express.js, SQL / MySQL, MongoDB, MERN Stack, Data Structures &amp; Algorithms in Java
              </p>
              <p>
                <strong>Tools &amp; Languages:</strong> Git, GitHub, VS Code · Spoken Languages: English, Hindi
              </p>
            </div>
          </section>

          {/* Academic & Hackathon Concepts */}
          <section className="mt-5">
            <h4 className="font-mono-meta border-b border-[#E5DCCB] pb-1 text-[11px] font-semibold tracking-[0.16em] text-[#7A5B40] uppercase print-muted dark:border-[#2E2A24] dark:text-[#C8A27A]">
              Academic &amp; Hackathon Project Concepts
            </h4>
            <div className="mt-2.5 space-y-2.5 text-sm">
              {projects.map((proj) => (
                <div key={proj.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="font-semibold text-[#1E1B18] dark:text-[#F2ECE1]">
                      {proj.title}
                    </span>
                    <span className="text-xs text-[#6F533C] print-muted dark:text-[#C8A27A]">
                      {proj.status} · {proj.year}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs leading-relaxed text-[#5C5349] print-muted dark:text-[#B5AA99]">
                    {proj.subtitle} Planned stack: {proj.technologies.join(', ')}.
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Certifications & Involvement */}
          <section className="mt-5">
            <h4 className="font-mono-meta border-b border-[#E5DCCB] pb-1 text-[11px] font-semibold tracking-[0.16em] text-[#7A5B40] uppercase print-muted dark:border-[#2E2A24] dark:text-[#C8A27A]">
              Certifications &amp; Involvement
            </h4>
            <ul className="mt-2.5 list-disc space-y-1 pl-5 text-xs leading-relaxed text-[#3E3730] dark:text-[#D5CAB9]">
              <li>
                <strong>Programming in Java — NPTEL (100% Score)</strong>
              </li>
              <li>
                <strong>Cisco Networking Academy (6 Certifications):</strong>{' '}
                {certifications
                  .filter((c) => !c.featured)
                  .map((c) => c.title)
                  .join(', ')}
              </li>
              <li>
                <strong>Hackathons &amp; Community:</strong> Smart India Hackathon (SIH) 2025 &amp; 2026 participant; Microsoft Learn Student Ambassadors (MLSA) community member.
              </li>
            </ul>
          </section>
        </div>
      </div>
    </section>
  );
}
