import {
  CERTIFICATIONS_CONFIG,
  CONTACT_CONFIG,
  CORE_COMPETENCIES_CONFIG,
  EDUCATION_CONFIG,
  EXPERIENCE_CONFIG,
  PROFILE_CONFIG,
  PROJECTS_CONFIG,
  SKILLS_CONFIG,
} from '../data/portfolioConfig';
import type { CvVersion } from '../types/desktop';

/**
 * Generates a real, selectable-text A4 PDF resume using jsPDF.
 * Supports both 'designed' (executive hierarchy, subtle forest-slate accents)
 * and 'ats' (strict single-column monochrome layout) versions.
 * Lazily imports jsPDF on demand so initial desktop boot remains fast.
 */
export async function downloadCvAsPdf(version: CvVersion = 'designed'): Promise<void> {
  const { jsPDF } = await import('jspdf');
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const isAts = version === 'ats';
  const pageWidth = doc.internal.pageSize.getWidth(); // 210mm
  const pageHeight = doc.internal.pageSize.getHeight(); // 297mm
  const marginX = 16;
  const marginTop = 16;
  const marginBottom = 16;
  const contentWidth = pageWidth - marginX * 2;
  let y = marginTop;

  // Restrained professional palette
  const accentColor: [number, number, number] = isAts ? [15, 23, 42] : [22, 78, 58];
  const inkPrimary: [number, number, number] = [15, 23, 42];
  const inkBody: [number, number, number] = isAts ? [30, 41, 59] : [40, 51, 66];
  const inkMuted: [number, number, number] = [82, 96, 112];
  const ruleColor: [number, number, number] = isAts ? [148, 163, 184] : [206, 217, 212];

  const ensureSpace = (neededMm: number) => {
    if (y + neededMm > pageHeight - marginBottom) {
      doc.addPage();
      y = marginTop;
    }
  };

  const getWrappedLines = (
    text: string,
    fontSize: number,
    fontStyle: 'normal' | 'bold' | 'italic',
    maxWidth: number
  ): string[] => {
    doc.setFont('helvetica', fontStyle);
    doc.setFontSize(fontSize);
    return doc.splitTextToSize(text, maxWidth) as string[];
  };

  const drawTextLines = (
    lines: string[],
    x: number,
    fontSize: number,
    fontStyle: 'normal' | 'bold' | 'italic',
    color: [number, number, number],
    lineHeight: number
  ) => {
    doc.setFont('helvetica', fontStyle);
    doc.setFontSize(fontSize);
    doc.setTextColor(color[0], color[1], color[2]);
    lines.forEach((line) => {
      ensureSpace(lineHeight + 0.5);
      doc.text(line, x, y);
      y += lineHeight;
    });
  };

  const drawWrapped = (
    text: string,
    fontSize: number,
    fontStyle: 'normal' | 'bold' | 'italic' = 'normal',
    color: [number, number, number] = inkBody,
    lineHeight = 4.2,
    indent = 0
  ) => {
    const lines = getWrappedLines(text, fontSize, fontStyle, contentWidth - indent);
    drawTextLines(lines, marginX + indent, fontSize, fontStyle, color, lineHeight);
  };

  const drawSectionHeading = (title: string, minFollowingSpace = 14) => {
    ensureSpace(10 + minFollowingSpace);
    y += isAts ? 3.5 : 4.2;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(isAts ? 9.8 : 9.2);
    doc.setTextColor(accentColor[0], accentColor[1], accentColor[2]);
    doc.text(title.toUpperCase(), marginX, y);
    y += 1.4;
    doc.setDrawColor(isAts ? 100 : accentColor[0], isAts ? 116 : accentColor[1], isAts ? 139 : accentColor[2]);
    doc.setLineWidth(isAts ? 0.3 : 0.4);
    doc.line(marginX, y, pageWidth - marginX, y);
    y += 4.3;
  };

  const drawBullet = (text: string, fontSize = 8.4, lineHeight = 3.9, indent = 3.2) => {
    const lines = getWrappedLines(text, fontSize, 'normal', contentWidth - indent);
    ensureSpace(lineHeight + 0.5);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(fontSize);
    doc.setTextColor(accentColor[0], accentColor[1], accentColor[2]);
    doc.text(isAts ? '-' : '•', marginX + 0.6, y);
    doc.setTextColor(inkBody[0], inkBody[1], inkBody[2]);
    lines.forEach((line) => {
      ensureSpace(lineHeight + 0.5);
      doc.text(line, marginX + indent, y);
      y += lineHeight;
    });
  };

  // ==================== HEADER ====================
  if (!isAts) {
    // Subtle top accent bar
    doc.setFillColor(accentColor[0], accentColor[1], accentColor[2]);
    doc.rect(0, 0, pageWidth, 3.2, 'F');
  }

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(isAts ? 20 : 22);
  doc.setTextColor(inkPrimary[0], inkPrimary[1], inkPrimary[2]);
  doc.text(PROFILE_CONFIG.fullName, marginX, y + 1.5);
  y += 6.8;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(isAts ? 8.8 : 8.5);
  doc.setTextColor(accentColor[0], accentColor[1], accentColor[2]);
  doc.text(PROFILE_CONFIG.title.toUpperCase(), marginX, y);
  y += 4.8;

  const contactItems = [
    PROFILE_CONFIG.location,
    CONTACT_CONFIG.email,
    CONTACT_CONFIG.githubUrl,
  ];
  if (CONTACT_CONFIG.whatsappConfigured && CONTACT_CONFIG.whatsappDisplay) {
    contactItems.push(CONTACT_CONFIG.whatsappDisplay);
  }
  if (CONTACT_CONFIG.linkedinConfigured && CONTACT_CONFIG.linkedinUrl) {
    contactItems.push(CONTACT_CONFIG.linkedinUrl);
  }

  drawWrapped(contactItems.join('   |   '), 8.2, 'normal', inkMuted, 3.8);
  y += 1.2;

  doc.setDrawColor(ruleColor[0], ruleColor[1], ruleColor[2]);
  doc.setLineWidth(0.35);
  doc.line(marginX, y, pageWidth - marginX, y);
  y += 1.2;

  // ==================== PROFESSIONAL SUMMARY ====================
  drawSectionHeading('Professional Summary', 16);
  drawWrapped(PROFILE_CONFIG.cvSummary, 8.7, 'normal', inkBody, 4.1);

  // ==================== PROFESSIONAL EXPERIENCE ====================
  drawSectionHeading('Professional Experience', 22);
  EXPERIENCE_CONFIG.forEach((exp, expIdx) => {
    ensureSpace(22);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.8);
    doc.setTextColor(inkPrimary[0], inkPrimary[1], inkPrimary[2]);
    doc.text(exp.role, marginX, y);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.2);
    doc.setTextColor(inkMuted[0], inkMuted[1], inkMuted[2]);
    doc.text(exp.type, pageWidth - marginX, y, { align: 'right' });
    y += 4;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.4);
    doc.setTextColor(accentColor[0], accentColor[1], accentColor[2]);
    doc.text(exp.organization, marginX, y);
    if (exp.dateLabel) {
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(inkMuted[0], inkMuted[1], inkMuted[2]);
      doc.text(exp.dateLabel, pageWidth - marginX, y, { align: 'right' });
    }
    y += 4.1;

    drawWrapped(exp.description, 8.4, 'normal', inkBody, 3.9);
    y += 1.1;

    exp.responsibilities.forEach((resp) => {
      drawBullet(resp, 8.2, 3.75);
    });

    if (expIdx < EXPERIENCE_CONFIG.length - 1) {
      y += 2.6;
    }
  });

  // ==================== CERTIFICATIONS ====================
  drawSectionHeading('Professional Certifications', 16);
  CERTIFICATIONS_CONFIG.forEach((cert) => {
    const isExternalVerify = Boolean(cert.credentialUrl && cert.credentialUrl.startsWith('http'));
    ensureSpace(20);
    if (!isAts) {
      const descLines = getWrappedLines(cert.description, 8.0, 'normal', contentWidth - 8);
      const extraLines =
        (cert.signatory ? 1 : 0) +
        (cert.credentialId ? 1 : 0) +
        (isExternalVerify ? 2 : 0);
      const boxH = 12.2 + descLines.length * 3.6 + extraLines * 3.6;
      ensureSpace(boxH + 4);
      doc.setFillColor(244, 248, 246);
      doc.setDrawColor(200, 218, 210);
      doc.setLineWidth(0.3);
      doc.roundedRect(marginX, y - 2.5, contentWidth, boxH, 1.5, 1.5, 'FD');

      y += 1.2;
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9.1);
      doc.setTextColor(inkPrimary[0], inkPrimary[1], inkPrimary[2]);
      doc.text(cert.title, marginX + 4, y);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7.8);
      doc.setTextColor(accentColor[0], accentColor[1], accentColor[2]);
      doc.text(cert.recognition, pageWidth - marginX - 4, y, { align: 'right' });
      y += 3.9;

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.0);
      doc.setTextColor(inkMuted[0], inkMuted[1], inkMuted[2]);
      const metaParts = [`Issuer: ${cert.issuer}`, `Credential: ${cert.credential}`];
      if (cert.date) metaParts.push(`Issued: ${cert.date}`);
      doc.text(metaParts.join('   ·   '), marginX + 4, y);
      y += 3.8;

      drawTextLines(descLines, marginX + 4, 8.0, 'normal', inkBody, 3.6);
      if (cert.signatory) {
        drawTextLines([`Signed by ${cert.signatory}`], marginX + 4, 7.7, 'normal', inkMuted, 3.6);
      }
      if (cert.credentialId) {
        drawTextLines([`Credential ID: ${cert.credentialId}`], marginX + 4, 7.7, 'normal', inkMuted, 3.6);
      }
      if (isExternalVerify && cert.credentialUrl) {
        const verifyLines = getWrappedLines(`Verify: ${cert.credentialUrl}`, 7.3, 'normal', contentWidth - 8);
        drawTextLines(verifyLines, marginX + 4, 7.3, 'normal', accentColor, 3.4);
      }
      y += 3.4;
    } else {
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9.2);
      doc.setTextColor(inkPrimary[0], inkPrimary[1], inkPrimary[2]);
      doc.text(cert.exactCredentialTitle || cert.title, marginX, y);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.0);
      doc.setTextColor(inkMuted[0], inkMuted[1], inkMuted[2]);
      doc.text(cert.recognition, pageWidth - marginX, y, { align: 'right' });
      y += 3.9;
      const meta = [`Issuer: ${cert.issuer}`, `Credential: ${cert.credential}`];
      if (cert.date) meta.push(`Issued: ${cert.date}`);
      if (cert.credentialId) meta.push(`ID: ${cert.credentialId}`);
      drawWrapped(meta.join(' | '), 8.0, 'normal', inkBody, 3.7);
      drawWrapped(cert.description, 8.0, 'normal', inkBody, 3.7);
      if (cert.signatory) {
        drawWrapped(`Signed by ${cert.signatory}`, 7.8, 'normal', inkMuted, 3.6);
      }
      if (isExternalVerify && cert.credentialUrl) {
        drawWrapped(`Verify: ${cert.credentialUrl}`, 7.4, 'normal', inkBody, 3.5);
      }
      y += 2.2;
    }
  });

  // ==================== SELECTED SOFTWARE ENGINEERING PROJECTS ====================
  drawSectionHeading('Selected Software Engineering Projects', 26);
  PROJECTS_CONFIG.forEach((project, idx) => {
    const overviewLines = getWrappedLines(project.overview, 8.2, 'normal', contentWidth - (isAts ? 0 : 4));
    const problemLines = getWrappedLines(project.problemSolved, 8.0, 'normal', contentWidth - (isAts ? 0 : 4));
    const solutionLines = getWrappedLines(project.solutionImplemented, 8.0, 'normal', contentWidth - (isAts ? 0 : 4));
    const contribLines = getWrappedLines(project.contribution, 8.0, 'normal', contentWidth - (isAts ? 0 : 4));
    const focusLine = getWrappedLines(`Technical focus: ${project.technicalFocus.join(' · ')}`, 7.9, 'normal', contentWidth - (isAts ? 0 : 4));

    const estimatedHeight =
      10 +
      overviewLines.length * 3.7 +
      (problemLines.length + solutionLines.length + contribLines.length) * 3.6 +
      focusLine.length * 3.5 +
      10;

    ensureSpace(Math.min(estimatedHeight, 68));

    const xOffset = isAts ? marginX : marginX;
    if (!isAts) {
      doc.setDrawColor(ruleColor[0], ruleColor[1], ruleColor[2]);
      doc.setLineWidth(0.25);
      if (idx > 0) {
        doc.line(marginX, y - 1.8, pageWidth - marginX, y - 1.8);
        y += 1.4;
      }
    }

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.6);
    doc.setTextColor(inkPrimary[0], inkPrimary[1], inkPrimary[2]);
    doc.text(project.name, xOffset, y);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.9);
    doc.setTextColor(accentColor[0], accentColor[1], accentColor[2]);
    doc.text(project.category, pageWidth - marginX, y, { align: 'right' });
    y += 3.9;

    drawWrapped(project.overview, 8.2, 'normal', inkBody, 3.75);
    y += 1;

    // Structured labeled blocks
    const labeledRow = (label: string, text: string) => {
      const fullPrefix = `${label}: `;
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7.9);
      const pw = doc.getTextWidth(fullPrefix);
      const firstLineMax = contentWidth - pw;
      doc.setFont('helvetica', 'normal');
      const wrapped = doc.splitTextToSize(`${fullPrefix}${text}`, contentWidth) as string[];
      ensureSpace(wrapped.length * 3.6 + 1);
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(inkPrimary[0], inkPrimary[1], inkPrimary[2]);
      doc.text(fullPrefix, marginX, y);
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(inkBody[0], inkBody[1], inkBody[2]);

      const firstRest = doc.splitTextToSize(text, firstLineMax) as string[];
      if (firstRest.length > 0) {
        doc.text(firstRest[0], marginX + pw, y);
        y += 3.6;
        const remainder = text.slice(firstRest[0].length).trimStart();
        if (remainder) {
          const restLines = doc.splitTextToSize(remainder, contentWidth) as string[];
          restLines.forEach((line) => {
            ensureSpace(4);
            doc.text(line, marginX, y);
            y += 3.6;
          });
        }
      }
    };

    labeledRow('Problem Addressed', project.problemSolved);
    labeledRow('Solution Implemented', project.solutionImplemented);
    labeledRow('Technical Contribution', project.contribution);
    labeledRow(
      'Technical Focus',
      project.technicalFocus.join(isAts ? ', ' : ' · ')
    );

    if (project.technologies.some((t) => t.configured)) {
      labeledRow(
        'Verified Technologies',
        project.technologies
          .filter((t) => t.configured)
          .map((t) => t.name)
          .join(', ')
      );
    }

    if (project.liveUrl) {
      labeledRow('Live URL', project.liveUrl);
    }
    if (project.githubUrl) {
      labeledRow('Repository', project.githubUrl);
    }

    y += 2.6;
  });

  // ==================== EDUCATION ====================
  drawSectionHeading('Education', 22);
  ensureSpace(16);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.8);
  doc.setTextColor(inkPrimary[0], inkPrimary[1], inkPrimary[2]);
  doc.text(EDUCATION_CONFIG.institution, marginX, y);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.2);
  doc.setTextColor(inkMuted[0], inkMuted[1], inkMuted[2]);
  doc.text(EDUCATION_CONFIG.timeframe, pageWidth - marginX, y, { align: 'right' });
  y += 4;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(accentColor[0], accentColor[1], accentColor[2]);
  doc.text(EDUCATION_CONFIG.programme, marginX, y);
  y += 4;

  drawWrapped(EDUCATION_CONFIG.overview, 8.2, 'normal', inkBody, 3.8);
  y += 2;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.0);
  doc.setTextColor(inkPrimary[0], inkPrimary[1], inkPrimary[2]);
  doc.text('Areas of Academic Study', marginX, y);
  y += 3.8;

  if (!isAts) {
    // Clean 2-column grid for study areas in Designed version
    const colGap = 6;
    const colWidth = (contentWidth - colGap) / 2;
    for (let i = 0; i < EDUCATION_CONFIG.studyAreas.length; i += 2) {
      const leftArea = EDUCATION_CONFIG.studyAreas[i];
      const rightArea = EDUCATION_CONFIG.studyAreas[i + 1];
      const leftLines = getWrappedLines(leftArea.topics.join(' · '), 7.8, 'normal', colWidth);
      const rightLines = rightArea
        ? getWrappedLines(rightArea.topics.join(' · '), 7.8, 'normal', colWidth)
        : [];
      const rowH = Math.max(leftLines.length, rightLines.length) * 3.5 + 5.5;
      ensureSpace(rowH);

      const startY = y;
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8.0);
      doc.setTextColor(inkPrimary[0], inkPrimary[1], inkPrimary[2]);
      doc.text(leftArea.title, marginX, startY);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7.8);
      doc.setTextColor(inkBody[0], inkBody[1], inkBody[2]);
      leftLines.forEach((line, idx) => doc.text(line, marginX, startY + 3.6 + idx * 3.5));

      if (rightArea) {
        const rx = marginX + colWidth + colGap;
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(8.0);
        doc.setTextColor(inkPrimary[0], inkPrimary[1], inkPrimary[2]);
        doc.text(rightArea.title, rx, startY);
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(7.8);
        doc.setTextColor(inkBody[0], inkBody[1], inkBody[2]);
        rightLines.forEach((line, idx) => doc.text(line, rx, startY + 3.6 + idx * 3.5));
      }

      y = startY + rowH;
    }
  } else {
    EDUCATION_CONFIG.studyAreas.forEach((area) => {
      drawWrapped(`${area.title}: ${area.topics.join(', ')}`, 8.1, 'normal', inkBody, 3.7);
      y += 0.6;
    });
  }

  // ==================== TECHNICAL SKILLS ====================
  drawSectionHeading('Technical Skills', 20);
  if (!isAts) {
    const colGap = 6;
    const colWidth = (contentWidth - colGap) / 2;
    for (let i = 0; i < SKILLS_CONFIG.length; i += 2) {
      const leftCat = SKILLS_CONFIG[i];
      const rightCat = SKILLS_CONFIG[i + 1];
      const leftText = leftCat.skills.map((s) => s.name).join(' · ');
      const rightText = rightCat ? rightCat.skills.map((s) => s.name).join(' · ') : '';
      const leftLines = getWrappedLines(leftText, 7.9, 'normal', colWidth);
      const rightLines = rightCat ? getWrappedLines(rightText, 7.9, 'normal', colWidth) : [];
      const rowH = Math.max(leftLines.length, rightLines.length) * 3.6 + 5.6;
      ensureSpace(rowH);

      const startY = y;
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8.1);
      doc.setTextColor(inkPrimary[0], inkPrimary[1], inkPrimary[2]);
      doc.text(leftCat.name, marginX, startY);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7.9);
      doc.setTextColor(inkBody[0], inkBody[1], inkBody[2]);
      leftLines.forEach((line, idx) => doc.text(line, marginX, startY + 3.6 + idx * 3.6));

      if (rightCat) {
        const rx = marginX + colWidth + colGap;
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(8.1);
        doc.setTextColor(inkPrimary[0], inkPrimary[1], inkPrimary[2]);
        doc.text(rightCat.name, rx, startY);
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(7.9);
        doc.setTextColor(inkBody[0], inkBody[1], inkBody[2]);
        rightLines.forEach((line, idx) => doc.text(line, rx, startY + 3.6 + idx * 3.6));
      }

      y = startY + rowH;
    }
  } else {
    SKILLS_CONFIG.forEach((cat) => {
      drawWrapped(`${cat.name}: ${cat.skills.map((s) => s.name).join(', ')}`, 8.2, 'normal', inkBody, 3.8);
      y += 0.6;
    });
  }

  // ==================== CORE PROFESSIONAL COMPETENCIES ====================
  drawSectionHeading('Core Professional Competencies', 12);
  drawWrapped(
    CORE_COMPETENCIES_CONFIG.join(isAts ? ', ' : '   ·   '),
    8.2,
    'normal',
    inkBody,
    4.0
  );

  // ==================== FOOTER & PAGE NUMBERS ====================
  const totalPages = doc.getNumberOfPages();
  for (let p = 1; p <= totalPages; p += 1) {
    doc.setPage(p);
    doc.setDrawColor(ruleColor[0], ruleColor[1], ruleColor[2]);
    doc.setLineWidth(0.25);
    doc.line(marginX, pageHeight - 11, pageWidth - marginX, pageHeight - 11);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.6);
    doc.setTextColor(120, 134, 148);
    doc.text(
      `${PROFILE_CONFIG.fullName} — ${CONTACT_CONFIG.email} — ${CONTACT_CONFIG.githubUrl}`,
      marginX,
      pageHeight - 7.3
    );
    doc.text(`Page ${p} of ${totalPages}`, pageWidth - marginX, pageHeight - 7.3, {
      align: 'right',
    });
  }

  doc.save(isAts ? 'Stephen_Kariuki_CV_ATS.pdf' : 'Stephen_Kariuki_CV.pdf');
}
