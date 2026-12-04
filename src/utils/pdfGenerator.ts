import type {
  ContactLinks,
  EducationEntry,
  ProjectItem,
  SkillItem,
} from '../data/portfolioData';

export interface ResumePdfInput {
  name: string;
  department: string;
  title: string;
  summary: string;
  contact: ContactLinks;
  education: readonly EducationEntry[];
  skills: readonly SkillItem[];
  projects: readonly ProjectItem[];
}

function escapePdfText(raw: string): string {
  // Normalize non-ASCII punctuation to clean ASCII for Type1 WinAnsiEncoding
  const normalized = raw
    .replace(/[\u2013\u2014]/g, '-')
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/\u2022/g, '*')
    .replace(/[^\x20-\x7E]/g, ' ');

  return normalized
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)');
}

function wrapText(text: string, maxChars: number): string[] {
  const words = text.trim().split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    if (!current) {
      if (word.length <= maxChars) {
        current = word;
      } else {
        for (let i = 0; i < word.length; i += maxChars) {
          lines.push(word.slice(i, i + maxChars));
        }
      }
    } else if (current.length + 1 + word.length <= maxChars) {
      current = `${current} ${word}`;
    } else {
      lines.push(current);
      if (word.length <= maxChars) {
        current = word;
      } else {
        current = '';
        for (let i = 0; i < word.length; i += maxChars) {
          const chunk = word.slice(i, i + maxChars);
          if (chunk.length === maxChars) {
            lines.push(chunk);
          } else {
            current = chunk;
          }
        }
      }
    }
  }
  if (current) {
    lines.push(current);
  }
  return lines;
}

