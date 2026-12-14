import { ArrowUpRight } from 'lucide-react';
import About from './components/About.jsx';
import Contact from './components/Contact.jsx';
import Education from './components/Education.jsx';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Projects from './components/Projects.jsx';
import Skills from './components/Skills.jsx';
import { NAV_LINKS, PROFILE } from './data/portfolioData.js';
import { useActiveSection } from './hooks/useActiveSection.js';
import { useTheme } from './hooks/useTheme.js';

const sectionIds = NAV_LINKS.map(({ id }) => id);

export default function App() {
  const activeSection = useActiveSection(sectionIds);
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen overflow-x-clip bg-white text-slate-900 dark:bg-[#090d16] dark:text-slate-100">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-emerald-500 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-slate-950"
      >
        Skip to content
      </a>
      <Header
        activeSection={activeSection}
        theme={theme}
        toggleTheme={toggleTheme}
      />
      <main id="main-content">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Contact />
      </main>
      <footer className="border-t border-slate-200 px-4 py-6 dark:border-white/10 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 text-center text-xs text-slate-500 sm:flex-row sm:text-left">
          <span>
            © {new Date().getFullYear()} {PROFILE.name}. Built with React.
          </span>
          <a href="#home" className="transition hover:text-emerald-500">
            Back to top <ArrowUpRight size={13} className="inline" />
          </a>
        </div>
      </footer>
    </div>
  );
}
