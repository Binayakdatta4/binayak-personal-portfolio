import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ABOUT_INFO,
  CONTACT_INFO,
  DEFAULT_EDUCATION,
  PROFILE_INFO,
  PROJECTS_DATA,
  TECHNICAL_SKILLS,
} from '../data/portfolioData';
import {
  buildMailtoHref,
  filterProjectsByCategory,
  filterSkillsByCategory,
  validateContactForm,
} from './portfolioLogic';
import { buildResumePdfBytes } from './pdfGenerator';

test('filterSkillsByCategory returns all 9 skills for All and subsets per category', () => {
  const all = filterSkillsByCategory(TECHNICAL_SKILLS, 'All');
  assert.equal(all.length, 9);

  const requiredNames = [
    'C Programming',
    'Python',
    'HTML',
    'CSS',
    'JavaScript',
    'MySQL',
    'Git and GitHub',
    'Data Structures',
    'Problem Solving',
  ];
  for (const name of requiredNames) {
    assert.ok(all.some((s) => s.name === name), `Expected skill ${name}`);
  }

  const languages = filterSkillsByCategory(TECHNICAL_SKILLS, 'Languages');
  assert.ok(languages.length > 0 && languages.every((s) => s.category === 'Languages'));
});

test('filterProjectsByCategory returns all 4 required projects and filters cleanly', () => {
  const all = filterProjectsByCategory(PROJECTS_DATA, 'All');
  assert.equal(all.length, 4);

  const iot = filterProjectsByCategory(PROJECTS_DATA, 'Embedded IoT');
  assert.equal(iot.length, 1);
  assert.match(iot[0].title, /Contactless Patient Monitoring System/);
});

test('validateContactForm rejects invalid inputs and accepts valid submissions', () => {
  const emptyResult = validateContactForm({ name: '', email: '', message: '' });
  assert.equal(emptyResult.valid, false);
  assert.ok(emptyResult.errors.name);
  assert.ok(emptyResult.errors.email);
  assert.ok(emptyResult.errors.message);

  const badEmail = validateContactForm({
    name: 'Alex Rivera',
    email: 'invalid-email',
    message: 'Interested in collaborating on your IoT project.',
  });
  assert.equal(badEmail.valid, false);
  assert.ok(badEmail.errors.email);
  assert.equal(badEmail.errors.name, undefined);

  const validResult = validateContactForm({
    name: 'Alex Rivera',
    email: 'alex@example.com',
    message: 'Would love to connect about software engineering opportunities.',
  });
  assert.equal(validResult.valid, true);
  assert.deepEqual(validResult.errors, {});
});

test('buildMailtoHref encodes subject and body properly', () => {
  const href = buildMailtoHref('binayak.datta.cse@example.com', {
    name: 'Priya Sen',
    email: 'priya@example.com',
    message: 'Hello Binayak!',
  });
  assert.ok(href.startsWith('mailto:binayak.datta.cse@example.com?subject='));
  assert.ok(href.includes('Priya%20Sen'));
});

test('buildResumePdfBytes creates a valid PDF-1.4 document with xref offsets and portfolio data', () => {
  const pdfBytes = buildResumePdfBytes({
    name: PROFILE_INFO.name,
    department: PROFILE_INFO.department,
    title: PROFILE_INFO.title,
    summary: ABOUT_INFO.paragraphs[0],
    contact: CONTACT_INFO,
    education: DEFAULT_EDUCATION,
    skills: TECHNICAL_SKILLS,
    projects: PROJECTS_DATA,
  });

  const pdfText = new TextDecoder().decode(pdfBytes);
  assert.ok(pdfText.startsWith('%PDF-1.4\n'));
  assert.ok(pdfText.trimEnd().endsWith('%%EOF'));
  assert.ok(pdfText.includes('Binayak Datta'));
  assert.ok(pdfText.includes('Smart Interactive Quiz Assessment System'));
  assert.ok(pdfText.includes('Contactless Patient Monitoring System'));
  assert.ok(pdfText.includes('2D Graphics Editor'));
  assert.ok(pdfText.includes('Subscription Expense Tracker'));

  // Verify startxref offset points directly to 'xref'
  const startXrefMatch = pdfText.match(/startxref\n(\d+)\n%%EOF/);
  assert.ok(startXrefMatch, 'startxref offset must exist');
  const xrefBytePos = Number(startXrefMatch[1]);
  const sliceAtOffset = new TextDecoder().decode(pdfBytes.slice(xrefBytePos, xrefBytePos + 4));
  assert.equal(sliceAtOffset, 'xref');
});

test('buildResumePdfBytes supports long custom education entries across multiple pages without dropping projects', () => {
  const longEducation = Array.from({ length: 5 }, (_, idx) => ({
    ...DEFAULT_EDUCATION[0],
    id: `custom-${idx}`,
    degree: `Bachelor of Technology in Computer Science and Engineering Specialization Track ${idx + 1}`,
    college: 'National Institute of Science, Engineering, Management and Applied Technology',
    university: 'State Technological and Research University of Engineering',
  }));

  const pdfBytes = buildResumePdfBytes({
    name: PROFILE_INFO.name,
    department: PROFILE_INFO.department,
    title: PROFILE_INFO.title,
    summary: ABOUT_INFO.paragraphs[0],
    contact: CONTACT_INFO,
    education: longEducation,
    skills: TECHNICAL_SKILLS,
    projects: PROJECTS_DATA,
  });

  const pdfText = new TextDecoder().decode(pdfBytes);
  assert.ok(pdfText.includes('/Count 2'), 'Expected multi-page PDF when content overflows page 1');
  assert.ok(pdfText.includes('Subscription Expense Tracker'));
  const startXrefMatch = pdfText.match(/startxref\n(\d+)\n%%EOF/);
  assert.ok(startXrefMatch, 'startxref offset must exist');
  const xrefBytePos = Number(startXrefMatch[1]);
  const sliceAtOffset = new TextDecoder().decode(pdfBytes.slice(xrefBytePos, xrefBytePos + 4));
  assert.equal(sliceAtOffset, 'xref');
});