export function buildResumePdfBytes(data: ResumePdfInput): Uint8Array {
  const pages: string[][] = [[]];
  let currentOps = pages[0];
  let y = 748;
  const left = 52;
  const right = 560;
  const bottomMargin = 54;

  const ensureSpace = (neededHeight: number) => {
    if (y - neededHeight < bottomMargin) {
      currentOps = [];
      pages.push(currentOps);
      y = 748;
    }
  };

  const drawText = (
    text: string,
    x: number,
    fontSize: number,
    font: 'F1' | 'F2' = 'F1',
    rgb: [number, number, number] = [0.1, 0.14, 0.22]
  ) => {
    currentOps.push(
      `BT /${font} ${fontSize} Tf ${rgb[0]} ${rgb[1]} ${rgb[2]} rg 1 0 0 1 ${x} ${y} Tm (${escapePdfText(text)}) Tj ET`
    );
  };

  const drawWrapped = (
    text: string,
    maxChars: number,
    lineHeight: number,
    fontSize: number,
    font: 'F1' | 'F2' = 'F1',
    rgb: [number, number, number] = [0.16, 0.2, 0.28]
  ) => {
    for (const line of wrapText(text, maxChars)) {
      ensureSpace(lineHeight);
      drawText(line, left, fontSize, font, rgb);
      y -= lineHeight;
    }
  };

  const drawRule = (yPos: number, rgb: [number, number, number] = [0.78, 0.82, 0.9]) => {
    currentOps.push(
      `${rgb[0]} ${rgb[1]} ${rgb[2]} RG 0.75 w ${left} ${yPos} m ${right} ${yPos} l S`
    );
  };

  const sectionHeader = (heading: string) => {
    ensureSpace(44);
    y -= 10;
    drawText(heading.toUpperCase(), left, 10.5, 'F2', [0.15, 0.35, 0.78]);
    y -= 6;
    drawRule(y, [0.8, 0.84, 0.92]);
    y -= 15;
  };

  // Header block
  drawWrapped(data.name, 48, 22, 21, 'F2', [0.06, 0.09, 0.16]);
  drawWrapped(`${data.title} | ${data.department}`, 82, 14, 10.5, 'F1', [0.22, 0.3, 0.45]);
  drawWrapped(
    `Email: ${data.contact.email}  |  GitHub: ${data.contact.githubHandle}  |  LinkedIn: ${data.contact.linkedinHandle}`,
    96,
    12,
    8.8,
    'F1',
    [0.32, 0.38, 0.48]
  );
  y -= 2;
  drawRule(y, [0.18, 0.38, 0.82]);
  y -= 14;

  // Profile summary
  sectionHeader('Profile Summary');
  drawWrapped(data.summary, 94, 13, 9.6, 'F1', [0.16, 0.2, 0.28]);

  // Education
  sectionHeader('Education');
  for (const edu of data.education) {
    ensureSpace(40);
    drawWrapped(edu.degree, 82, 13, 10.2, 'F2', [0.08, 0.12, 0.2]);
    drawWrapped(
      `${edu.college} - ${edu.university} (${edu.academicYear})`,
      94,
      12.5,
      9.2,
      'F1',
      [0.28, 0.34, 0.44]
    );
    if (edu.coursework.length > 0) {
      drawWrapped(
        `Relevant Coursework: ${edu.coursework.join(', ')}`,
        96,
        12,
        8.8,
        'F1',
        [0.35, 0.4, 0.5]
      );
    }
    y -= 4;
  }

  // Technical Skills
  sectionHeader('Technical Skills');
  const skillNames = data.skills.map((s) => s.name).join('  |  ');
  drawWrapped(skillNames, 90, 13, 9.5, 'F1', [0.12, 0.16, 0.24]);
  y -= 2;

  // Projects
  sectionHeader('Featured Projects');
  for (const project of data.projects) {
    ensureSpace(54);
    drawWrapped(`${project.title} (${project.year})`, 82, 13, 10.2, 'F2', [0.08, 0.12, 0.2]);
    drawWrapped(
      `Technologies: ${project.technologies.join(', ')}`,
      94,
      12,
      8.8,
      'F1',
      [0.22, 0.36, 0.68]
    );
    drawWrapped(project.summary, 94, 12, 9.2, 'F1', [0.18, 0.22, 0.3]);
    drawWrapped(`Repository: ${project.githubUrl}`, 98, 12, 8.5, 'F1', [0.36, 0.42, 0.52]);
    y -= 4;
  }

  const encoder = new TextEncoder();
  // Object numbering:
  // 1: Catalog, 2: Pages, 3: Font F1, 4: Font F2
  // For each page i: pageObjId = 5 + i*2, contentObjId = 6 + i*2
  const pageCount = pages.length;
  const kidsRefs = Array.from({ length: pageCount }, (_, i) => `${5 + i * 2} 0 R`).join(' ');

  const objects: string[] = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    `2 0 obj\n<< /Type /Pages /Kids [${kidsRefs}] /Count ${pageCount} >>\nendobj\n`,
    '3 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>\nendobj\n',
    '4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>\nendobj\n',
  ];

  for (let i = 0; i < pageCount; i++) {
    const pageObjId = 5 + i * 2;
    const contentObjId = 6 + i * 2;
    const streamContent = pages[i].join('\n');
    const streamByteLength = encoder.encode(streamContent).length;

    objects.push(
      `${pageObjId} 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents ${contentObjId} 0 R /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> >>\nendobj\n`
    );
    objects.push(
      `${contentObjId} 0 obj\n<< /Length ${streamByteLength} >>\nstream\n${streamContent}\nendstream\nendobj\n`
    );
  }

  let pdf = '%PDF-1.4\n';
  const offsets: number[] = [0];

  for (const obj of objects) {
    offsets.push(encoder.encode(pdf).length);
    pdf += obj;
  }

  const xrefOffset = encoder.encode(pdf).length;
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (let i = 1; i < offsets.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`;

  return encoder.encode(pdf);
}

export function downloadResumePdf(data: ResumePdfInput): string {
  const bytes = buildResumePdfBytes(data);
  const blob = new Blob([bytes.buffer as ArrayBuffer], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  const filename = `${data.name.replace(/\s+/g, '_')}_Resume.pdf`;

  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);

  window.setTimeout(() => URL.revokeObjectURL(url), 10000);
  return filename;
}
