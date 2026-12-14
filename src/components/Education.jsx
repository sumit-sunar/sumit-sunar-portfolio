import { GraduationCap } from 'lucide-react';
import { EDUCATION } from '../data/portfolioData.js';
import SectionHeading from './SectionHeading.jsx';

export default function Education() {
  return (
    <section
      id="education"
      className="border-y border-slate-200 bg-slate-100/70 dark:border-white/5 dark:bg-white/2"
    >
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-8 sm:py-24">
        <SectionHeading
          eyebrow="Learning & growth"
          title="Education"
          description="My academic background and ongoing learning."
        />
        <div className="grid gap-4 sm:gap-5 md:grid-cols-2">
          {EDUCATION.map((item) => (
            <article
              key={item.id}
              className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-white/10 dark:bg-[#0d1421] sm:p-6"
            >
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-300">
                  {item.period}
                </span>
                <GraduationCap size={20} className="shrink-0 text-emerald-500" />
              </div>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                {item.status}
              </p>
              <h3 className="mt-1 text-lg font-bold text-slate-900 dark:text-white">
                {item.title}
              </h3>
              <p className="mt-1 text-sm font-medium text-slate-600 dark:text-slate-300">
                {item.institution}
              </p>
              <p className="mt-4 text-sm leading-6 text-slate-600 dark:text-slate-400">
                {item.description}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md bg-slate-100 px-2.5 py-1 text-xs text-slate-600 dark:bg-white/6 dark:text-slate-400"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
