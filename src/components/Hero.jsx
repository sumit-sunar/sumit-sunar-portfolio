import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowDownRight,
  ArrowUpRight,
  Code2,
  FileText,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from "lucide-react";
import { HERO_CODE_TABS, PROFILE } from "../data/portfolioData.js";

export default function Hero() {
  const [activeTab, setActiveTab] = useState(HERO_CODE_TABS[0]);

  return (
    <section
      id="home"
      className="relative isolate overflow-hidden bg-grid-pattern"
    >
      <div className="pointer-events-none absolute -right-36 -top-32 -z-10 h-96 w-96 rounded-full bg-emerald-500/10 blur-3xl" />
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 pt-8 pb-16 sm:px-8 sm:pt-12 sm:pb-20 lg:min-h-[calc(100vh-4.25rem)] lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 lg:pt-10 lg:pb-16">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/5 px-3.5 py-2 text-xs font-medium text-emerald-700 dark:text-emerald-300">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            {PROFILE.availability}
          </div>
          <p className="mb-3 font-mono text-sm text-slate-500 dark:text-slate-400">
            Hello, I&apos;m
          </p>
          <h1 className="text-5xl font-extrabold tracking-tight text-slate-950 dark:text-white sm:text-6xl lg:text-7xl">
            Sumit
            <span className="block bg-linear-to-r from-emerald-500 to-cyan-500 bg-clip-text text-transparent">
              Sunar.
            </span>
          </h1>
          <p className="mt-5 text-xl font-semibold text-slate-700 dark:text-slate-200 sm:text-2xl">
            {PROFILE.role}
          </p>
          <p className="mt-5 max-w-xl leading-7 text-slate-600 dark:text-slate-400">
            {PROFILE.summary}
          </p>
          <div className="mt-6 flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
            <MapPin size={16} className="text-emerald-500" />
            {PROFILE.location} <span aria-hidden="true">·</span>{" "}
            {PROFILE.locationNote}
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
            >
              View my work <ArrowDownRight size={17} />
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-emerald-500 hover:text-emerald-600 dark:border-white/15 dark:text-slate-200 dark:hover:text-emerald-300"
            >
              Get in touch <Mail size={16} />
            </a>
          </div>
          <div className="mt-7 flex flex-wrap items-center gap-4">
            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
              className="text-slate-500 transition hover:text-emerald-500 dark:text-slate-400"
            >
              <Github size={20} />
            </a>
            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn profile"
              className="text-slate-500 transition hover:text-emerald-500 dark:text-slate-400"
            >
              <Linkedin size={20} />
            </a>
            <span
              className="h-4 w-px bg-slate-200 dark:bg-white/10"
              aria-hidden="true"
            />
            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="Open Sumit Sunar resume PDF in a new tab"
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 px-3.5 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-emerald-500 hover:text-emerald-600 dark:border-white/15 dark:text-slate-200 dark:hover:text-emerald-300"
            >
              <FileText size={14} className="text-emerald-500" />
              Resume
              <ArrowUpRight size={13} />
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.12 }}
          className="w-full min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl shadow-slate-900/5 dark:border-white/10 dark:bg-[#0d1421] dark:shadow-black/20"
        >
          <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3 dark:border-white/10">
            <div className="flex gap-1.5" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
            </div>
            <Code2 size={16} className="text-slate-400" />
          </div>
          <div className="flex flex-wrap gap-1 border-b border-slate-200 px-3 pt-2 dark:border-white/10">
            {HERO_CODE_TABS.map((tab) => (
              <button
                type="button"
                key={tab.id}
                onClick={() => setActiveTab(tab)}
                aria-pressed={activeTab.id === tab.id}
                className={`whitespace-nowrap rounded-t-lg px-3 py-2 font-mono text-xs ${
                  activeTab.id === tab.id
                    ? "bg-slate-100 text-emerald-700 dark:bg-white/5 dark:text-emerald-300"
                    : "text-slate-500 hover:text-slate-800 dark:text-slate-500 dark:hover:text-slate-200"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
          <pre className="h-[clamp(18rem,50vh,27rem)] overflow-y-auto overflow-x-hidden whitespace-pre-wrap wrap-break-word p-4 font-mono text-xs leading-[1.6] text-slate-700 dark:text-slate-300 sm:h-126 sm:p-5">
            <code>{activeTab.code}</code>
          </pre>
        </motion.div>
      </div>
    </section>
  );
}
