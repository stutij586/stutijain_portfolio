import { ArrowUp } from 'lucide-react';
import { profile } from '../data/portfolioData';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="no-print border-t border-[#DDD3C2] bg-[#F4EFE4]/65 py-8 dark:border-[#2E2B26] dark:bg-[#141311]">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-5 sm:flex-row sm:items-center sm:px-8">
        <div>
          <p className="font-editorial text-lg font-medium text-[#1E1B18] dark:text-[#F2ECE1]">
            {profile.name}
          </p>
          <p className="text-xs text-[#6E6459] dark:text-[#9E9384]">
            © {year} {profile.name} · B.Tech CSE, Indore Institute of Science and Technology.
          </p>
        </div>

        <div className="flex items-center gap-6 text-xs font-medium text-[#5C5349] dark:text-[#B5AA99]">
          <a href="#projects" className="hover:text-[#1E1B18] dark:hover:text-[#F2ECE1]">
            Case Studies
          </a>
          <a href="#resume" className="hover:text-[#1E1B18] dark:hover:text-[#F2ECE1]">
            Resume
          </a>
          <a
            href="#home"
            className="inline-flex items-center gap-1 rounded-full border border-[#D8CEBC] bg-[#FBF8F3] px-3 py-1.5 text-[#1E1B18] transition hover:border-[#8C6D52] dark:border-[#34302A] dark:bg-[#1C1A17] dark:text-[#F2ECE1]"
          >
            Back to top <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
