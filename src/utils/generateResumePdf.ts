import {
  PROFILE_DATA,
  PROJECTS,
  SKILL_GROUPS,
} from '../data/portfolioData';

function escapePdfText(input: string): string {
  return input
    .replace(/[\u2018\u2019\u2032]/g, "'")
    .replace(/[\u201C\u201D\u2033]/g, '"')
    .replace(/[\u2013\u2014]/g, ' - ')
    .replace(/[\u00B7\u2022\u25CF]/g, '-')
    .replace(/\u2197/g, '')
    .replace(/[^\x20-\x7E]/g, ' ')
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)')
    .replace(/\s+/g, ' ')
    .trim();
}

function wrapText(text: string, maxChars: number): string[] {
  const clean = escapePdfText(text);
  if (!clean) return [];
  const words = clean.split(' ');
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    if (!current) {
      current = word;
    } else if (current.length + 1 + word.length <= maxChars) {
      current += ` ${word}`;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

/**
 * Generates and downloads a clean, multi-page vector PDF resume (PDF 1.4 standard)
 * using built-in Type1 fonts so it works 100% offline.
 */
export function downloadResumePdf(): void {
  const pageWidth = 612;
  const pageHeight = 792;
  const marginX = 48;
  const topY = pageHeight - 48;
  const bottomLimitY = 50;

  const pages: string[][] = [[]];
  let currentPageIdx = 0;
  let cursorY = topY;

  const currentOps = () => pages[currentPageIdx];

  const ensureSpace = (neededHeight: number) => {
    if (cursorY - neededHeight < bottomLimitY) {
      pages.push([]);
      currentPageIdx = pages.length - 1;
      cursorY = topY;
    }
  };

  const drawRule = (y: number, gray = 0.82, thickness = 0.75) => {
    currentOps().push(
      `${gray.toFixed(2)} ${gray.toFixed(2)} ${gray.toFixed(2)} RG`,
      `${thickness.toFixed(2)} w`,
      `${marginX} ${y.toFixed(2)} m ${pageWidth - marginX} ${y.toFixed(2)} l S`
    );
  };

  const drawAccentLine = (y: number) => {
    currentOps().push(
      `0.31 0.52 0.75 RG`,
      `1.4 w`,
      `${marginX} ${y.toFixed(2)} m ${pageWidth - marginX} ${y.toFixed(2)} l S`
    );
  };

  const drawText = (
    text: string,
    x: number,
    y: number,
    font: 'F1' | 'F2' | 'F3' | 'F4',
    size: number,
    rgb: [number, number, number] = [0.08, 0.09, 0.12]
  ) => {
    const safe = escapePdfText(text);
    if (!safe) return;
    currentOps().push(
      'BT',
      `/${font} ${size} Tf`,
      `${rgb[0].toFixed(3)} ${rgb[1].toFixed(3)} ${rgb[2].toFixed(3)} rg`,
      `${x.toFixed(2)} ${y.toFixed(2)} Td`,
      `(${safe}) Tj`,
      'ET'
    );
  };

  const drawSectionHeading = (label: string) => {
    ensureSpace(32);
    cursorY -= 8;
    drawText(label.toUpperCase(), marginX, cursorY, 'F2', 9.5, [0.22, 0.43, 0.65]);
    cursorY -= 5;
    drawRule(cursorY, 0.85, 0.6);
    cursorY -= 14;
  };

  // Header
  drawText(PROFILE_DATA.fullName.toUpperCase(), marginX, cursorY, 'F2', 20, [0.06, 0.07, 0.1]);
  cursorY -= 17;
  drawText(PROFILE_DATA.title, marginX, cursorY, 'F3', 11.5, [0.22, 0.43, 0.65]);
  cursorY -= 14;
  drawText(
    `${PROFILE_DATA.email}  |  ${PROFILE_DATA.phone}  |  ${PROFILE_DATA.locationShort}`,
    marginX,
    cursorY,
    'F1',
    9.2,
    [0.32, 0.34, 0.38]
  );
  cursorY -= 12;
  drawText(
    `${PROFILE_DATA.socials.github}  |  ${PROFILE_DATA.websiteDisplay}  |  IELTS: ${PROFILE_DATA.ielts}`,
    marginX,
    cursorY,
    'F4',
    8.4,
    [0.32, 0.34, 0.38]
  );
  cursorY -= 10;
  drawAccentLine(cursorY);
  cursorY -= 14;

  // Summary
  drawSectionHeading('Summary');
  for (const line of wrapText(PROFILE_DATA.resumeSummary, 96)) {
    ensureSpace(14);
    drawText(line, marginX, cursorY, 'F1', 9.4, [0.16, 0.18, 0.22]);
    cursorY -= 13;
  }

  // Technical Skills
  drawSectionHeading('Technical Skills');
  for (const group of SKILL_GROUPS) {
    const line = `${group.category}: ${group.skills.join(', ')}`;
    for (const wrapped of wrapText(line, 96)) {
      ensureSpace(14);
      drawText(wrapped, marginX, cursorY, 'F1', 9.3, [0.16, 0.18, 0.22]);
      cursorY -= 13;
    }
  }

  // Projects
  drawSectionHeading('Projects');
  for (const project of PROJECTS) {
    ensureSpace(64);
    drawText(
      `${project.name} - ${project.role}  (${project.period})`,
      marginX,
      cursorY,
      'F2',
      10.4,
      [0.08, 0.09, 0.12]
    );
    cursorY -= 13;
    drawText(`Tech Stack: ${project.techStack.join(' · ')}`, marginX, cursorY, 'F4', 8.2, [0.22, 0.43, 0.65]);
    cursorY -= 12;
    for (const descLine of wrapText(project.description, 96)) {
      ensureSpace(13);
      drawText(descLine, marginX, cursorY, 'F1', 9.1, [0.22, 0.24, 0.28]);
      cursorY -= 12.5;
    }
    for (const hl of project.highlights) {
      const wrapped = wrapText(`- ${hl}`, 93);
      for (const wLine of wrapped) {
        ensureSpace(13);
        drawText(wLine, marginX + 8, cursorY, 'F1', 9, [0.18, 0.2, 0.24]);
        cursorY -= 12.5;
      }
    }
    cursorY -= 6;
  }

  // Education & Additional
  drawSectionHeading('Education & Additional');
  ensureSpace(50);
  drawText(`FPT University (2023 - 2026)  |  GPA: ${PROFILE_DATA.gpa}`, marginX, cursorY, 'F2', 10, [0.08, 0.09, 0.12]);
  cursorY -= 13;
  drawText('Major: Information Systems', marginX, cursorY, 'F1', 9.4, [0.2, 0.22, 0.26]);
  cursorY -= 14;
  drawText(`IELTS: ${PROFILE_DATA.ielts}`, marginX, cursorY, 'F2', 9.4, [0.18, 0.2, 0.24]);

  // Assemble PDF 1.4 objects
  const objects: string[] = [];
  const addObject = (body: string) => {
    objects.push(body);
    return objects.length;
  };

  const f1 = addObject('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>');
  const f2 = addObject('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>');
  const f3 = addObject('<< /Type /Font /Subtype /Type1 /BaseFont /Times-Italic >>');
  const f4 = addObject('<< /Type /Font /Subtype /Type1 /BaseFont /Courier >>');

  const pageIds: number[] = [];
  const pagesContainerIndex = objects.length + 1;
  objects.push('');

  for (const ops of pages) {
    const stream = ops.join('\n');
    const contentId = addObject(`<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`);
    const pageId = addObject(
      `<< /Type /Page /Parent ${pagesContainerIndex} 0 R /MediaBox [0 0 ${pageWidth} ${pageHeight}] /Resources << /Font << /F1 ${f1} 0 R /F2 ${f2} 0 R /F3 ${f3} 0 R /F4 ${f4} 0 R >> >> /Contents ${contentId} 0 R >>`
    );
    pageIds.push(pageId);
  }

  objects[pagesContainerIndex - 1] = `<< /Type /Pages /Kids [${pageIds.map((id) => `${id} 0 R`).join(' ')}] /Count ${pageIds.length} >>`;
  const catalogId = addObject(`<< /Type /Catalog /Pages ${pagesContainerIndex} 0 R >>`);

  let pdf = '%PDF-1.4\n';
  const offsets: number[] = [0];
  for (let i = 0; i < objects.length; i++) {
    offsets.push(pdf.length);
    pdf += `${i + 1} 0 obj\n${objects[i]}\nendobj\n`;
  }
  const xrefPos = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  for (let i = 1; i <= objects.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root ${catalogId} 0 R >>\nstartxref\n${xrefPos}\n%%EOF`;

  const blob = new Blob([pdf], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Nguyen_Minh_Hoang_Resume.pdf';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1500);
}
