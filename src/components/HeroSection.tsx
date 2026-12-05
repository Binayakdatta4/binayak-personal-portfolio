import { ArrowDownRight, Download, Check, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { CONTACT_INFO, PROFILE_INFO } from '../data/portfolioData';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onDownloadResume: () => void;
  resumeDownloaded: boolean;
}

export function HeroSection({ onDownloadResume, resumeDownloaded }: HeroSectionProps) {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative border-b border-slate-800/60 py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Typographic Column */}
          <div className="animate-hero-enter flex flex-col justify-between lg:col-span-7">
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-indigo-400/30 bg-indigo-500/10 px-3 py-1 text-xs font-medium text-indigo-200">
                <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
                <span>Open to SWE Internships &amp; Collaborations</span>
              </div>

              <p className="text-sm font-medium tracking-wide text-indigo-300">
                {PROFILE_INFO.department}
              </p>

              <h1
                id="hero-heading"
                className="mt-3 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl"
              >
                {PROFILE_INFO.name}
              </h1>

              <p className="mt-3 text-lg font-medium text-slate-200 sm:text-xl">
                {PROFILE_INFO.title}
                <span aria-hidden="true" className="mx-2 text-slate-600">
                  ·
                </span>
                <span className="text-slate-300">Aspiring Software Developer</span>
              </p>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300">
                {PROFILE_INFO.heroIntro}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#projects"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold text-white primary-gradient-btn whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400"
                >
                  <span>View Projects</span>
                  <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={onDownloadResume}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-700/80 bg-slate-900/70 px-6 py-3 text-sm font-semibold text-slate-100 transition-colors hover:border-indigo-400/60 hover:bg-slate-800/80 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400"
                >
                  {resumeDownloaded ? (
                    <>
                      <Check className="h-4 w-4 text-blue-400" aria-hidden="true" />
                      <span>Resume Downloaded</span>
                    </>
                  ) : (
                    <>
                      <Download className="h-4 w-4 text-indigo-300" aria-hidden="true" />
                      <span>Download Resume</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-6 border-t border-slate-800/70 pt-6 text-sm text-slate-400">
              <a
                href={CONTACT_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-400"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>GitHub</span>
              </a>
              <a
                href={CONTACT_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-400"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="inline-flex min-w-0 items-center gap-2 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-400"
              >
                <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="break-all sm:break-normal">{CONTACT_INFO.email}</span>
              </a>
              <span className="inline-flex items-center gap-1.5 text-slate-400">
                <MapPin className="h-4 w-4 shrink-0 text-indigo-300" aria-hidden="true" />
                <span>{CONTACT_INFO.location}</span>
              </span>
            </div>
          </div>

          {/* Right Profile Visual Column */}
          <div className="animate-hero-enter-delayed lg:col-span-5">
            <div className="surface-card mx-auto flex h-full max-w-md flex-col overflow-hidden rounded-2xl lg:max-w-none">
              <div className="relative aspect-square w-full overflow-hidden bg-[#0a1020] sm:aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[380px]">
                <ResilientImage
                  src={PROFILE_INFO.profileImageUrl}
                  alt={PROFILE_INFO.profileImageAlt}
                  fallbackTitle={PROFILE_INFO.name}
                  fallbackSubtitle={PROFILE_INFO.title}
                  className="h-full w-full object-cover object-top"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#050812]/90 via-[#050812]/35 to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <p className="font-display text-base font-semibold text-white">
                    {PROFILE_INFO.name}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-300">
                    B.Tech CSE · Software &amp; Embedded Systems
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width Key Highlights Strip below split */}
        <div className="mt-12 grid grid-cols-2 gap-3 border-t border-slate-800/70 pt-8 sm:gap-4 lg:grid-cols-4">
          <div className="surface-card rounded-xl p-4 sm:p-5">
            <p className="font-mono text-xl font-semibold tabular-nums text-white sm:text-2xl">04</p>
            <p className="mt-1 text-xs text-slate-400">Engineering Projects Built</p>
          </div>
          <div className="surface-card rounded-xl p-4 sm:p-5">
            <p className="font-mono text-xl font-semibold tabular-nums text-white sm:text-2xl">09</p>
            <p className="mt-1 text-xs text-slate-400">Core Technical Competencies</p>
          </div>
          <div className="surface-card rounded-xl p-4 sm:p-5">
            <p className="font-mono text-lg font-semibold tabular-nums text-white sm:text-2xl">C / Py / JS</p>
            <p className="mt-1 text-xs text-slate-400">Primary Programming Languages</p>
          </div>
          <div className="surface-card rounded-xl p-4 sm:p-5">
            <p className="font-mono text-xl font-semibold tabular-nums text-white sm:text-2xl">CSE</p>
            <p className="mt-1 text-xs text-slate-400">Undergraduate Department</p>
          </div>
        </div>
      </div>
    </section>
  );
}
