import { useEffect, useRef, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { EducationSection } from './components/EducationSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { ResumeSection } from './components/ResumeSection';
import { SkillsSection } from './components/SkillsSection';
import {
  ABOUT_INFO,
  CONTACT_INFO,
  DEFAULT_EDUCATION,
  PROFILE_INFO,
  PROJECTS_DATA,
  TECHNICAL_SKILLS,
  type EducationEntry,
} from './data/portfolioData';
import { downloadResumePdf } from './utils/pdfGenerator';

const EDUCATION_STORAGE_KEY = 'binayak_portfolio_education_v1';

export default function App() {
  const [education, setEducation] = useState<EducationEntry[]>(() => {
    try {
      const saved = window.localStorage.getItem(EDUCATION_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch {
      // Ignore storage access failures
    }
    return DEFAULT_EDUCATION;
  });

  const [resumeDownloaded, setResumeDownloaded] = useState(false);
  const [lastResumeFilename, setLastResumeFilename] = useState<string | null>(null);
  const resumeTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (resumeTimerRef.current !== null) {
        window.clearTimeout(resumeTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(EDUCATION_STORAGE_KEY, JSON.stringify(education));
    } catch {
      // Ignore storage write failures
    }
  }, [education]);

  const handleDownloadResume = () => {
    const filename = downloadResumePdf({
      name: PROFILE_INFO.name,
      department: PROFILE_INFO.department,
      title: PROFILE_INFO.title,
      summary: ABOUT_INFO.paragraphs[0],
      contact: CONTACT_INFO,
      education,
      skills: TECHNICAL_SKILLS,
      projects: PROJECTS_DATA,
    });
    setLastResumeFilename(filename);
    setResumeDownloaded(true);
    if (resumeTimerRef.current !== null) {
      window.clearTimeout(resumeTimerRef.current);
    }
    resumeTimerRef.current = window.setTimeout(() => {
      setResumeDownloaded(false);
      resumeTimerRef.current = null;
    }, 3000);
  };

  const handleResetEducation = () => {
    setEducation(DEFAULT_EDUCATION);
    try {
      window.localStorage.removeItem(EDUCATION_STORAGE_KEY);
    } catch {
      // Ignore storage failures
    }
  };

  return (
    <div className="portfolio-backdrop min-h-screen text-slate-100">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-indigo-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content">
        <HeroSection
          onDownloadResume={handleDownloadResume}
          resumeDownloaded={resumeDownloaded}
        />
        <AboutSection />
        <EducationSection
          education={education}
          onUpdateEducation={setEducation}
          onResetEducation={handleResetEducation}
        />
        <SkillsSection />
        <ProjectsSection />
        <ResumeSection
          education={education}
          onDownloadResume={handleDownloadResume}
          resumeDownloaded={resumeDownloaded}
          lastFilename={lastResumeFilename}
        />
        <ContactSection />

        <div className="text-center py-6">
          <p className="text-sm text-blue-500 font-semibold">
            Portfolio Updated — December 2026
          </p>
        </div>

      </main>

      <Footer />
    </div>
  );
}
