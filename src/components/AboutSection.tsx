import { ABOUT_INFO } from '../data/portfolioData';

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-slate-800/60 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Narrative Column */}
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-indigo-300">About Me</p>
            <h2
              id="about-heading"
              className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl"
            >
              {ABOUT_INFO.heading}
            </h2>

            <div className="mt-5 space-y-4 text-base leading-relaxed text-slate-300">
              {ABOUT_INFO.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>

          {/* 4 Focus Areas */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {ABOUT_INFO.focusAreas.map((area, index) => (
              <div
                key={area.label}
                className="surface-card flex flex-col justify-between rounded-xl p-6"
              >
                <div>
                  <span className="font-mono text-xs font-medium tabular-nums text-indigo-300">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className="mt-2 font-display text-lg font-semibold text-white">
                    {area.label}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">{area.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
