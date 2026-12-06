import { useState } from 'react';
import { ArrowUpRight, Award, Code, ExternalLink } from 'lucide-react';
import { certifications, codingProfiles } from '../data/portfolioData';
import { Reveal, SectionHeader } from './Reveal';

export function CredentialsSection() {
  const [notice, setNotice] = useState('');

  const featuredCert = certifications.find((c) => c.featured);
  const otherCerts = certifications.filter((c) => !c.featured);

  const handlePendingNotice = (label) => {
    setNotice(`${label} URL is currently a placeholder — add your verified link in src/data/portfolioData.js.`);
  };

  return (
    <section
      id="credentials"
      className="border-b border-[#DDD3C2] py-16 sm:py-22 dark:border-[#2E2B26]"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeader
            number="05"
            kicker="Coding Profiles & Certifications"
            title={
              <>
                Verified coursework &amp;{' '}
                <span className="italic text-[#7A5B40] dark:text-[#C8A27A]">coding practice.</span>
              </>
            }
            subtitle="Seven completed certifications anchored by a 100% NPTEL Java score, paired with coding platform slots ready for live profile handles."
          />
        </Reveal>

        {notice && (
          <div className="mb-6 rounded-xl border border-[#C8B8A2] bg-[#FAF2E6] px-4 py-3 text-xs font-medium text-[#6F533C] dark:border-[#4D4032] dark:bg-[#221D16] dark:text-[#E2C29D]">
            {notice}
          </div>
        )}

        {/* NPTEL Featured Spotlight + Cisco Grid */}
        <div className="grid gap-8 lg:grid-cols-12">
          {/* NPTEL 100% Spotlight */}
          {featuredCert && (
            <Reveal className="lg:col-span-5">
              <div className="flex h-full flex-col justify-between rounded-2xl border border-[#C8B8A2] bg-[#F4EFE4] p-6 sm:p-8 dark:border-[#4A3E30] dark:bg-[#1E1B17]">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-meta inline-flex items-center gap-1.5 text-[11px] tracking-[0.15em] text-[#7A5B40] uppercase dark:text-[#C8A27A]">
                      <Award className="h-4 w-4" /> Featured Distinction
                    </span>
                    <span className="rounded-full bg-[#1E1B18] px-3 py-1 text-xs font-semibold text-[#FBF8F3] dark:bg-[#E8DEC9] dark:text-[#161513]">
                      {featuredCert.highlight}
                    </span>
                  </div>

                  <h3 className="font-editorial mt-5 text-3xl font-medium text-[#1E1B18] dark:text-[#F2ECE1]">
                    {featuredCert.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[#6F533C] dark:text-[#C8A27A]">
                    {featuredCert.issuer}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-[#4D443B] dark:text-[#C9BFAF]">
                    {featuredCert.summary}
                  </p>
                </div>

                <div className="mt-6 border-t border-[#DED4C4] pt-4 dark:border-[#2E2A24]">
                  {featuredCert.credentialUrl ? (
                    <a
                      href={featuredCert.credentialUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1E1B18] underline underline-offset-4 dark:text-[#F2ECE1]"
                    >
                      Verify Credential <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handlePendingNotice('NPTEL Java certificate')}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#6E6459] underline decoration-dashed underline-offset-4 hover:text-[#1E1B18] dark:text-[#A99E8E] dark:hover:text-[#F2ECE1]"
                    >
                      Credential Verification Link (Placeholder)
                    </button>
                  )}
                </div>
              </div>
            </Reveal>
          )}

          {/* Remaining 6 Cisco Certifications */}
          <Reveal delay={80} className="lg:col-span-7">
            <div className="grid gap-3.5 sm:grid-cols-2">
              {otherCerts.map((cert, idx) => (
                <div
                  key={cert.id}
                  className="flex flex-col justify-between rounded-xl border border-[#E2D8C7] bg-[#FBF8F3] p-5 dark:border-[#2C2823] dark:bg-[#1A1815]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono-meta text-[11px] text-[#8C6D52] dark:text-[#C8A27A]">
                        0{idx + 2}
                      </span>
                      <span className="font-mono-meta text-[10px] tracking-wider text-[#6E6459] uppercase dark:text-[#9E9384]">
                        {cert.highlight}
                      </span>
                    </div>
                    <h4 className="font-editorial mt-2 text-lg font-medium text-[#1E1B18] dark:text-[#F2ECE1]">
                      {cert.title}
                    </h4>
                    <p className="mt-1 text-xs text-[#6E6459] dark:text-[#9E9384]">{cert.issuer}</p>
                  </div>

                  <div className="mt-4 border-t border-[#EFE8DA] pt-3 dark:border-[#26231F]">
                    {cert.credentialUrl ? (
                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#1E1B18] hover:underline dark:text-[#F2ECE1]"
                      >
                        Verify Credential <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handlePendingNotice(cert.title)}
                        className="text-xs text-[#7D7265] underline decoration-dashed underline-offset-4 hover:text-[#1E1B18] dark:text-[#9E9384] dark:hover:text-[#F2ECE1]"
                      >
                        Verify Credential (URL pending)
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        {/* Coding Profiles Row */}
        <Reveal delay={120} className="mt-12">
          <div className="mb-4 flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-[#6E6459] uppercase dark:text-[#A99E8E]">
            <Code className="h-4 w-4 text-[#8C6D52] dark:text-[#C8A27A]" />
            <span>Coding Profiles</span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {codingProfiles.map((item) => (
              <div
                key={item.platform}
                className="flex flex-col justify-between rounded-xl border border-[#DFD5C3] bg-[#F5F0E6]/75 p-5 dark:border-[#2C2823] dark:bg-[#1B1916]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="font-editorial text-xl font-medium text-[#1E1B18] dark:text-[#F2ECE1]">
                      {item.platform}
                    </h4>
                    <span
                      className={`font-mono-meta rounded-full px-2 py-0.5 text-[10px] uppercase ${
                        item.url
                          ? 'bg-[#E5ECDF] text-[#355233] dark:bg-[#1E291D] dark:text-[#A8CFA4]'
                          : 'bg-[#EFE8DA] text-[#6E6459] dark:bg-[#25221D] dark:text-[#9E9384]'
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>
                  <p className="font-mono-meta mt-2 text-xs text-[#6F533C] dark:text-[#C8A27A]">
                    {item.handle}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-[#6E6459] dark:text-[#9E9384]">
                    {item.note}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-[#E5DCCB] dark:border-[#2A2621]">
                  {item.url ? (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#1E1B18] hover:text-[#7A5B40] dark:text-[#F2ECE1] dark:hover:text-[#C8A27A]"
                    >
                      Open Profile <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handlePendingNotice(item.platform)}
                      className="text-xs text-[#7D7265] underline decoration-dashed underline-offset-4 hover:text-[#1E1B18] dark:text-[#9E9384] dark:hover:text-[#F2ECE1]"
                    >
                      Add Profile Link (Placeholder)
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
