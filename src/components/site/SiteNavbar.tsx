'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBars, faTimes, faArrowRight } from '@fortawesome/free-solid-svg-icons';

const LINKS = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Work' },
  { id: 'services', label: 'Services' },
  { id: 'demo', label: 'AI Demo' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
];

type SessionUser = { email?: string | null; role?: string } | null;

export default function SiteNavbar() {
  const pathname = usePathname();
  const onHome = pathname === '/';
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const [user, setUser] = useState<SessionUser | undefined>(undefined);

  useEffect(() => {
    let cancelled = false;
    fetch('/api/auth/session')
      .then((r) => (r.ok ? r.json() : null))
      .then((s) => !cancelled && setUser(s?.user ?? null))
      .catch(() => !cancelled && setUser(null));
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Highlight the section in view (home page only).
  useEffect(() => {
    if (!onHome) return;
    const sections = LINKS.map((l) => document.getElementById(l.id)).filter(Boolean) as HTMLElement[];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: '-40% 0px -55% 0px', threshold: [0, 0.25, 0.5] },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [onHome]);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const goTo = (id: string) => (e: React.MouseEvent) => {
    setOpen(false);
    if (!onHome) return; // let the link navigate to /#id
    const el = document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    el.scrollIntoView({ behavior: 'smooth' });
    history.replaceState(null, '', `#${id}`);
  };

  const solid = scrolled || !onHome || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        solid ? 'bg-slate-950/80 backdrop-blur-xl border-b border-white/10 shadow-lg shadow-black/10' : 'bg-transparent border-b border-transparent'
      }`}
    >
      <nav className="container mx-auto flex h-16 items-center justify-between px-6" aria-label="Main">
        <Link href="/" onClick={goTo('hero')} className="group flex items-center gap-3" aria-label="Taimoor Jabran, home">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-cyan-400 via-blue-500 to-violet-600 font-display text-sm font-bold text-white shadow-lg shadow-blue-500/30 transition-transform group-hover:scale-105">
            TJ
          </span>
          <span className="leading-tight">
            <span className="block font-display text-base font-semibold text-white">Taimoor Jabran</span>
            <span className="block text-[11px] uppercase tracking-[0.18em] text-cyan-300/80">AI · Full-stack Engineering</span>
          </span>
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {LINKS.map((l) => (
            <li key={l.id}>
              <Link
                href={`/#${l.id}`}
                onClick={goTo(l.id)}
                aria-current={onHome && active === l.id ? 'true' : undefined}
                className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  onHome && active === l.id ? 'bg-white/10 text-white' : 'text-slate-300 hover:bg-white/5 hover:text-white'
                }`}
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 lg:flex">
          {user ? (
            <Link href="/dashboard" className="rounded-lg px-3 py-2 text-sm font-medium text-slate-200 hover:bg-white/5 hover:text-white">
              Dashboard
            </Link>
          ) : (
            <Link
              href="/user/login"
              className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                pathname === '/user/login' ? 'text-white' : 'text-slate-300 hover:bg-white/5 hover:text-white'
              }`}
            >
              Sign in
            </Link>
          )}
          <Link
            href="/#contact"
            onClick={goTo('contact')}
            className="group inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-cyan-400 to-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-blue-600/30 transition hover:shadow-blue-500/50"
          >
            Book a call
            <FontAwesomeIcon icon={faArrowRight} className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="grid h-10 w-10 place-items-center rounded-lg text-slate-200 hover:bg-white/10 lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          <FontAwesomeIcon icon={open ? faTimes : faBars} className="h-5 w-5" />
        </button>
      </nav>

      {open && (
        <div id="mobile-menu" className="border-t border-white/10 bg-slate-950/95 px-6 pb-6 pt-2 lg:hidden">
          <ul className="flex flex-col">
            {LINKS.map((l) => (
              <li key={l.id}>
                <Link href={`/#${l.id}`} onClick={goTo(l.id)} className="block rounded-lg px-3 py-3 text-base text-slate-200 hover:bg-white/5">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-4 grid grid-cols-2 gap-3">
            <Link
              href={user ? '/dashboard' : '/user/login'}
              className="rounded-lg border border-white/15 px-4 py-3 text-center text-sm font-semibold text-white hover:bg-white/5"
            >
              {user ? 'Dashboard' : 'Sign in'}
            </Link>
            <Link
              href="/#contact"
              onClick={goTo('contact')}
              className="rounded-lg bg-gradient-to-r from-cyan-400 to-blue-600 px-4 py-3 text-center text-sm font-semibold text-white"
            >
              Book a call
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
