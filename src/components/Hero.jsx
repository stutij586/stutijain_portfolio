import { ArrowDownRight, ArrowUpRight, FileText, MapPin } from 'lucide-react';
import { profile, proofPoints } from '../data/portfolioData';

export function Hero() {
  return (
    <section id="home" className="border-b border-[#DDD3C2] pt-12 pb-16 sm:pt-16 sm:pb-20 dark:border-[#2E2B26]">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Editorial Lead Column */}
          <div className="lg:col-span-7">
            <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#D8CEBC] bg-[#F4EFE4] px-3.5 py-1.5 text-xs text-[#5C5349] dark:border-[#34302A] dark:bg-[#201E1B] dark:text-[#C9BFAF]">
              <span className="h-2 w-2 rounded-full bg-[#8C6D52] dark:bg-[#C8A27A]" />
              <span className="font-mono-meta tracking-wide uppercase">
                Seeking 2026–2027 Software & Full Stack Internships
              </span>
            </div>

            <h1 className="font-editorial text-[2.75rem] leading-[1.06] font-medium tracking-tight text-[#1E1B18] sm:text-6xl lg:text-[4.15rem] dark:text-[#F2ECE1]">
              Thoughtful engineering,{' '}
              <span className="italic text-[#7A5B40] dark:text-[#C8A27A]">
                grounded in fundamentals.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#5C5349] sm:text-lg dark:text-[#B5AA99]">
              I’m <strong className="font-semibold text-[#1E1B18] dark:text-[#F2ECE1]">{profile.name}</strong>, a
              third-year B.Tech Computer Science & Engineering student at IIST Indore. With strong roots in{' '}
              <span className="text-[#1E1B18] underline decoration-[#CBBFA9] underline-offset-4 dark:text-[#F2ECE1] dark:decoration-[#4A433A]">
                Java, Python, OOP, and DBMS
              </span>
              , I am actively building toward full-stack web development with the MERN stack and Java DSA.
            </p>

            {/* Target Internship Roles */}
            <div className="mt-6">
              <p className="font-mono-meta mb-2 text-[11px] tracking-[0.15em] text-[#7D7265] uppercase dark:text-[#9E9384]">
                Target Internship Roles
              </p>
              <div className="flex flex-wrap gap-2">
                {profile.targetRoles.map((role) => (
                  <span
                    key={role}
                    className="rounded-md border border-[#DED4C4] bg-[#F6F1E7] px-3 py-1 text-xs font-medium text-[#3E3730] dark:border-[#322E28] dark:bg-[#1E1C19] dark:text-[#DDD4C7]"
                  >
                    {role}
                  </span>
                ))}
              </div>
            </div>

            {/* Primary Actions */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-full bg-[#1E1B18] px-6 py-3 text-sm font-medium text-[#FBF8F3] transition hover:bg-[#3A322B] dark:bg-[#E8DEC9] dark:text-[#161513] dark:hover:bg-[#F5EFE3]"
              >
                Explore Case Studies
                <ArrowDownRight className="h-4 w-4" />
              </a>
              <a
                href="#resume"
                className="inline-flex items-center gap-2 rounded-full border border-[#CFC3AE] bg-transparent px-5 py-3 text-sm font-medium text-[#1E1B18] transition hover:border-[#8C6D52] hover:bg-[#F4EFE4] dark:border-[#3A352E] dark:text-[#F2ECE1] dark:hover:border-[#C8A27A] dark:hover:bg-[#201E1B]"
              >
                <FileText className="h-4 w-4 text-[#8C6D52] dark:text-[#C8A27A]" />
                View & Print Resume
              </a>
            </div>

            {/* Direct links */}
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#6E6459] dark:text-[#A99E8E]">
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 transition hover:text-[#1E1B18] dark:hover:text-[#F2ECE1]"
              >
                GitHub <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 transition hover:text-[#1E1B18] dark:hover:text-[#F2ECE1]"
              >
                LinkedIn <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-1 transition hover:text-[#1E1B18] dark:hover:text-[#F2ECE1]"
              >
                {profile.email} <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Editorial Monogram Portrait Frame ("SJ") */}
          <div className="lg:col-span-5">
            <div className="mx-auto max-w-sm lg:ml-auto">
              <figure className="relative rounded-2xl border border-[#D8CEBC] bg-[#F4EFE4] p-4 shadow-[0_20px_50px_-24px_rgba(62,48,34,0.16)] dark:border-[#302C26] dark:bg-[#1D1B18] dark:shadow-[0_20px_50px_-24px_rgba(0,0,0,0.6)]">
                {/* Inner Typographic Portrait Frame — ready to swap with an <img> portrait later */}
                <div className="relative flex aspect-[4/4.6] flex-col justify-between overflow-hidden rounded-xl border border-[#CFC3AE] bg-[#FBF8F3] p-6 dark:border-[#3A352E] dark:bg-[#161513]">
                  {/* Subtle corner registration marks */}
                  <span className="pointer-events-none absolute top-3 left-3 h-3 w-3 border-t border-l border-[#A89279]/70 dark:border-[#C8A27A]/50" />
                  <span className="pointer-events-none absolute top-3 right-3 h-3 w-3 border-t border-r border-[#A89279]/70 dark:border-[#C8A27A]/50" />
                  <span className="pointer-events-none absolute bottom-3 left-3 h-3 w-3 border-b border-l border-[#A89279]/70 dark:border-[#C8A27A]/50" />
                  <span className="pointer-events-none absolute right-3 bottom-3 h-3 w-3 border-r border-b border-[#A8927A]/70 dark:border-[#C8A27A]/50" />

                  <div className="flex items-center justify-between text-[10px] tracking-[0.2em] text-[#8C6D52] uppercase dark:text-[#C8A27A]">
                    <span className="font-mono-meta">Plate 01</span>
                    <span className="font-mono-meta">Portrait Frame</span>
                  </div>

                  <div className="my-auto flex flex-col items-center justify-center py-4 text-center">
                    <div className="flex h-32 w-32 items-center justify-center rounded-full border border-[#D8CEBC] bg-[#F4EFE4]/80 sm:h-36 sm:w-36 dark:border-[#34302A] dark:bg-[#1E1C19]">
                      <span className="font-editorial text-6xl font-medium tracking-tight text-[#2A241E] sm:text-7xl dark:text-[#F2ECE1]">
                        {profile.monogram}
                      </span>
                    </div>
                    <p className="font-editorial mt-5 text-xl italic text-[#6F533C] dark:text-[#C8A27A]">
                      {profile.name}
                    </p>
                    <p className="font-mono-meta mt-1 text-[11px] tracking-[0.14em] text-[#7D7265] uppercase dark:text-[#9E9384]">
                      B.Tech CSE · IIST Indore
                    </p>
                  </div>

                  <div className="flex items-center justify-between border-t border-[#E8DFCE] pt-3 text-[11px] text-[#6E6459] dark:border-[#2A2621] dark:text-[#9E9384]">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3 w-3 text-[#8C6D52] dark:text-[#C8A27A]" />
                      Indore, MP
                    </span>
                    <span className="font-mono-meta text-[10px] uppercase">Class of 2028</span>
                  </div>
                </div>

                <figcaption className="mt-3 flex items-center justify-between px-1 text-xs text-[#6E6459] dark:text-[#9E9384]">
                  <span>Typographic monogram placeholder</span>
                  <span className="font-mono-meta text-[10px] tracking-wider uppercase">
                    Photo-ready
                  </span>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>

        {/* Upfront Proof Points Strip */}
        <div className="mt-14 grid grid-cols-2 gap-4 border-t border-[#DDD3C2] pt-8 lg:grid-cols-4 lg:gap-6 dark:border-[#2E2B26]">
          {proofPoints.map((item) => (
            <div
              key={item.label}
              className="rounded-xl border border-[#E5DCCB] bg-[#F5F0E6]/70 p-4 sm:p-5 dark:border-[#2A2621] dark:bg-[#1B1916]"
            >
              <div className="font-editorial text-3xl font-medium text-[#1E1B18] sm:text-[2.15rem] dark:text-[#F2ECE1]">
                {item.value}
              </div>
              <div className="mt-1 text-sm font-semibold text-[#6F533C] dark:text-[#C8A27A]">
                {item.label}
              </div>
              <div className="mt-0.5 text-xs text-[#6E6459] dark:text-[#9E9384]">{item.detail}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
