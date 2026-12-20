import React, { useState } from 'react';
import {
  Award,
  Check,
  Download,
  ExternalLink,
  Printer,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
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
import { downloadCvAsPdf } from '../utils/generateCvPdf';

function DesignedCvDocument() {
  return (
    <div className="bg-white border border-slate-300/80 shadow-md overflow-hidden text-slate-900">
      {/* Subtle top executive accent bar */}
      <div className="h-1.5 w-full bg-[#164e3a]" aria-hidden="true" />

      <div className="p-7 sm:p-12 space-y-8">
        {/* Document Header */}
        <header className="pb-6 border-b border-slate-200 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <h1 className="text-3xl sm:text-[34px] font-bold tracking-tight text-slate-950 leading-none">
              {PROFILE_CONFIG.fullName}
            </h1>
            <p className="text-[11px] sm:text-xs font-semibold tracking-[0.14em] uppercase text-[#164e3a]">
              {PROFILE_CONFIG.title}
            </p>
          </div>

          <div className="text-xs text-slate-600 sm:text-right space-y-1 leading-snug shrink-0">
            <div>{PROFILE_CONFIG.location}</div>
            <div>
              <a
                href={`mailto:${CONTACT_CONFIG.email}`}
                className="hover:text-[#164e3a] hover:underline"
              >
                {CONTACT_CONFIG.email}
              </a>
            </div>
            {CONTACT_CONFIG.whatsappConfigured && CONTACT_CONFIG.whatsappNumber && (
              <div>
                <a
                  href={`https://wa.me/${CONTACT_CONFIG.whatsappNumber.replace(/\D/g, '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#164e3a] hover:underline"
                >
                  WhatsApp: {CONTACT_CONFIG.whatsappDisplay}
                </a>
              </div>
            )}
            <div className="flex flex-wrap sm:justify-end gap-x-3 gap-y-0.5">
              <a
                href={CONTACT_CONFIG.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-[#164e3a] hover:underline"
              >
                {CONTACT_CONFIG.githubHandle}
                <ExternalLink className="w-3 h-3 text-slate-400 print:hidden" />
              </a>
            </div>
            {CONTACT_CONFIG.linkedinConfigured && CONTACT_CONFIG.linkedinUrl && (
              <div>
                <a
                  href={CONTACT_CONFIG.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#164e3a] hover:underline"
                >
                  {CONTACT_CONFIG.linkedinHandle}
                  <ExternalLink className="w-3 h-3 text-slate-400 print:hidden" />
                </a>
              </div>
            )}
          </div>
        </header>

        {/* Professional Profile */}
        <section className="space-y-2.5">
          <h2 className="text-[11px] font-bold tracking-[0.16em] uppercase text-[#164e3a] border-b border-[#164e3a]/25 pb-1.5">
            Professional Profile
          </h2>
          <p className="text-[13.5px] text-slate-700 leading-[1.68] max-w-[74ch]">
            {PROFILE_CONFIG.cvSummary}
          </p>
        </section>

        {/* Professional Experience */}
        <section className="space-y-5">
          <h2 className="text-[11px] font-bold tracking-[0.16em] uppercase text-[#164e3a] border-b border-[#164e3a]/25 pb-1.5">
            Professional Experience
          </h2>

          <div className="space-y-6">
            {EXPERIENCE_CONFIG.map((exp, idx) => (
              <div
                key={exp.id}
                className={idx > 0 ? 'pt-5 border-t border-slate-100 space-y-2.5' : 'space-y-2.5'}
              >
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                  <div>
                    <h3 className="text-[15.5px] font-bold text-slate-950">{exp.role}</h3>
                    <div className="text-[13px] font-semibold text-[#164e3a]">
                      {exp.organization}
                    </div>
                  </div>
                  <span className="text-xs text-slate-500 whitespace-nowrap">
                    {exp.dateLabel || exp.type}
                  </span>
                </div>

                <p className="text-[13px] text-slate-700 leading-relaxed">{exp.description}</p>

                <ul className="space-y-1.5 pl-0">
                  {exp.responsibilities.map((resp, rIdx) => (
                    <li
                      key={rIdx}
                      className="text-[12.5px] text-slate-700 leading-[1.55] flex gap-2.5"
                    >
                      <span
                        className="text-[#164e3a] font-bold mt-[1px] shrink-0"
                        aria-hidden="true"
                      >
                        •
                      </span>
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Professional Certifications — Prominently Framed, Distinct from Degree */}
        <section className="space-y-3">
          <h2 className="text-[11px] font-bold tracking-[0.16em] uppercase text-[#164e3a] border-b border-[#164e3a]/25 pb-1.5">
            Professional Certifications
          </h2>

          <div className="space-y-3">
            {CERTIFICATIONS_CONFIG.map((cert) => (
              <div
                key={cert.id}
                className="rounded-lg bg-[#f4f8f6] border border-[#cde0d7] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-start justify-between gap-3"
              >
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-md bg-[#164e3a] text-white flex items-center justify-center shrink-0 mt-0.5 print:hidden">
                    <Award className="w-4.5 h-4.5" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-[14.5px] font-bold text-slate-950">
                      {cert.exactCredentialTitle || cert.title}
                    </h3>
                    <div className="text-xs text-slate-600">
                      <span>Awarding Organization: <strong className="text-slate-800">{cert.issuer}</strong></span>
                      <span className="mx-2 text-slate-300" aria-hidden="true">·</span>
                      <span>Credential: <strong className="text-slate-800">{cert.credential}</strong></span>
                      {cert.date && (
                        <>
                          <span className="mx-2 text-slate-300" aria-hidden="true">·</span>
                          <span>{cert.date}</span>
                        </>
                      )}
                    </div>
                    <p className="text-[12.5px] text-slate-600 leading-relaxed pt-0.5">
                      {cert.description}
                    </p>
                    {cert.credentialId && (
                      <div className="text-[11.5px] font-mono text-slate-500">
                        Credential ID: {cert.credentialId}
                      </div>
                    )}
                    {cert.credentialUrl && (
                      <a
                        href={cert.credentialUrl}
                        target={cert.previewPdfUrl ? '_blank' : '_blank'}
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#164e3a] hover:underline pt-0.5"
                      >
                        {cert.previewPdfUrl ? 'View certificate PDF' : 'Verify credential'}
                        <ExternalLink className="w-3 h-3 print:hidden" />
                      </a>
                    )}
                  </div>
                </div>
                <span className="text-[11px] font-semibold text-[#164e3a] whitespace-nowrap shrink-0">
                  {cert.recognition}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Selected Software Engineering Projects */}
        <section className="space-y-4">
          <h2 className="text-[11px] font-bold tracking-[0.16em] uppercase text-[#164e3a] border-b border-[#164e3a]/25 pb-1.5">
            Selected Software Engineering Projects
          </h2>

          <div className="space-y-5">
            {PROJECTS_CONFIG.map((project, idx) => (
              <article
                key={project.id}
                className={
                  idx > 0
                    ? 'pt-4 border-t border-slate-200/80 space-y-2.5'
                    : 'space-y-2.5'
                }
              >
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                  <h3 className="text-[15px] font-bold text-slate-950">{project.name}</h3>
                  <span className="text-xs font-medium text-[#164e3a]">{project.category}</span>
                </div>

                <p className="text-[12.5px] text-slate-700 leading-[1.58]">{project.overview}</p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 pt-1 text-[12px] leading-[1.55]">
                  <div>
                    <span className="font-semibold text-slate-900">Problem addressed: </span>
                    <span className="text-slate-600">{project.problemSolved}</span>
                  </div>
                  <div>
                    <span className="font-semibold text-slate-900">Solution implemented: </span>
                    <span className="text-slate-600">{project.solutionImplemented}</span>
                  </div>
                </div>

                <div className="text-[12px] leading-[1.55]">
                  <span className="font-semibold text-slate-900">Technical contribution: </span>
                  <span className="text-slate-700">{project.contribution}</span>
                </div>

                <div className="text-[11.5px] text-slate-600">
                  <span className="font-semibold text-slate-800 mr-1.5">Technical focus:</span>
                  {project.technicalFocus.join(' · ')}
                </div>

                {project.technologies.some((t) => t.configured) && (
                  <div className="text-[11.5px] text-slate-600">
                    <span className="font-semibold text-slate-800 mr-1.5">Technologies:</span>
                    {project.technologies
                      .filter((t) => t.configured)
                      .map((t) => t.name)
                      .join(' · ')}
                  </div>
                )}

                {(project.liveUrl || project.githubUrl) && (
                  <div className="flex flex-wrap gap-4 text-[11.5px] pt-0.5">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#164e3a] font-medium hover:underline"
                      >
                        Live project
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#164e3a] font-medium hover:underline"
                      >
                        GitHub repository
                      </a>
                    )}
                  </div>
                )}
              </article>
            ))}
          </div>
        </section>

        {/* Education */}
        <section className="space-y-4">
          <h2 className="text-[11px] font-bold tracking-[0.16em] uppercase text-[#164e3a] border-b border-[#164e3a]/25 pb-1.5">
            Education
          </h2>

          <div className="space-y-2">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
              <div>
                <h3 className="text-[15px] font-bold text-slate-950">
                  {EDUCATION_CONFIG.institution}
                </h3>
                <div className="text-[13px] font-semibold text-[#164e3a]">
                  {EDUCATION_CONFIG.programme}
                </div>
              </div>
              <span className="text-xs font-mono tabular-nums text-slate-600 whitespace-nowrap">
                {EDUCATION_CONFIG.timeframe}
              </span>
            </div>
            <p className="text-[12.5px] text-slate-700 leading-relaxed">
              {EDUCATION_CONFIG.overview}
            </p>
          </div>

          <div className="pt-1">
            <h4 className="text-xs font-semibold text-slate-900 mb-3">Areas of Academic Study</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
              {EDUCATION_CONFIG.studyAreas.map((area) => (
                <div key={area.id} className="space-y-1">
                  <div className="text-[12.5px] font-semibold text-slate-900">{area.title}</div>
                  <p className="text-[12px] text-slate-600 leading-relaxed">
                    {area.topics.join(' · ')}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Technical Skills */}
        <section className="space-y-3.5">
          <h2 className="text-[11px] font-bold tracking-[0.16em] uppercase text-[#164e3a] border-b border-[#164e3a]/25 pb-1.5">
            Technical Skills
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
            {SKILLS_CONFIG.map((cat) => (
              <div key={cat.id} className="space-y-1">
                <h3 className="text-[12.5px] font-semibold text-slate-900">{cat.name}</h3>
                <p className="text-[12px] text-slate-600 leading-relaxed">
                  {cat.skills.map((s) => s.name).join(' · ')}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Core Professional Competencies */}
        <section className="space-y-2.5">
          <h2 className="text-[11px] font-bold tracking-[0.16em] uppercase text-[#164e3a] border-b border-[#164e3a]/25 pb-1.5">
            Core Professional Competencies
          </h2>
          <p className="text-[12.5px] text-slate-700 leading-[1.75]">
            {CORE_COMPETENCIES_CONFIG.join('  ·  ')}
          </p>
        </section>

        {/* Quiet Print/Document Footer */}
        <footer className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px] text-slate-400">
          <span>{PROFILE_CONFIG.fullName} — Curriculum Vitae</span>
          <span>
            {CONTACT_CONFIG.email} · {CONTACT_CONFIG.githubHandle}
          </span>
        </footer>
      </div>
    </div>
  );
}

function AtsCvDocument() {
  return (
    <div className="bg-white border border-slate-300 shadow-sm p-7 sm:p-11 space-y-6 text-slate-900 font-sans">
      {/* Strict Single-Column Standard Header */}
      <header className="pb-3.5 border-b border-slate-900 space-y-1">
        <h1 className="text-2xl font-bold tracking-tight text-slate-950">
          {PROFILE_CONFIG.fullName}
        </h1>
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-800">
          {PROFILE_CONFIG.title}
        </p>
        <p className="text-xs text-slate-700 leading-relaxed">
          {PROFILE_CONFIG.location} | {CONTACT_CONFIG.email} | {CONTACT_CONFIG.whatsappDisplay}
          <br />
          {CONTACT_CONFIG.githubUrl} | {CONTACT_CONFIG.linkedinUrl}
        </p>
      </header>

      <section className="space-y-1.5">
        <h2 className="text-xs font-bold uppercase tracking-wider text-slate-950 border-b border-slate-400 pb-0.5">
          Professional Summary
        </h2>
        <p className="text-[12.5px] text-slate-800 leading-relaxed">{PROFILE_CONFIG.cvSummary}</p>
      </section>

      <section className="space-y-3.5">
        <h2 className="text-xs font-bold uppercase tracking-wider text-slate-950 border-b border-slate-400 pb-0.5">
          Professional Experience
        </h2>
        {EXPERIENCE_CONFIG.map((exp) => (
          <div key={exp.id} className="space-y-1.5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-[13px] font-bold text-slate-950">
                {exp.role} — {exp.organization}
              </h3>
              <span className="text-xs text-slate-600">{exp.dateLabel || exp.type}</span>
            </div>
            <p className="text-[12.5px] text-slate-800 leading-relaxed">{exp.description}</p>
            <ul className="list-disc pl-5 space-y-1 text-[12.5px] text-slate-800 leading-snug">
              {exp.responsibilities.map((resp, idx) => (
                <li key={idx}>{resp}</li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <section className="space-y-2">
        <h2 className="text-xs font-bold uppercase tracking-wider text-slate-950 border-b border-slate-400 pb-0.5">
          Certifications
        </h2>
        {CERTIFICATIONS_CONFIG.map((cert) => (
          <div key={cert.id} className="space-y-0.5 text-[12.5px] text-slate-800">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <span className="font-bold text-slate-950">
                {cert.exactCredentialTitle || cert.title}
              </span>
              <span className="text-xs text-slate-600">{cert.recognition}</span>
            </div>
            <div>
              Awarding Organization: {cert.issuer} | Credential: {cert.credential}
              {cert.date ? ` | Issued: ${cert.date}` : ''}
            </div>
            <p className="text-slate-700 leading-relaxed">{cert.description}</p>
            {cert.credentialId && <div>Credential ID: {cert.credentialId}</div>}
            {cert.credentialUrl && <div>Verification: {cert.credentialUrl}</div>}
          </div>
        ))}
      </section>

      <section className="space-y-3.5">
        <h2 className="text-xs font-bold uppercase tracking-wider text-slate-950 border-b border-slate-400 pb-0.5">
          Selected Software Engineering Projects
        </h2>
        {PROJECTS_CONFIG.map((project) => (
          <div key={project.id} className="space-y-1 text-[12.5px] text-slate-800">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-bold text-slate-950">{project.name}</h3>
              <span className="text-xs text-slate-600">{project.category}</span>
            </div>
            <p className="leading-relaxed">{project.overview}</p>
            <p className="leading-relaxed">
              <span className="font-semibold text-slate-950">Problem Addressed: </span>
              {project.problemSolved}
            </p>
            <p className="leading-relaxed">
              <span className="font-semibold text-slate-950">Solution Implemented: </span>
              {project.solutionImplemented}
            </p>
            <p className="leading-relaxed">
              <span className="font-semibold text-slate-950">Technical Contribution: </span>
              {project.contribution}
            </p>
            <p className="leading-relaxed">
              <span className="font-semibold text-slate-950">Technical Focus: </span>
              {project.technicalFocus.join(', ')}
            </p>
            {project.technologies.some((t) => t.configured) && (
              <p>
                <span className="font-semibold text-slate-950">Technologies: </span>
                {project.technologies
                  .filter((t) => t.configured)
                  .map((t) => t.name)
                  .join(', ')}
              </p>
            )}
          </div>
        ))}
      </section>

      <section className="space-y-2">
        <h2 className="text-xs font-bold uppercase tracking-wider text-slate-950 border-b border-slate-400 pb-0.5">
          Education
        </h2>
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div className="font-bold text-[13px] text-slate-950">
            {EDUCATION_CONFIG.institution}
          </div>
          <span className="text-xs font-mono tabular-nums text-slate-700">
            {EDUCATION_CONFIG.timeframe}
          </span>
        </div>
        <div className="text-[12.5px] font-semibold text-slate-900">
          {EDUCATION_CONFIG.programme}
        </div>
        <p className="text-[12.5px] text-slate-800 leading-relaxed">{EDUCATION_CONFIG.overview}</p>
        <div className="space-y-1 pt-1 text-[12px] text-slate-800">
          {EDUCATION_CONFIG.studyAreas.map((area) => (
            <div key={area.id}>
              <span className="font-semibold text-slate-950">{area.title}: </span>
              <span>{area.topics.join(', ')}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-1.5">
        <h2 className="text-xs font-bold uppercase tracking-wider text-slate-950 border-b border-slate-400 pb-0.5">
          Technical Skills
        </h2>
        <div className="space-y-1 text-[12.5px] text-slate-800">
          {SKILLS_CONFIG.map((cat) => (
            <div key={cat.id}>
              <span className="font-semibold text-slate-950">{cat.name}: </span>
              <span>{cat.skills.map((s) => s.name).join(', ')}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-1.5">
        <h2 className="text-xs font-bold uppercase tracking-wider text-slate-950 border-b border-slate-400 pb-0.5">
          Core Professional Competencies
        </h2>
        <p className="text-[12.5px] text-slate-800 leading-relaxed">
          {CORE_COMPETENCIES_CONFIG.join(', ')}
        </p>
      </section>
    </div>
  );
}

export function CvApp() {
  const [version, setVersion] = useState<CvVersion>('designed');
  const [zoom, setZoom] = useState(100);
  const [downloading, setDownloading] = useState(false);
  const [downloaded, setDownloaded] = useState(false);

  const handleDownloadPdf = async () => {
    setDownloading(true);
    try {
      await downloadCvAsPdf(version);
      setDownloaded(true);
      window.setTimeout(() => setDownloaded(false), 2400);
    } finally {
      setDownloading(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="flex flex-col h-full bg-[#e4e9e6] text-slate-900">
      {/* Document Viewer Toolbar */}
      <div className="shrink-0 flex flex-wrap items-center justify-between gap-2 px-3 sm:px-4 py-2 bg-white border-b border-black/10">
        {/* Dual-Version Switcher */}
        <div className="flex items-center gap-3 min-w-0">
          <div
            role="tablist"
            aria-label="CV format version"
            className="flex items-center gap-1 p-0.5 bg-slate-100 rounded-lg border border-slate-200/80"
          >
            <button
              type="button"
              role="tab"
              aria-selected={version === 'designed'}
              onClick={() => setVersion('designed')}
              className={`px-3 py-1 rounded-md text-xs font-medium whitespace-nowrap transition-colors ${
                version === 'designed'
                  ? 'bg-white text-slate-950 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Designed
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={version === 'ats'}
              onClick={() => setVersion('ats')}
              className={`px-3 py-1 rounded-md text-xs font-medium whitespace-nowrap transition-colors ${
                version === 'ats'
                  ? 'bg-white text-slate-950 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              ATS Version
            </button>
          </div>
          <span className="hidden lg:inline text-xs font-mono text-slate-500 truncate whitespace-nowrap">
            {version === 'ats' ? 'Stephen_Kariuki_CV_ATS.pdf' : 'Stephen_Kariuki_CV.pdf'}
          </span>
        </div>

        {/* Zoom, Print, PDF Export */}
        <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
          <div className="hidden sm:flex items-center gap-1 bg-slate-100 rounded-md p-0.5 border border-slate-200">
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(75, z - 10))}
              aria-label="Zoom out"
              className="p-1.5 rounded text-slate-600 hover:bg-white hover:text-slate-900"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <span className="text-[11px] font-mono tabular-nums text-slate-700 w-10 text-center">
              {zoom}%
            </span>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(120, z + 10))}
              aria-label="Zoom in"
              className="p-1.5 rounded text-slate-600 hover:bg-white hover:text-slate-900"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
          </div>

          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-white hover:bg-slate-50 border border-slate-300 text-xs font-medium text-slate-800 whitespace-nowrap transition-colors"
          >
            <Printer className="w-3.5 h-3.5" />
            Print
          </button>

          <button
            type="button"
            disabled={downloading}
            onClick={handleDownloadPdf}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md bg-[#164e3a] hover:bg-[#113d2d] disabled:opacity-60 text-white text-xs font-medium whitespace-nowrap transition-colors"
          >
            {downloaded ? (
              <>
                <Check className="w-3.5 h-3.5" />
                PDF Saved
              </>
            ) : downloading ? (
              <>
                <Download className="w-3.5 h-3.5" />
                Preparing PDF...
              </>
            ) : (
              <>
                <Download className="w-3.5 h-3.5" />
                Download PDF
              </>
            )}
          </button>
        </div>
      </div>

      {/* Document Viewport */}
      <div className="flex-1 min-h-0 overflow-auto win-scroll p-3 sm:p-7">
        <div className="flex justify-center">
          <article
            id="cv-printable-document"
            style={{
              width: zoom !== 100 ? `${Math.round(816 * (zoom / 100))}px` : undefined,
            }}
            className="w-full max-w-[816px]"
          >
            {version === 'designed' ? <DesignedCvDocument /> : <AtsCvDocument />}
          </article>
        </div>
      </div>
    </div>
  );
}
