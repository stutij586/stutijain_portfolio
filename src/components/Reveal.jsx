import { useEffect, useRef, useState } from 'react';

export function Reveal({ children, className = '', delay = 0 }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
      className={`reveal-section ${visible ? 'is-visible' : ''} ${className}`}
    >
      {children}
    </div>
  );
}

export function SectionHeader({ number, kicker, title, subtitle }) {
  return (
    <div className="mb-10 border-b border-[#DDD3C2] pb-6 dark:border-[#2E2B26]">
      <div className="mb-2 flex items-center gap-3">
        <span className="font-mono-meta text-xs tracking-[0.18em] text-[#8C6D52] uppercase dark:text-[#C8A27A]">
          {number}
        </span>
        <span className="h-px w-8 bg-[#CBBFA9] dark:bg-[#3A352E]" />
        <span className="font-mono-meta text-xs tracking-[0.16em] text-[#6E6459] uppercase dark:text-[#A99E8E]">
          {kicker}
        </span>
      </div>
      <h2 className="font-editorial text-3xl font-medium tracking-tight text-[#1E1B18] sm:text-4xl lg:text-[2.65rem] dark:text-[#F2ECE1]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 max-w-2xl text-[0.98rem] leading-relaxed text-[#5C5349] dark:text-[#B5AA99]">
          {subtitle}
        </p>
      )}
    </div>
  );
}
