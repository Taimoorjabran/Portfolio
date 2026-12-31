import Link from 'next/link';

const EXPLORE = [
  { href: '/#about', label: 'About' },
  { href: '/#projects', label: 'Work' },
  { href: '/#skills', label: 'Skills' },
  { href: '/#experience', label: 'Experience' },
  { href: '/#contact', label: 'Contact' },
];

const SERVICES = [
  { href: '/#services', label: 'AI solutions & consulting' },
  { href: '/#demo', label: 'Live AI demo' },
  { href: '/taimoor-jabran-cv.pdf', label: 'Download CV' },
];

const ACCOUNT = [
  { href: '/user/login', label: 'Sign in' },
  { href: '/user/signup', label: 'Create an account' },
  { href: '/user/forgot-password', label: 'Forgot password' },
];

function Column({ title, links }: { title: string; links: { href: string; label: string }[] }) {
  return (
    <div>
      <h4 className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-400">{title}</h4>
      <ul className="mt-4 space-y-3">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="text-slate-300 transition-colors hover:text-white">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

const Footer = () => {
  return (
    <footer className="relative isolate overflow-hidden bg-slate-950 text-slate-300">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent" aria-hidden="true" />
      <div className="absolute -top-40 left-1/2 -z-10 h-80 w-[40rem] -translate-x-1/2 rounded-full bg-blue-600/20 blur-3xl" aria-hidden="true" />

      <div className="container mx-auto grid gap-12 px-6 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-cyan-400 via-blue-500 to-violet-600 font-display font-bold text-white">
              TJ
            </span>
            <span className="font-display text-xl font-semibold text-white">Taimoor Jabran</span>
          </div>
          <p className="mt-4 max-w-sm text-slate-400">
            Senior Software Engineer building AI-powered products, from LLM assistants and RAG search to the full-stack platforms around them.
          </p>
          <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-sm text-emerald-300">
            <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
            Taking on new projects
          </p>
          <div className="mt-6 flex gap-3">
            <a
              href="https://github.com/taimoorjabran"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="grid h-10 w-10 place-items-center rounded-lg border border-white/10 text-slate-300 transition hover:border-white/30 hover:text-white"
            >
              <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 .5C5.4.5 0 6 0 12.5c0 5.3 3.4 9.8 8.2 11.4.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.5-1.3-1.1-1.6-1.1-1.6-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.4 1 3 .8.1-.7.4-1 .6-1.2-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.5-2.4 1.2-3.3-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.3 1.2a11 11 0 0 1 6 0C17 6.9 18 7.2 18 7.2c.6 1.6.2 2.8.1 3.1.8.9 1.2 2 1.2 3.3 0 4.4-2.7 5.4-5.3 5.7.4.3.7.9.7 1.9v2.8c0 .3.2.7.8.6 4.8-1.6 8.2-6.1 8.2-11.4C24 6 18.6.5 12 .5z"/></svg>
            </a>
            <a
              href="https://linkedin.com/in/taimoorjabran"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="grid h-10 w-10 place-items-center rounded-lg border border-white/10 text-slate-300 transition hover:border-white/30 hover:text-white"
            >
              <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24" aria-hidden="true"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 8.98h4v12H3v-12zm7 0h3.6v1.6h.1c.5-1 1.7-2 3.5-2 3.7 0 4.4 2.5 4.4 5.8v6.6h-4v-5.8c0-1.4 0-3.2-2-3.2s-2.3 1.5-2.3 3.1v5.9h-4v-12z"/></svg>
            </a>
            <a
              href="mailto:taimoorjabran@gmail.com"
              className="inline-flex h-10 items-center rounded-lg border border-white/10 px-4 text-sm text-slate-300 transition hover:border-white/30 hover:text-white"
            >
              taimoorjabran@gmail.com
            </a>
          </div>
        </div>

        <Column title="Explore" links={EXPLORE} />
        <Column title="Services" links={SERVICES} />
        <Column title="Account" links={ACCOUNT} />
      </div>

      <div className="border-t border-white/10">
        <div className="container mx-auto flex flex-col items-center justify-between gap-3 px-6 py-6 text-sm text-slate-500 md:flex-row">
          <p>© {new Date().getFullYear()} Taimoor Jabran. All rights reserved.</p>
          <p>Built with Next.js, TypeScript, MongoDB and Socket.IO</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
