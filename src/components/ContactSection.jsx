import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail, MapPin, Send } from 'lucide-react';
import { profile } from '../data/portfolioData';
import { Reveal, SectionHeader } from './Reveal';

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback: focus mailto link if clipboard API unavailable
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${formState.name}`);
    const body = encodeURIComponent(
      `${formState.message}\n\n—\nFrom: ${formState.name} (${formState.email})`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="py-16 sm:py-22">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeader
            number="07"
            kicker="Correspondence"
            title={
              <>
                Let’s start a{' '}
                <span className="italic text-[#7A5B40] dark:text-[#C8A27A]">conversation.</span>
              </>
            }
            subtitle="Open to 2026–2027 software development internships, collaborative student projects, and technical conversations."
          />
        </Reveal>

        <div className="grid gap-10 lg:grid-cols-12">
          {/* Direct Channels */}
          <Reveal className="lg:col-span-5">
            <div className="space-y-4">
              <div className="rounded-2xl border border-[#D8CEBC] bg-[#F4EFE4] p-6 dark:border-[#302C26] dark:bg-[#1C1A17]">
                <span className="font-mono-meta text-[11px] tracking-[0.15em] text-[#8C6D52] uppercase dark:text-[#C8A27A]">
                  Direct Email
                </span>
                <div className="mt-2 flex items-center justify-between gap-3">
                  <a
                    href={`mailto:${profile.email}`}
                    className="font-editorial text-xl font-medium text-[#1E1B18] hover:underline dark:text-[#F2ECE1]"
                  >
                    {profile.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#CFC3AE] bg-[#FBF8F3] px-3 py-1.5 text-xs font-medium text-[#4D443B] transition hover:border-[#8C6D52] dark:border-[#3A352E] dark:bg-[#161513] dark:text-[#C9BFAF]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#3F6A3B] dark:text-[#9FD09A]" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Copy
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="grid gap-3">
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between rounded-xl border border-[#E2D8C7] bg-[#FBF8F3] px-5 py-4 transition hover:border-[#9E8164] dark:border-[#2C2823] dark:bg-[#1A1815] dark:hover:border-[#8C6D52]"
                >
                  <div>
                    <div className="text-sm font-semibold text-[#1E1B18] dark:text-[#F2ECE1]">
                      LinkedIn
                    </div>
                    <div className="text-xs text-[#6E6459] dark:text-[#9E9384]">
                      linkedin.com/in/stuti-jain-2ab242365
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[#8C6D52] dark:text-[#C8A27A]" />
                </a>

                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between rounded-xl border border-[#E2D8C7] bg-[#FBF8F3] px-5 py-4 transition hover:border-[#9E8164] dark:border-[#2C2823] dark:bg-[#1A1815] dark:hover:border-[#8C6D52]"
                >
                  <div>
                    <div className="text-sm font-semibold text-[#1E1B18] dark:text-[#F2ECE1]">
                      GitHub
                    </div>
                    <div className="text-xs text-[#6E6459] dark:text-[#9E9384]">
                      github.com/stutij586
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[#8C6D52] dark:text-[#C8A27A]" />
                </a>

                <div className="flex items-center gap-3 rounded-xl border border-[#E2D8C7] bg-[#FBF8F3] px-5 py-4 text-sm text-[#5C5349] dark:border-[#2C2823] dark:bg-[#1A1815] dark:text-[#B5AA99]">
                  <MapPin className="h-4 w-4 shrink-0 text-[#8C6D52] dark:text-[#C8A27A]" />
                  <span>{profile.location}</span>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Editorial Compose Form */}
          <Reveal delay={80} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-[#D8CEBC] bg-[#F6F1E7]/75 p-6 sm:p-8 dark:border-[#2E2B26] dark:bg-[#1B1916]"
            >
              <div className="mb-5 flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-[#7A5B40] uppercase dark:text-[#C8A27A]">
                <Mail className="h-3.5 w-3.5" />
                <span>Send a Note</span>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-medium text-[#5C5349] dark:text-[#B5AA99]"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    placeholder="Alex Sharma"
                    className="w-full rounded-xl border border-[#D8CEBC] bg-[#FBF8F3] px-4 py-3 text-sm text-[#1E1B18] outline-none transition focus:border-[#8C6D52] dark:border-[#34302A] dark:bg-[#161513] dark:text-[#F2ECE1] dark:focus:border-[#C8A27A]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-medium text-[#5C5349] dark:text-[#B5AA99]"
                  >
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    placeholder="alex@company.com"
                    className="w-full rounded-xl border border-[#D8CEBC] bg-[#FBF8F3] px-4 py-3 text-sm text-[#1E1B18] outline-none transition focus:border-[#8C6D52] dark:border-[#34302A] dark:bg-[#161513] dark:text-[#F2ECE1] dark:focus:border-[#C8A27A]"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-medium text-[#5C5349] dark:text-[#B5AA99]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  placeholder="Share details about an internship opportunity, project collaboration, or question..."
                  className="w-full resize-y rounded-xl border border-[#D8CEBC] bg-[#FBF8F3] px-4 py-3 text-sm text-[#1E1B18] outline-none transition focus:border-[#8C6D52] dark:border-[#34302A] dark:bg-[#161513] dark:text-[#F2ECE1] dark:focus:border-[#C8A27A]"
                />
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-full bg-[#1E1B18] px-6 py-3 text-sm font-medium text-[#FBF8F3] transition hover:bg-[#3A322B] dark:bg-[#E8DEC9] dark:text-[#161513] dark:hover:bg-[#F5EFE3]"
                >
                  <Send className="h-4 w-4" />
                  Compose in Email App
                </button>
                <span className="text-xs text-[#6E6459] dark:text-[#9E9384]">
                  Opens your default email client with pre-filled details.
                </span>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
