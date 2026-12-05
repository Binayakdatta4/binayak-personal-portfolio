import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { CONTACT_INFO, PROFILE_INFO } from '../data/portfolioData';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-800/70 bg-[#04060c] py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <p className="font-display text-sm font-semibold text-white">{PROFILE_INFO.name}</p>
          <p className="mt-1 text-xs text-slate-400">
            &copy; {currentYear} {PROFILE_INFO.name}. All rights reserved.
          </p>
          <p className="mt-1.5 inline-flex items-center gap-1.5 rounded-full border border-indigo-500/25 bg-indigo-500/10 px-2.5 py-0.5 text-[11px] font-medium text-indigo-300">
            <span className="h-1.5 w-1.5 rounded-full bg-indigo-400" aria-hidden="true" />
            Portfolio Updated — December 2026
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-xs text-slate-400">
          <a
            href={CONTACT_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
            <span>GitHub</span>
          </a>
          <a
            href={CONTACT_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
          >
            <Linkedin className="h-4 w-4" aria-hidden="true" />
            <span>LinkedIn</span>
          </a>
          <a
            href={`mailto:${CONTACT_INFO.email}`}
            aria-label="Email Binayak Datta"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            <span>Email</span>
          </a>
          <a
            href="#home"
            className="inline-flex items-center gap-1 rounded-lg border border-slate-800 px-3 py-1.5 text-slate-300 transition-colors hover:border-indigo-500/40 hover:text-white"
          >
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Top</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
