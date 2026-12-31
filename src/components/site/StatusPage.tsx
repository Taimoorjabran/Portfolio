import Link from 'next/link';
import SiteNavbar from '@/components/site/SiteNavbar';
import Footer from '@/components/mainPage/Footer';

interface StatusPageProps {
  code: string;
  title: string;
  message: string;
  primary: { href: string; label: string };
  secondary?: { href: string; label: string };
}

// Full-page message (404, access denied) with the site navbar and footer.
export default function StatusPage({ code, title, message, primary, secondary }: StatusPageProps) {
  return (
    <>
      <SiteNavbar />
      <main className="relative isolate flex min-h-[80vh] items-center overflow-hidden bg-slate-950 px-6 pt-24 pb-16 text-white">
        <div className="absolute inset-0 -z-10 bg-grid-dark [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_70%)]" aria-hidden="true" />
        <div className="blob absolute left-1/4 top-1/4 -z-10 h-80 w-80 rounded-full bg-blue-600/25 blur-3xl" aria-hidden="true" />
        <div className="mx-auto max-w-xl text-center">
          <p className="font-display text-7xl font-bold md:text-8xl">
            <span className="bg-gradient-to-r from-cyan-300 via-blue-400 to-violet-400 bg-clip-text text-transparent">{code}</span>
          </p>
          <h1 className="mt-6 font-display text-3xl font-bold md:text-4xl">{title}</h1>
          <p className="mt-4 text-lg text-slate-400">{message}</p>
          <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href={primary.href} className="rounded-xl bg-gradient-to-r from-cyan-400 to-blue-600 px-6 py-3 font-semibold text-white shadow-lg shadow-blue-600/30">
              {primary.label}
            </Link>
            {secondary && (
              <Link href={secondary.href} className="rounded-xl border border-white/15 px-6 py-3 font-semibold text-white hover:bg-white/5">
                {secondary.label}
              </Link>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
