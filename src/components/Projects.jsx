import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Github } from "lucide-react";
import { PROJECTS } from "../data/portfolioData.js";
import SectionHeading from "./SectionHeading.jsx";

export default function Projects() {
  return (
    <section
      id="projects"
      className="mx-auto max-w-7xl px-4 py-14 sm:px-8 sm:py-24"
    >
      <SectionHeading
        eyebrow="Selected work"
        title="Projects"
        description="A selection of projects where I’ve put my skills into practice."
      />
      <div className="space-y-6">
        {PROJECTS.map((project, index) => (
          <motion.article
            key={project.id}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ delay: index * 0.06 }}
            className={`rounded-2xl border bg-white p-5 dark:bg-[#0d1421] sm:p-8 ${
              project.featured
                ? "border-emerald-500/30"
                : "border-slate-200 dark:border-white/10"
            }`}
          >
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row">
              <div className="min-w-0">
                <p className="mb-2 font-mono text-xs uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                  {project.badge}
                </p>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white sm:text-2xl">
                  {project.title}
                </h3>
                <p className="mt-3 max-w-3xl leading-7 text-slate-600 dark:text-slate-400">
                  {project.tagline}
                </p>
              </div>
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                aria-label={`View ${project.title} on GitHub`}
                className="inline-flex shrink-0 items-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:border-emerald-500 hover:text-emerald-600 dark:border-white/10 dark:text-slate-300 dark:hover:text-emerald-300"
              >
                <Github size={16} /> Source <ArrowUpRight size={15} />
              </a>
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              {project.stack.map((item) => (
                <span
                  key={item}
                  className="rounded-md bg-slate-100 px-2.5 py-1 text-xs text-slate-600 dark:bg-white/6 dark:text-slate-400"
                >
                  {item}
                </span>
              ))}
            </div>
            <ul className="mt-6 grid gap-3 md:grid-cols-2">
              {project.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="flex min-w-0 gap-2 text-sm leading-6 text-slate-600 dark:text-slate-400"
                >
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                  <span className="wrap-break-word">{highlight}</span>
                </li>
              ))}
            </ul>
            <details className="group mt-6 border-t border-slate-200 pt-4 dark:border-white/10">
              <summary className="flex cursor-pointer list-none items-center gap-2 text-sm font-semibold text-slate-700 marker:hidden dark:text-slate-300">
                <span className="transition group-open:rotate-90">
                  <ArrowRight size={15} />
                </span>
                Architecture details
              </summary>
              <div className="mt-4 space-y-4 text-sm leading-6 text-slate-600 dark:text-slate-400">
                <p>{project.architecture.overview}</p>
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {project.architecture.flow.map((step) => (
                    <div
                      key={step.layer}
                      className="rounded-xl bg-slate-50 p-4 dark:bg-white/4"
                    >
                      <h4 className="font-semibold text-slate-800 dark:text-slate-200">
                        {step.layer}
                      </h4>
                      <p className="mt-2">{step.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            </details>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
