import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, BookOpen, Moon, Printer, Search, Sun, X } from 'lucide-react';
import { projects } from '../data/portfolioData';

export function CommandPalette({
  isOpen,
  onClose,
  theme,
  onToggleTheme,
  onOpenProject,
  onPrintResume,
}) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef(null);

  const actions = useMemo(() => {
    const sections = [
      { id: 'nav-home', group: 'Navigation', label: 'Home & Overview', hint: '#home', type: 'nav', target: '#home' },
      { id: 'nav-about', group: 'Navigation', label: 'About & Perspective', hint: '#about', type: 'nav', target: '#about' },
      { id: 'nav-skills', group: 'Navigation', label: 'Skills & Learning Roadmap', hint: '#skills', type: 'nav', target: '#skills' },
      { id: 'nav-projects', group: 'Navigation', label: 'Case Studies & Hackathons', hint: '#projects', type: 'nav', target: '#projects' },
      { id: 'nav-journey', group: 'Navigation', label: 'Journey & Education', hint: '#journey', type: 'nav', target: '#journey' },
      { id: 'nav-credentials', group: 'Navigation', label: 'Certifications & Coding Profiles', hint: '#credentials', type: 'nav', target: '#credentials' },
      { id: 'nav-resume', group: 'Navigation', label: 'Resume (ATS-Friendly)', hint: '#resume', type: 'nav', target: '#resume' },
      { id: 'nav-contact', group: 'Navigation', label: 'Contact & Correspondence', hint: '#contact', type: 'nav', target: '#contact' },
    ];

    const caseStudies = projects.map((p) => ({
      id: `case-${p.id}`,
      group: 'Case Studies',
      label: p.title,
      hint: p.status,
      type: 'project',
      project: p,
    }));

    const utilities = [
      {
        id: 'util-theme',
        group: 'Actions',
        label: theme === 'dark' ? 'Switch to Cream Editorial Light Mode' : 'Switch to Charcoal Dark Mode',
        hint: 'Theme',
        type: 'theme',
      },
      {
        id: 'util-print',
        group: 'Actions',
        label: 'Download / Print Resume (PDF)',
        hint: 'Print',
        type: 'print',
      },
    ];

    return [...sections, ...caseStudies, ...utilities];
  }, [theme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q)
    );
  }, [actions, query]);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setActiveIndex(0);
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [isOpen]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  const executeItem = (item) => {
    if (!item) return;
    onClose();
    if (item.type === 'nav') {
      const el = document.querySelector(item.target);
      el?.scrollIntoView({ behavior: 'smooth' });
    } else if (item.type === 'project') {
      onOpenProject(item.project);
    } else if (item.type === 'theme') {
      onToggleTheme();
    } else if (item.type === 'print') {
      onPrintResume();
    }
  };

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === 'Enter' && filtered[activeIndex]) {
        e.preventDefault();
        executeItem(filtered[activeIndex]);
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, filtered, activeIndex]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Command Palette"
      className="no-print fixed inset-0 z-50 flex items-start justify-center bg-[#1E1B18]/55 px-4 pt-[12vh] backdrop-blur-sm dark:bg-black/70"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-2xl border border-[#D8CEBC] bg-[#FBF8F3] shadow-2xl dark:border-[#34302A] dark:bg-[#191714]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-[#E5DCCB] px-4 py-3.5 dark:border-[#2C2823]">
          <Search className="h-4 w-4 text-[#8C6D52] dark:text-[#C8A27A]" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to section, open a case study, or toggle theme..."
            className="w-full bg-transparent text-sm text-[#1E1B18] placeholder-[#8C7F70] outline-none dark:text-[#F2ECE1] dark:placeholder-[#867B6E]"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            className="rounded-lg p-1 text-[#6E6459] hover:bg-[#EFE8DA] dark:text-[#9E9384] dark:hover:bg-[#25221D]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[56vh] overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <div className="px-4 py-8 text-center text-sm text-[#6E6459] dark:text-[#9E9384]">
              No matching destinations found.
            </div>
          ) : (
            filtered.map((item, idx) => {
              const selected = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => executeItem(item)}
                  className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-sm transition ${
                    selected
                      ? 'bg-[#EFE8DA] text-[#1E1B18] dark:bg-[#26231E] dark:text-[#F2ECE1]'
                      : 'text-[#4D443B] hover:bg-[#F4EFE4] dark:text-[#C9BFAF] dark:hover:bg-[#201E1B]'
                  }`}
                >
                  <div className="flex items-center gap-3 overflow-hidden">
                    {item.type === 'project' ? (
                      <BookOpen className="h-4 w-4 shrink-0 text-[#8C6D52] dark:text-[#C8A27A]" />
                    ) : item.type === 'theme' ? (
                      theme === 'dark' ? (
                        <Sun className="h-4 w-4 shrink-0 text-[#C8A27A]" />
                      ) : (
                        <Moon className="h-4 w-4 shrink-0 text-[#8C6D52]" />
                      )
                    ) : item.type === 'print' ? (
                      <Printer className="h-4 w-4 shrink-0 text-[#8C6D52] dark:text-[#C8A27A]" />
                    ) : (
                      <ArrowRight className="h-4 w-4 shrink-0 text-[#8C6D52] dark:text-[#C8A27A]" />
                    )}
                    <span className="truncate font-medium">{item.label}</span>
                  </div>
                  <span className="font-mono-meta ml-3 shrink-0 text-[10px] tracking-wider text-[#7D7265] uppercase dark:text-[#9E9384]">
                    {item.hint}
                  </span>
                </button>
              );
            })
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[#E5DCCB] bg-[#F4EFE4] px-4 py-2 text-[11px] text-[#6E6459] dark:border-[#2C2823] dark:bg-[#1D1B18] dark:text-[#9E9384]">
          <span>↑↓ Navigate · ↵ Select</span>
          <span className="font-mono-meta">ESC to close</span>
        </div>
      </div>
    </div>
  );
}
