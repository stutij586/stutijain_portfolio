import { useEffect, useState } from 'react';
import { Code2, Figma, Layers, Sparkles, UserCheck, X } from 'lucide-react';

export function ProjectModal({ project, onClose }) {
  const [linkNotice, setLinkNotice] = useState('');

  useEffect(() => {
    if (!project) return;
    setLinkNotice('');

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  if (!project) return null;

  const handlePendingLink = (label) => {
    setLinkNotice(`${label} link is a placeholder right now — update it in src/data/portfolioData.js when ready.`);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-[#1E1B18]/65 p-4 backdrop-blur-sm sm:p-6 dark:bg-black/75"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[#D8CEBC] bg-[#FBF8F3] p-6 shadow-2xl sm:p-9 dark:border-[#34302A] dark:bg-[#191714]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#E5DCCB] pb-5 dark:border-[#2C2823]">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="font-mono-meta text-xs tracking-wider text-[#8C6D52] uppercase dark:text-[#C8A27A]">
                Case Study {project.index} · {project.year}
              </span>
              <span className="font-mono-meta rounded-full border border-[#CFC3AE] bg-[#F4EFE4] px-2.5 py-0.5 text-[10px] tracking-wider text-[#5C5349] uppercase dark:border-[#3A352E] dark:bg-[#23201C] dark:text-[#D5CAB9]">
                {project.status}
              </span>
            </div>
            <h3
              id="case-study-title"
              className="font-editorial mt-2 text-2xl leading-snug font-medium text-[#1E1B18] sm:text-3xl dark:text-[#F2ECE1]"
            >
              {project.title}
            </h3>
            <p className="mt-1.5 text-sm text-[#6E6459] dark:text-[#A99E8E]">
              {project.category}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#D8CEBC] bg-[#F4EFE4] text-[#4D443B] transition hover:border-[#8C6D52] hover:text-[#1E1B18] dark:border-[#34302A] dark:bg-[#221F1B] dark:text-[#C9BFAF] dark:hover:border-[#C8A27A]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* 7-Part Structured Case Study Body */}
        <div className="mt-6 space-y-6 text-sm leading-relaxed">
          {/* 1. Problem Statement */}
          <section>
            <h4 className="font-mono-meta mb-1.5 text-[11px] font-semibold tracking-[0.16em] text-[#8C6D52] uppercase dark:text-[#C8A27A]">
              01 · Problem Statement
            </h4>
            <p className="text-[#3E3730] dark:text-[#D5CAB9]">{project.problemStatement}</p>
          </section>

          {/* 2. Proposed Solution */}
          <section>
            <h4 className="font-mono-meta mb-1.5 text-[11px] font-semibold tracking-[0.16em] text-[#8C6D52] uppercase dark:text-[#C8A27A]">
              02 · Proposed Solution
            </h4>
            <p className="text-[#3E3730] dark:text-[#D5CAB9]">{project.proposedSolution}</p>
          </section>

          {/* 3. Architecture */}
          <section className="rounded-xl border border-[#E5DCCB] bg-[#F4EFE4]/70 p-4 dark:border-[#2C2823] dark:bg-[#1E1C19]">
            <h4 className="font-mono-meta mb-2.5 flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.16em] text-[#8C6D52] uppercase dark:text-[#C8A27A]">
              <Layers className="h-3.5 w-3.5" />
              03 · Proposed Architecture
            </h4>
            <ul className="space-y-2 text-[#4D443B] dark:text-[#C9BFAF]">
              {project.architecture.map((layer) => (
                <li key={layer} className="flex items-start gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8C6D52] dark:bg-[#C8A27A]" />
                  <span>{layer}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* 4. Technologies */}
          <section>
            <h4 className="font-mono-meta mb-2 text-[11px] font-semibold tracking-[0.16em] text-[#8C6D52] uppercase dark:text-[#C8A27A]">
              04 · Technologies (Planned / Conceptual Stack)
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-[#D8CEBC] bg-[#F4EFE4] px-3 py-1 text-xs font-medium text-[#3E3730] dark:border-[#322E28] dark:bg-[#221F1B] dark:text-[#DDD4C7]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </section>

          {/* 5. My Contribution (Editable Placeholder) */}
          <section className="rounded-xl border border-dashed border-[#C8B8A2] bg-[#FAF4EA] p-4 dark:border-[#4D4032] dark:bg-[#201C16]">
            <h4 className="font-mono-meta mb-1.5 flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.16em] text-[#7A5B40] uppercase dark:text-[#C8A27A]">
              <UserCheck className="h-3.5 w-3.5" />
              05 · My Contribution (Editable Placeholder)
            </h4>
            <p className="text-[#4D443B] dark:text-[#D5CAB9]">{project.myContribution}</p>
          </section>

          {/* 6. Current Status */}
          <section>
            <h4 className="font-mono-meta mb-1.5 text-[11px] font-semibold tracking-[0.16em] text-[#8C6D52] uppercase dark:text-[#C8A27A]">
              06 · Current Status
            </h4>
            <p className="text-[#3E3730] dark:text-[#D5CAB9]">{project.currentStatus}</p>
          </section>

          {/* 7. Future Scope */}
          <section>
            <h4 className="font-mono-meta mb-2 flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.16em] text-[#8C6D52] uppercase dark:text-[#C8A27A]">
              <Sparkles className="h-3.5 w-3.5" />
              07 · Future Scope &amp; Next Milestones
            </h4>
            <ul className="space-y-1.5 text-[#4D443B] dark:text-[#C9BFAF]">
              {project.futureScope.map((step) => (
                <li key={step} className="flex items-start gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8C6D52] dark:bg-[#C8A27A]" />
                  <span>{step}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Footer Links (Placeholders) */}
        <div className="mt-7 border-t border-[#E5DCCB] pt-5 dark:border-[#2C2823]">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2.5">
              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#1E1B18] px-4 py-2 text-xs font-medium text-[#FBF8F3] dark:bg-[#E8DEC9] dark:text-[#161513]"
                >
                  <Code2 className="h-3.5 w-3.5" /> GitHub Repository
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => handlePendingLink('GitHub repository')}
                  className="inline-flex items-center gap-2 rounded-full border border-dashed border-[#CFC3AE] bg-[#F4EFE4] px-4 py-2 text-xs font-medium text-[#6E6459] transition hover:border-[#8C6D52] dark:border-[#3A352E] dark:bg-[#201E1B] dark:text-[#A99E8E]"
                >
                  <Code2 className="h-3.5 w-3.5" /> GitHub Repo (Placeholder)
                </button>
              )}

              {project.figmaUrl ? (
                <a
                  href={project.figmaUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#CFC3AE] px-4 py-2 text-xs font-medium text-[#1E1B18] dark:border-[#3A352E] dark:text-[#F2ECE1]"
                >
                  <Figma className="h-3.5 w-3.5" /> Figma Prototype
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => handlePendingLink('Figma design')}
                  className="inline-flex items-center gap-2 rounded-full border border-dashed border-[#CFC3AE] bg-[#F4EFE4] px-4 py-2 text-xs font-medium text-[#6E6459] transition hover:border-[#8C6D52] dark:border-[#3A352E] dark:bg-[#201E1B] dark:text-[#A99E8E]"
                >
                  <Figma className="h-3.5 w-3.5" /> Figma Design (Placeholder)
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={onClose}
              className="text-xs font-semibold text-[#6E6459] underline underline-offset-4 hover:text-[#1E1B18] dark:text-[#A99E8E] dark:hover:text-[#F2ECE1]"
            >
              Close Case Study
            </button>
          </div>

          {linkNotice && (
            <p className="mt-3 text-xs text-[#7A5B40] dark:text-[#C8A27A]">{linkNotice}</p>
          )}
        </div>
      </div>
    </div>
  );
}
