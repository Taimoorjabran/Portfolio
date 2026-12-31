import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight, faWandMagicSparkles, faChevronDown } from '@fortawesome/free-solid-svg-icons';
import { PORTFOLIO_HEADING, PROFESSIONAL_EXPERIENCE } from '@/app/constants';

interface HeroSectionProps {
  scrollToSection: (id: string) => void;
}

const ROTATING = ['AI assistants', 'RAG search', 'SaaS platforms', 'automation'];

const CONSOLE_STEPS = [
  { prompt: 'Summarize this week’s support tickets', reply: '3 themes found · 2 bugs flagged for the team' },
  { prompt: 'Draft a reply from our refund policy', reply: 'Draft ready · cites “Refunds, section 2”' },
  { prompt: 'Which campaigns underperformed?', reply: '2 campaigns below target · suggestions attached' },
];

const STATS = [
  { value: '6+', label: 'Years shipping' },
  { value: '15+', label: 'Projects delivered' },
  { value: '100%', label: 'Client satisfaction' },
];

const companies = Array.from(new Set(PROFESSIONAL_EXPERIENCE.map((e) => e.company)));

const HeroSection: React.FC<HeroSectionProps> = ({ scrollToSection }) => {
  const [word, setWord] = useState(0);
  const [step, setStep] = useState(0);
  const [typed, setTyped] = useState('');

  useEffect(() => {
    const id = setInterval(() => setWord((w) => (w + 1) % ROTATING.length), 2200);
    return () => clearInterval(id);
  }, []);

  // Decorative console: types a prompt, shows the reply, then moves to the next example.
  useEffect(() => {
    const { prompt } = CONSOLE_STEPS[step];
    let i = 0;
    setTyped('');
    const typer = setInterval(() => {
      i += 1;
      setTyped(prompt.slice(0, i));
      if (i >= prompt.length) clearInterval(typer);
    }, 38);
    const next = setTimeout(() => setStep((s) => (s + 1) % CONSOLE_STEPS.length), prompt.length * 38 + 2800);
    return () => {
      clearInterval(typer);
      clearTimeout(next);
    };
  }, [step]);

  const replyVisible = typed.length === CONSOLE_STEPS[step].prompt.length;

  return (
    <section id="hero" className="relative isolate overflow-hidden bg-slate-950 pt-28 pb-16 text-white md:pt-36" style={{ minHeight: '100vh' }}>
      {/* Background: grid, glow and aurora */}
      <div className="absolute inset-0 -z-10 bg-grid-dark [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_75%)]" aria-hidden="true" />
      <div className="blob absolute -left-32 top-10 -z-10 h-[28rem] w-[28rem] rounded-full bg-blue-600/30 blur-3xl" aria-hidden="true" />
      <div className="blob blob-delay absolute -right-24 top-40 -z-10 h-[24rem] w-[24rem] rounded-full bg-violet-600/25 blur-3xl" aria-hidden="true" />
      <div className="blob blob-delay-2 absolute bottom-0 left-1/3 -z-10 h-[20rem] w-[20rem] rounded-full bg-cyan-500/20 blur-3xl" aria-hidden="true" />

      <div className="container relative mx-auto px-6">
        <div className="grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="text-center lg:text-left">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-1.5 text-sm font-medium text-emerald-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              Open to senior roles and AI consulting projects
            </span>

            <p className="mt-8 text-sm font-semibold uppercase tracking-[0.25em] text-slate-400">Taimoor Jabran · Senior Software Engineer</p>
            <h1 className="mt-4 font-display text-[2.6rem] font-bold leading-[1.05] tracking-tight sm:text-6xl xl:text-7xl">
              I build{' '}
              <span className="bg-gradient-to-r from-cyan-300 via-blue-400 to-violet-400 bg-clip-text text-transparent whitespace-nowrap">AI-powered</span>
              <br className="hidden md:block" /> products that ship.
            </h1>

            <p className="mt-6 text-xl text-slate-300 md:text-2xl">
              Specialising in{' '}
              <span key={word} className="inline-block animate-fade-up font-semibold text-white">
                {ROTATING[word]}
              </span>
            </p>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-slate-400 lg:mx-0">{PORTFOLIO_HEADING}</p>

            <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row lg:justify-start">
              <button
                onClick={() => scrollToSection('projects')}
                className="group inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-600 px-7 py-4 font-semibold text-white shadow-xl shadow-blue-600/30 transition hover:shadow-blue-500/50"
              >
                Explore my work
                <FontAwesomeIcon icon={faArrowRight} className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
              <button
                onClick={() => scrollToSection('demo')}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-7 py-4 font-semibold text-white backdrop-blur transition hover:bg-white/10"
              >
                <FontAwesomeIcon icon={faWandMagicSparkles} className="h-4 w-4 text-cyan-300" />
                Try the AI demo
              </button>
            </div>

            <dl className="mt-12 grid max-w-xl grid-cols-3 gap-3 mx-auto lg:mx-0">
              {STATS.map((s) => (
                <div key={s.label} className="rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-4 backdrop-blur">
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="font-display text-3xl font-bold text-white">{s.value}</dd>
                  <dd className="mt-1 text-xs text-slate-400 md:text-sm">{s.label}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Portrait with a decorative AI console */}
          <div className="relative mx-auto w-full max-w-md">
            <div className="absolute -inset-4 -z-10 rounded-[2.5rem] bg-gradient-to-br from-cyan-400/30 via-blue-600/20 to-violet-600/30 blur-2xl" aria-hidden="true" />
            <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-b from-white/10 to-white/[0.02] p-3 shadow-2xl">
              <div className="relative aspect-[4/4.2] overflow-hidden rounded-[1.5rem] bg-slate-900">
                <Image src="/images/profile.png" alt="Taimoor Jabran" fill priority quality={90} sizes="(min-width: 1024px) 420px, 90vw" className="object-cover" />
                <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-slate-950/90 to-transparent" />
              </div>
            </div>

            <div
              className="absolute -bottom-10 left-1/2 w-[92%] -translate-x-1/2 rounded-2xl border border-white/10 bg-slate-900/85 p-4 shadow-2xl backdrop-blur-xl sm:-left-10 sm:w-80 sm:translate-x-0"
              aria-hidden="true"
            >
              <div className="mb-3 flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-300/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                <span className="ml-2 text-[11px] uppercase tracking-widest text-slate-500">assistant</span>
              </div>
              <p className="min-h-[2.5rem] font-mono text-[13px] text-slate-200">
                <span className="text-cyan-300">›</span> {typed}
                {!replyVisible && <span className="ml-0.5 inline-block h-4 w-1.5 translate-y-0.5 animate-pulse bg-cyan-300" />}
              </p>
              <p className={`mt-2 font-mono text-[13px] text-emerald-300 transition-opacity duration-500 ${replyVisible ? 'opacity-100' : 'opacity-0'}`}>
                ✓ {CONSOLE_STEPS[step].reply}
              </p>
            </div>

            <div className="absolute -right-3 top-8 hidden rounded-xl border border-white/10 bg-slate-900/80 px-3 py-2 text-xs font-medium text-slate-200 shadow-xl backdrop-blur sm:block" aria-hidden="true">
              <span className="text-violet-300">◆</span> LLM agents &amp; MCP
            </div>
            <div className="absolute -right-6 top-28 hidden rounded-xl border border-white/10 bg-slate-900/80 px-3 py-2 text-xs font-medium text-slate-200 shadow-xl backdrop-blur sm:block" aria-hidden="true">
              <span className="text-cyan-300">◆</span> Next.js · Node · .NET
            </div>
          </div>
        </div>

        <div className="mt-24 border-t border-white/10 pt-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-500">Engineering experience at</p>
          <ul className="mt-5 flex flex-wrap items-center justify-center gap-x-12 gap-y-4">
            {companies.map((c) => (
              <li key={c} className="font-display text-xl font-semibold text-slate-400 transition-colors hover:text-white">
                {c}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <button
        onClick={() => scrollToSection('about')}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 animate-bounce text-slate-500 hover:text-white md:block"
        aria-label="Scroll to About"
      >
        <FontAwesomeIcon icon={faChevronDown} className="h-5 w-5" />
      </button>
    </section>
  );
};

export default HeroSection;
