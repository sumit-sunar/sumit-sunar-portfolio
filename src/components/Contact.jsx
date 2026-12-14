import { ArrowUpRight, BriefcaseBusiness, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolioData.js';

export default function Contact() {
  return (
    <section
      id="contact"
      className="mx-auto max-w-7xl px-4 py-14 sm:px-8 sm:py-24"
    >
      <div className="overflow-hidden rounded-3xl border border-emerald-500/20 bg-linear-to-br from-emerald-500/10 via-white to-cyan-500/10 p-6 dark:via-[#0d1421] sm:p-10 lg:p-12">
        <div className="grid items-center gap-6 md:grid-cols-[1fr_auto] md:gap-8">
          <div className="min-w-0">
            <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-emerald-600 dark:text-emerald-400">
              Let&apos;s connect
            </p>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              Have a project or opportunity?
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-7 text-slate-600 dark:text-slate-400 sm:mt-4 sm:text-base">
              I&apos;m seeking MERN Stack or React.js internship or junior
              developer opportunities. Feel free to get in touch.
            </p>
          </div>
          <a
            href={`mailto:${PROFILE.email}`}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-emerald-500 px-5 py-3 font-semibold text-slate-950 transition hover:bg-emerald-400 sm:w-auto"
          >
            <Mail size={17} /> Email me <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
      <div className="mt-8 flex flex-col gap-3 text-sm text-slate-600 dark:text-slate-400 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6">
        <a
          className="transition hover:text-emerald-500"
          href={`mailto:${PROFILE.email}`}
        >
          {PROFILE.email}
        </a>
        <a
          className="transition hover:text-emerald-500"
          href={`tel:${PROFILE.phone.replaceAll(' ', '')}`}
        >
          {PROFILE.phone}
        </a>
        <span className="inline-flex items-center gap-1.5">
          <BriefcaseBusiness size={15} className="shrink-0" /> {PROFILE.availability}
        </span>
      </div>
    </section>
  );
}
