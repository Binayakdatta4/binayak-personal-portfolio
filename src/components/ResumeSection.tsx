import { useEffect, useState } from 'react';
import { Check, Download, Eye, FileText, X } from 'lucide-react';
import {
  ABOUT_INFO,
  CONTACT_INFO,
  PROFILE_INFO,
  PROJECTS_DATA,
  TECHNICAL_SKILLS,
  type EducationEntry,
} from '../data/portfolioData';

interface ResumeSectionProps {
  education: EducationEntry[];
  onDownloadResume: () => void;
  resumeDownloaded: boolean;
  lastFilename: string | null;
}

export function ResumeSection({
  education,
  onDownloadResume,
  resumeDownloaded,
  lastFilename,
}: ResumeSectionProps) {
  const [previewOpen, setPreviewOpen] = useState(false);

  useEffect(() => {
    if (!previewOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setPreviewOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [previewOpen]);

  return (
    <section
      id="resume"
      aria-labelledby="resume-heading"
      className="border-b border-slate-800/60 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Action Column */}
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-indigo-300">Resume</p>
            <h2
              id="resume-heading"
              className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl"
            >
              Curriculum Vitae &amp; Academic Record
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-300">
              Download a clean, single-page PDF resume summarizing my Computer Science and
              Engineering coursework, technical competencies, and software and IoT projects.
            </p>

            <dl className="mt-6 space-y-2 border-t border-slate-800/80 pt-5 text-sm">
              <div className="flex items-center justify-between gap-4">
                <dt className="text-slate-400">Document Format</dt>
                <dd className="font-mono text-xs text-slate-200">PDF (US Letter)</dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-slate-400">File Name</dt>
                <dd className="font-mono text-xs text-slate-200">Binayak_Datta_Resume.pdf</dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-slate-400">Education Sync</dt>
                <dd className="text-xs text-indigo-300">Reflects edited placeholders</dd>
              </div>
            </dl>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onDownloadResume}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold text-white primary-gradient-btn whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400"
              >
                {resumeDownloaded ? (
                  <>
                    <Check className="h-4 w-4" aria-hidden="true" />
                    <span>Downloaded PDF</span>
                  </>
                ) : (
                  <>
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <span>Download Resume</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => setPreviewOpen(true)}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-700/80 bg-slate-900/70 px-5 py-3 text-sm font-semibold text-slate-200 transition-colors hover:border-indigo-400/60 hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400"
              >
                <Eye className="h-4 w-4 text-indigo-300" aria-hidden="true" />
                <span>Preview Document</span>
              </button>
            </div>

            {lastFilename ? (
              <p role="status" className="mt-3 text-xs text-blue-300">
                Generated and downloaded <span className="font-mono">{lastFilename}</span>.
              </p>
            ) : null}
          </div>

          {/* Right Resume Sheet Summary */}
          <div className="lg:col-span-7">
            <div className="surface-card rounded-2xl p-6 sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-800/80 pb-5">
                <div>
                  <h3 className="font-display text-xl font-bold text-white">
                    {PROFILE_INFO.name}
                  </h3>
                  <p className="mt-1 text-sm text-indigo-300">{PROFILE_INFO.title}</p>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <FileText className="h-4 w-4 text-indigo-300" aria-hidden="true" />
                  <span className="font-mono">PDF Ready</span>
                </div>
              </div>

              <div className="mt-5 space-y-5 text-sm">
                <div>
                  <h4 className="text-xs font-semibold tracking-wide text-slate-400">
                    Education Overview
                  </h4>
                  <p className="mt-1.5 font-medium text-slate-100">{education[0]?.degree}</p>
                  <p className="mt-0.5 text-xs text-slate-400">
                    {education[0]?.college} · {education[0]?.academicYear}
                  </p>
                </div>

                <div className="border-t border-slate-800/70 pt-4">
                  <h4 className="text-xs font-semibold tracking-wide text-slate-400">
                    Core Technical Stack
                  </h4>
                  <p className="mt-1.5 leading-relaxed text-slate-200">
                    {TECHNICAL_SKILLS.map((s) => s.name).join(' · ')}
                  </p>
                </div>

                <div className="border-t border-slate-800/70 pt-4">
                  <h4 className="text-xs font-semibold tracking-wide text-slate-400">
                    Key Projects Included
                  </h4>
                  <ul className="mt-2 space-y-2 text-xs text-slate-300">
                    {PROJECTS_DATA.map((proj) => (
                      <li key={proj.id} className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                        <span className="font-medium text-slate-100">{proj.title}</span>
                        <span className="font-mono text-slate-400">
                          {proj.technologies.slice(0, 2).join(', ')}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Fullscreen Resume Preview Modal */}
      {previewOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-preview-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setPreviewOpen(false)}
        >
          <div
            className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-slate-700 bg-slate-950 p-4 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4">
              <h3 id="resume-preview-title" className="font-display text-base font-bold text-white sm:text-lg">
                Resume Preview — {PROFILE_INFO.name}
              </h3>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={onDownloadResume}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold text-white primary-gradient-btn whitespace-nowrap shrink-0"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Download PDF</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewOpen(false)}
                  aria-label="Close resume preview"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700 text-slate-300 hover:text-white"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="mt-6 rounded-xl bg-white p-5 text-slate-900 sm:p-8">
              <div className="border-b-2 border-blue-700 pb-4">
                <h4 className="font-display text-2xl font-bold text-slate-950">
                  {PROFILE_INFO.name}
                </h4>
                <p className="mt-1 text-sm font-medium text-slate-700">
                  {PROFILE_INFO.title} | {PROFILE_INFO.department}
                </p>
                <p className="mt-1 text-xs text-slate-600 break-words">
                  {CONTACT_INFO.email} · {CONTACT_INFO.githubHandle} · {CONTACT_INFO.linkedinHandle}
                </p>
              </div>

              <div className="mt-5 space-y-5 text-sm">
                <div>
                  <h5 className="text-xs font-bold tracking-wider text-blue-700 uppercase">
                    Profile Summary
                  </h5>
                  <p className="mt-1.5 leading-relaxed text-slate-700">
                    {ABOUT_INFO.paragraphs[0]}
                  </p>
                </div>

                <div>
                  <h5 className="text-xs font-bold tracking-wider text-blue-700 uppercase">
                    Education
                  </h5>
                  <div className="mt-2 space-y-3">
                    {education.map((edu) => (
                      <div key={edu.id}>
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <p className="font-semibold text-slate-900">{edu.degree}</p>
                          <span className="font-mono text-xs text-slate-600">
                            {edu.academicYear}
                          </span>
                        </div>
                        <p className="text-xs text-slate-700">
                          {edu.college} — {edu.university}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h5 className="text-xs font-bold tracking-wider text-blue-700 uppercase">
                    Technical Skills
                  </h5>
                  <p className="mt-1.5 text-slate-800">
                    {TECHNICAL_SKILLS.map((skill) => skill.name).join(' · ')}
                  </p>
                </div>

                <div>
                  <h5 className="text-xs font-bold tracking-wider text-blue-700 uppercase">
                    Projects
                  </h5>
                  <div className="mt-2 space-y-3">
                    {PROJECTS_DATA.map((project) => (
                      <div key={project.id}>
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <p className="font-semibold text-slate-900">{project.title}</p>
                          <span className="font-mono text-xs text-blue-700">
                            {project.technologies.join(', ')}
                          </span>
                        </div>
                        <p className="mt-0.5 text-xs leading-relaxed text-slate-700">
                          {project.summary}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
