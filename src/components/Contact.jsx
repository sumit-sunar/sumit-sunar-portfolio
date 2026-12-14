import { ArrowUpRight, BriefcaseBusiness, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolioData.js';

export default function Contact() {
  return (
    <section
      id="contact"
      className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24"
    >
      <div className="overflow-hidden rounded-3xl border border-emerald-500/20 bg-gradient-to-br from-emerald-500/10 via-white to-cyan-500/10 p-7 dark:via-[#0d1421] sm:p-12">
        <div className="grid items-center gap-8 md:grid-cols-[1fr_auto]">
          <div>
            <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-emerald-600 dark:text-emerald-400">
              Let&apos;s connect
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              Have a project or opportunity?
            </h2>
            <p className="mt-4 max-w-xl leading-7 text-slate-600 dark:text-slate-400">
              I&apos;m seeking MERN Stack or React.js internship or junior
              developer opportunities. Feel free to get in touch.
            </p>
          </div>
          <a
            href={`mailto:${PROFILE.email}`}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-500 px-5 py-3 font-semibold text-slate-950 transition hover:bg-emerald-400"
          >
            <Mail size={17} /> Email me <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
      <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-600 dark:text-slate-400">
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
          <BriefcaseBusiness size={15} /> {PROFILE.availability}
        </span>
      </div>
    </section>
  );
}
