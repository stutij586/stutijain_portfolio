import { Compass, Globe, Sparkles } from 'lucide-react';
import { profile } from '../data/portfolioData';
import { Reveal, SectionHeader } from './Reveal';

export function About() {
  return (
    <section id="about" className="border-b border-[#DDD3C2] py-16 sm:py-22 dark:border-[#2E2B26]">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeader
            number="01"
            kicker="Profile & Perspective"
            title={
              <>
                Curious mind, <span className="italic text-[#7A5B40] dark:text-[#C8A27A]">disciplined learner.</span>
              </>
            }
            subtitle="An honest portrait of where I stand as a third-year Computer Science student and where I am intentionally heading."
          />
        </Reveal>

        <div className="grid gap-10 lg:grid-cols-12">
          {/* Editorial Story Column */}
          <Reveal className="lg:col-span-7">
            <div className="space-y-5 text-[1.02rem] leading-[1.8] text-[#3E3730] dark:text-[#CFC6B8]">
              <p className="editorial-dropcap">
                I am a third-year B.Tech Computer Science & Engineering student at Indore Institute of
                Science and Technology (IIST), affiliated with RGPV Bhopal. My academic journey so far
                has focused on building clear, reliable fundamentals—achieving an 8.26 CGPA and a 100%
                score in NPTEL’s Programming in Java alongside foundational Cisco certifications.
              </p>
              <p>
                While I have not yet completed a formal industry internship or shipped full production
                products, I use hackathons like Smart India Hackathon (2025 &amp; 2026), academic
                problem statements, and communities such as Microsoft Learn Student Ambassadors to
                practice translating real-world problems into structured software designs.
              </p>
              <p>
                Right now, my energy is focused on bridging classroom theory with hands-on execution—strengthening
                Data Structures &amp; Algorithms in Java while learning modern full-stack web development
                across HTML, CSS, JavaScript, React.js, Node.js, Express.js, SQL, and MongoDB.
              </p>
              <p className="border-l-2 border-[#C8A27A] pl-4 text-[0.96rem] italic text-[#5C5349] dark:text-[#B5AA99]">
                {profile.personalNote}
              </p>
            </div>
          </Reveal>

          {/* Editorial Metadata & Internship Spotlight */}
          <Reveal delay={100} className="lg:col-span-5">
            <div className="space-y-5">
              {/* Open to Internships Card */}
              <div className="rounded-2xl border border-[#D8CEBC] bg-[#F4EFE4] p-6 dark:border-[#302C26] dark:bg-[#1C1A17]">
                <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-[#7A5B40] uppercase dark:text-[#C8A27A]">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Open to Opportunities</span>
                </div>
                <h3 className="font-editorial mt-2 text-2xl font-medium text-[#1E1B18] dark:text-[#F2ECE1]">
                  Ready to learn &amp; contribute
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5C5349] dark:text-[#B5AA99]">
                  Actively seeking entry-level internship opportunities where strong CS fundamentals,
                  clean communication, and fast learning can add value to an engineering team.
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {profile.targetRoles.map((role) => (
                    <span
                      key={role}
                      className="rounded-full border border-[#D6CBB8] bg-[#FBF8F3] px-2.5 py-1 text-xs font-medium text-[#3E3730] dark:border-[#34302A] dark:bg-[#161513] dark:text-[#DDD4C7]"
                    >
                      {role}
                    </span>
                  ))}
                </div>
              </div>

              {/* Quick Facts */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-[#E2D8C7] bg-[#FBF8F3] p-5 dark:border-[#2C2823] dark:bg-[#1A1815]">
                  <div className="mb-2 flex items-center gap-2 text-xs font-semibold tracking-wider text-[#8C6D52] uppercase dark:text-[#C8A27A]">
                    <Compass className="h-3.5 w-3.5" />
                    <span>Areas of Interest</span>
                  </div>
                  <ul className="space-y-1.5 text-sm text-[#4D443B] dark:text-[#C9BFAF]">
                    {profile.interests.map((item) => (
                      <li key={item}>• {item}</li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border border-[#E2D8C7] bg-[#FBF8F3] p-5 dark:border-[#2C2823] dark:bg-[#1A1815]">
                  <div className="mb-2 flex items-center gap-2 text-xs font-semibold tracking-wider text-[#8C6D52] uppercase dark:text-[#C8A27A]">
                    <Globe className="h-3.5 w-3.5" />
                    <span>Details</span>
                  </div>
                  <dl className="space-y-2.5 text-sm">
                    <div>
                      <dt className="text-xs text-[#7D7265] dark:text-[#9E9384]">Location</dt>
                      <dd className="font-medium text-[#1E1B18] dark:text-[#F2ECE1]">
                        Indore, MP, India
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#7D7265] dark:text-[#9E9384]">Languages</dt>
                      <dd className="font-medium text-[#1E1B18] dark:text-[#F2ECE1]">
                        {profile.languages.join(' & ')}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#7D7265] dark:text-[#9E9384]">Current Year</dt>
                      <dd className="font-medium text-[#1E1B18] dark:text-[#F2ECE1]">
                        3rd Year B.Tech CSE
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
