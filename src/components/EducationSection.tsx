import { useState } from 'react';
import { GraduationCap, Pencil, RotateCcw, Check } from 'lucide-react';
import type { EducationEntry } from '../data/portfolioData';

interface EducationSectionProps {
  education: EducationEntry[];
  onUpdateEducation: (updated: EducationEntry[]) => void;
  onResetEducation: () => void;
}

export function EducationSection({
  education,
  onUpdateEducation,
  onResetEducation,
}: EducationSectionProps) {
  const [isEditing, setIsEditing] = useState(false);

  const handleFieldChange = (
    id: string,
    field: keyof Pick<EducationEntry, 'degree' | 'college' | 'university' | 'academicYear'>,
    value: string
  ) => {
    const next = education.map((entry) =>
      entry.id === id ? { ...entry, [field]: value } : entry
    );
    onUpdateEducation(next);
  };

  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="border-b border-slate-800/60 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-medium text-indigo-300">Education</p>
            <h2
              id="education-heading"
              className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl"
            >
              Academic Timeline
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-400">
              Degree, college, university, and academic year fields are structured as editable
              placeholders for instant customization.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            {isEditing ? (
              <>
                <button
                  type="button"
                  onClick={() => {
                    onResetEducation();
                    setIsEditing(false);
                  }}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-900/70 px-3.5 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-slate-500 hover:text-white whitespace-nowrap shrink-0"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Reset Placeholders</span>
                </button>
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold text-white primary-gradient-btn whitespace-nowrap shrink-0"
                >
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Done Editing</span>
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => setIsEditing(true)}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-900/70 px-4 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-indigo-400/50 hover:text-white whitespace-nowrap shrink-0"
              >
                <Pencil className="h-3.5 w-3.5 text-indigo-300" aria-hidden="true" />
                <span>Edit Placeholders</span>
              </button>
            )}
          </div>
        </div>

        {/* Vertical Timeline */}
        <ol className="relative mt-10 space-y-6 before:absolute before:top-2 before:bottom-2 before:left-5 before:w-px before:bg-slate-800 sm:before:left-6">
          {education.map((entry, idx) => (
            <li key={entry.id} className="relative pl-12 sm:pl-16">
              <span
                aria-hidden="true"
                className="absolute top-1 left-0 flex h-10 w-10 items-center justify-center rounded-xl border border-indigo-500/35 bg-[#0c142a] font-mono text-xs font-semibold tabular-nums text-indigo-300 sm:h-12 sm:w-12"
              >
                {String(idx + 1).padStart(2, '0')}
              </span>

              <div className="surface-card rounded-2xl p-4 sm:p-7">
                {isEditing ? (
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <label
                        htmlFor={`edu-degree-${entry.id}`}
                        className="block text-xs font-medium text-slate-400"
                      >
                        Degree / Program
                      </label>
                      <input
                        id={`edu-degree-${entry.id}`}
                        type="text"
                        value={entry.degree}
                        onChange={(e) => handleFieldChange(entry.id, 'degree', e.target.value)}
                        className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#05070e] px-3.5 py-2.5 text-sm text-white focus:border-indigo-400 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor={`edu-college-${entry.id}`}
                        className="block text-xs font-medium text-slate-400"
                      >
                        College / School Name
                      </label>
                      <input
                        id={`edu-college-${entry.id}`}
                        type="text"
                        value={entry.college}
                        onChange={(e) => handleFieldChange(entry.id, 'college', e.target.value)}
                        className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#05070e] px-3.5 py-2.5 text-sm text-white focus:border-indigo-400 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor={`edu-university-${entry.id}`}
                        className="block text-xs font-medium text-slate-400"
                      >
                        University / Board Name
                      </label>
                      <input
                        id={`edu-university-${entry.id}`}
                        type="text"
                        value={entry.university}
                        onChange={(e) => handleFieldChange(entry.id, 'university', e.target.value)}
                        className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#05070e] px-3.5 py-2.5 text-sm text-white focus:border-indigo-400 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor={`edu-year-${entry.id}`}
                        className="block text-xs font-medium text-slate-400"
                      >
                        Academic Year
                      </label>
                      <input
                        id={`edu-year-${entry.id}`}
                        type="text"
                        value={entry.academicYear}
                        onChange={(e) => handleFieldChange(entry.id, 'academicYear', e.target.value)}
                        className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#05070e] px-3.5 py-2.5 text-sm text-white focus:border-indigo-400 focus:outline-none"
                      />
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
                      <span className="inline-flex items-center gap-1.5 text-indigo-300">
                        <GraduationCap className="h-4 w-4" aria-hidden="true" />
                        <span>{entry.status}</span>
                      </span>
                      <span className="font-mono tabular-nums text-slate-300">
                        {entry.academicYear}
                      </span>
                    </div>

                    <h3 className="mt-2 font-display text-lg font-semibold text-white break-words sm:text-xl">
                      {entry.degree}
                    </h3>

                    <p className="mt-1.5 text-sm text-slate-300 break-words">
                      <span>{entry.college}</span>
                      <span aria-hidden="true" className="mx-2 text-slate-600">
                        ·
                      </span>
                      <span className="text-slate-400">{entry.university}</span>
                    </p>

                    {entry.coursework.length > 0 ? (
                      <p className="mt-4 border-t border-slate-800/70 pt-3 text-xs leading-relaxed text-slate-400">
                        <span className="font-medium text-slate-300">Key Coursework: </span>
                        {entry.coursework.join(' · ')}
                      </p>
                    ) : null}
                  </>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
