import { useState } from 'react';
import { Command, Menu, Moon, Sun, X } from 'lucide-react';
import { profile } from '../data/portfolioData';

const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Case Studies' },
  { href: '#journey', label: 'Journey' },
  { href: '#credentials', label: 'Credentials' },
  { href: '#resume', label: 'Resume' },
  { href: '#contact', label: 'Contact' },
];

export function Navbar({ theme, onToggleTheme, onOpenPalette }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="no-print sticky top-0 z-30 border-b border-[#DDD3C2] bg-[#FBF8F3]/92 backdrop-blur-md transition-colors dark:border-[#2E2B26] dark:bg-[#161513]/92">
      {/* Subtle top masthead strip */}
      <div className="hidden border-b border-[#E9E0D1] bg-[#F4EFE4] py-1.5 text-[11px] text-[#6E6459] sm:block dark:border-[#26231F] dark:bg-[#1B1916] dark:text-[#9E9384]">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 sm:px-8">
          <span className="font-mono-meta tracking-[0.14em] uppercase">{profile.editionNote}</span>
          <span className="font-mono-meta tracking-[0.12em] uppercase">
            {profile.academicYear} · Open to Internships
          </span>
        </div>
      </div>

      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a
          href="#home"
          className="group flex items-baseline gap-2.5 text-[#1E1B18] dark:text-[#F2ECE1]"
        >
          <span className="font-editorial text-2xl font-medium tracking-tight">
            {profile.name}
          </span>
          <span className="font-mono-meta hidden text-[11px] tracking-widest text-[#8C6D52] uppercase md:inline dark:text-[#C8A27A]">
            / Portfolio
          </span>
        </a>

        {/* Desktop links */}
        <div className="hidden items-center gap-6 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#5C5349] transition-colors hover:text-[#1E1B18] dark:text-[#B5AA99] dark:hover:text-[#F2ECE1]"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenPalette}
            aria-label="Open command palette"
            className="inline-flex items-center gap-2 rounded-full border border-[#D8CEBC] bg-[#F4EFE4] px-3 py-1.5 text-xs font-medium text-[#4D443B] transition hover:border-[#8C6D52] hover:text-[#1E1B18] dark:border-[#34302A] dark:bg-[#201E1B] dark:text-[#C9BFAF] dark:hover:border-[#C8A27A] dark:hover:text-[#F2ECE1]"
          >
            <Command className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Navigate</span>
            <kbd className="font-mono-meta hidden rounded bg-[#E8DFCE] px-1.5 py-0.5 text-[10px] text-[#5C5349] sm:inline dark:bg-[#2B2823] dark:text-[#A99E8E]">
              Ctrl K
            </kbd>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light editorial theme' : 'Switch to dark charcoal theme'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#D8CEBC] bg-[#F4EFE4] text-[#4D443B] transition hover:border-[#8C6D52] hover:text-[#1E1B18] dark:border-[#34302A] dark:bg-[#201E1B] dark:text-[#C9BFAF] dark:hover:border-[#C8A27A] dark:hover:text-[#F2ECE1]"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#D8CEBC] bg-[#F4EFE4] text-[#4D443B] lg:hidden dark:border-[#34302A] dark:bg-[#201E1B] dark:text-[#C9BFAF]"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="border-t border-[#DDD3C2] bg-[#FBF8F3] px-5 py-4 lg:hidden dark:border-[#2E2B26] dark:bg-[#161513]">
          <div className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="border-b border-[#EFE8DA] pb-2 text-sm font-medium text-[#4D443B] dark:border-[#26231F] dark:text-[#C9BFAF]"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
