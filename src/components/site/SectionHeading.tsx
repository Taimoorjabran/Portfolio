import React from 'react';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  accent: string;
  subtitle?: string;
  dark?: boolean;
}

// Shared section header: small eyebrow label, title with a gradient accent word, optional subtitle.
export default function SectionHeading({ eyebrow, title, accent, subtitle, dark = false }: SectionHeadingProps) {
  return (
    <div className="mx-auto mb-14 max-w-2xl text-center">
      <span
        className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] ${
          dark ? 'bg-white/10 text-cyan-300 ring-1 ring-white/15' : 'bg-blue-600/10 text-blue-700 ring-1 ring-blue-600/15'
        }`}
      >
        <span className={`h-1.5 w-1.5 rounded-full ${dark ? 'bg-cyan-300' : 'bg-blue-600'}`} aria-hidden="true" />
        {eyebrow}
      </span>
      <h2 className={`mt-5 font-display text-3xl font-bold tracking-tight md:text-5xl ${dark ? 'text-white' : 'text-slate-900'}`}>
        {title} <span className="text-gradient">{accent}</span>
      </h2>
      {subtitle && <p className={`mt-4 text-lg ${dark ? 'text-slate-300' : 'text-slate-600'}`}>{subtitle}</p>}
    </div>
  );
}
