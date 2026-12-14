import { motion } from 'framer-motion';
import { Code2 } from 'lucide-react';
import {
  ENGINEERING_MINDSET,
  LANGUAGES,
  PROFILE,
} from '../data/portfolioData.js';
import SectionHeading from './SectionHeading.jsx';

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-7xl px-4 py-14 sm:px-8 sm:py-24">
      <SectionHeading
        eyebrow="A little about me"
        title="Building useful things for the web."
        description={PROFILE.summary}
      />
      <div className="grid gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
        {ENGINEERING_MINDSET.map((item, index) => (
          <motion.article
            key={item.title}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ delay: index * 0.08 }}
            className={`rounded-2xl border border-slate-200 bg-white p-5 dark:border-white/10 dark:bg-white/3 sm:p-6 ${
              index === ENGINEERING_MINDSET.length - 1
                ? 'md:col-span-2 lg:col-span-1'
                : ''
            }`}
          >
            <span className="mb-5 inline-flex rounded-xl bg-emerald-500/10 p-3 text-emerald-600 dark:text-emerald-400">
              <Code2 size={20} />
            </span>
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
              {item.title}
            </h3>
            <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-400">
              {item.description}
            </p>
          </motion.article>
        ))}
      </div>
      <div className="mt-8 flex flex-wrap items-center gap-3">
        <span className="mr-1 text-sm font-semibold text-slate-700 dark:text-slate-300">
          Languages
        </span>
        {LANGUAGES.map((language) => (
          <span
            key={language.name}
            className="rounded-full border border-slate-200 px-3 py-1.5 text-sm text-slate-600 dark:border-white/10 dark:text-slate-400"
          >
            {language.name}{' '}
            <span className="text-slate-400">· {language.level}</span>
          </span>
        ))}
      </div>
    </section>
  );
}
