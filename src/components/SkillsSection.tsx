import { useState } from 'react';
import {
  TECHNICAL_SKILLS,
  type SkillCategory,
} from '../data/portfolioData';
import { filterSkillsByCategory } from '../utils/portfolioLogic';

const SKILL_CATEGORIES: SkillCategory[] = [
  'All',
  'Languages',
  'Web & Database',
  'Core CS & Tools',
];

export function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<SkillCategory>('All');
  const visibleSkills = filterSkillsByCategory(TECHNICAL_SKILLS, selectedCategory);

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-b border-slate-800/60 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-medium text-indigo-300">Technical Skills</p>
            <h2
              id="skills-heading"
              className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl"
            >
              Languages, Tools &amp; Core Foundations
            </h2>
          </div>

          {/* Interactive Category Filter Control */}
          <div
            role="group"
            aria-label="Filter skills by category"
            className="flex flex-wrap items-center gap-1 rounded-xl border border-slate-800 bg-[#080d1a] p-1"
          >
            {SKILL_CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setSelectedCategory(category)}
                  className={`min-h-[36px] rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400 ${
                    isActive
                      ? 'bg-indigo-600/90 text-white'
                      : 'text-slate-400 hover:text-slate-100'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visibleSkills.map((skill) => (
            <article
              key={skill.id}
              className="surface-card-interactive flex flex-col justify-between rounded-2xl p-6"
            >
              <div>
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="font-display text-lg font-semibold text-white">
                    {skill.name}
                  </h3>
                  <span className="font-mono text-xs font-medium tabular-nums text-indigo-300">
                    {skill.proficiency}%
                  </span>
                </div>

                <p className="mt-1 text-xs text-slate-400">{skill.category}</p>

                <div
                  role="progressbar"
                  aria-label={`${skill.name} proficiency`}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={skill.proficiency}
                  className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-slate-800/90"
                >
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-blue-500 via-indigo-500 to-violet-500 transition-transform duration-500 ease-out origin-left"
                    style={{ width: `${skill.proficiency}%` }}
                  />
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-slate-300">{skill.summary}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
