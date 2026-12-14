import { useState } from 'react';
import { SKILL_GROUPS, SKILL_TABS } from '../data/portfolioData.js';
import SectionHeading from './SectionHeading.jsx';

export default function Skills() {
  const [activeFilter, setActiveFilter] = useState('all');
  const groups = SKILL_GROUPS.filter(
    (group) => activeFilter === 'all' || group.filterKey === activeFilter
  );

  return (
    <section
      id="skills"
      className="border-y border-slate-200 bg-slate-100/70 dark:border-white/5 dark:bg-white/2"
    >
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-8 sm:py-24">
        <SectionHeading
          eyebrow="What I work with"
          title="Skills & technologies"
          description="Tools and technologies I use to build responsive interfaces and reliable web applications."
        />
        <div className="mb-7 flex flex-wrap gap-2">
          {SKILL_TABS.map((tab) => (
            <button
              type="button"
              key={tab.id}
              onClick={() => setActiveFilter(tab.id)}
              aria-pressed={activeFilter === tab.id}
              className={`rounded-full px-3.5 py-2 text-xs font-medium transition sm:px-4 sm:text-sm ${
                activeFilter === tab.id
                  ? 'bg-emerald-500 text-slate-950'
                  : 'border border-slate-300 text-slate-600 hover:border-emerald-500 dark:border-white/10 dark:text-slate-400'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <div className="grid gap-4 sm:gap-5 md:grid-cols-2">
          {groups.map((group) => (
            <article
              key={group.id}
              className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-white/10 dark:bg-[#0d1421] sm:p-6"
            >
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                {group.title}
              </h3>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                {group.subtitle}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs text-slate-700 dark:bg-white/6 dark:text-slate-300 sm:px-3 sm:py-1.5 sm:text-sm"
                  >
                    {skill}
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
