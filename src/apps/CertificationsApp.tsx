import React, { useState } from 'react';
import { Award, Download, ExternalLink, Eye, EyeOff } from 'lucide-react';
import { ACHIEVEMENTS_CONFIG, CERTIFICATIONS_CONFIG } from '../data/portfolioConfig';

export function CertificationsApp() {
  const [expandedPdfId, setExpandedPdfId] = useState<string | null>('micro1-frontier-2026');

  return (
    <div className="h-full overflow-y-auto win-scroll bg-[#f8faf9] text-slate-900">
      <div className="max-w-3xl mx-auto p-6 sm:p-8 space-y-6">
        <div className="pb-4 border-b border-slate-200">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Professional Certifications
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Verified certificates and challenge participation credentials distinct from university qualifications.
          </p>
        </div>

        <div className="space-y-5">
          {CERTIFICATIONS_CONFIG.map((cert) => {
            const isPdfOpen = expandedPdfId === cert.id;
            const isLocalPdf = Boolean(cert.previewPdfUrl);

            return (
              <article
                key={cert.id}
                className="rounded-xl bg-[#f4f8f6] border border-[#cde0d7] p-5 sm:p-6 space-y-3.5"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                  <div className="flex items-start gap-3.5">
                    <div className="w-11 h-11 rounded-lg bg-[#164e3a] text-white flex items-center justify-center shrink-0">
                      <Award className="w-5 h-5" />
                    </div>
                    <div className="space-y-0.5">
                      <h2 className="text-base font-bold text-slate-950">
                        {cert.exactCredentialTitle || cert.title}
                      </h2>
                      <div className="text-xs text-slate-600 flex flex-wrap items-center gap-x-2 gap-y-0.5">
                        <span>
                          Issuer: <strong className="text-slate-800">{cert.issuer}</strong>
                        </span>
                        {cert.date && (
                          <>
                            <span className="text-slate-300" aria-hidden="true">·</span>
                            <span className="font-mono tabular-nums">{cert.date}</span>
                          </>
                        )}
                        {cert.credentialId && (
                          <>
                            <span className="text-slate-300" aria-hidden="true">·</span>
                            <span className="font-mono text-slate-700">ID: {cert.credentialId}</span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-[#164e3a] whitespace-nowrap shrink-0">
                    {cert.recognition}
                  </span>
                </div>

                <p className="text-sm text-slate-700 leading-relaxed">{cert.description}</p>

                {cert.signatory && (
                  <div className="text-xs text-slate-500">
                    Signed by {cert.signatory}
                  </div>
                )}

                <div className="pt-2 border-t border-[#cde0d7] flex flex-wrap items-center gap-2.5">
                  {isLocalPdf && cert.previewPdfUrl && (
                    <>
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedPdfId(isPdfOpen ? null : cert.id)
                        }
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#164e3a] hover:bg-[#113d2d] text-white text-xs font-medium transition-colors"
                      >
                        {isPdfOpen ? (
                          <>
                            <EyeOff className="w-3.5 h-3.5" />
                            Hide Certificate
                          </>
                        ) : (
                          <>
                            <Eye className="w-3.5 h-3.5" />
                            Preview Certificate
                          </>
                        )}
                      </button>
                      <a
                        href={cert.previewPdfUrl}
                        download="Stephen_Kariuki_micro1_Certificate.pdf"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-slate-50 border border-slate-300 text-slate-800 text-xs font-medium transition-colors"
                      >
                        <Download className="w-3.5 h-3.5" />
                        Download PDF
                      </a>
                    </>
                  )}

                  {cert.credentialUrl && !isLocalPdf && (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#164e3a] hover:bg-[#113d2d] text-white text-xs font-medium transition-colors"
                    >
                      Verify on {cert.issuer}
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>

                {isLocalPdf && isPdfOpen && cert.previewPdfUrl && (
                  <div className="pt-2">
                    <div className="rounded-lg overflow-hidden border border-slate-300 bg-white aspect-[4/3] sm:aspect-[16/10] w-full">
                      <iframe
                        src={`${cert.previewPdfUrl}#view=FitH`}
                        title={cert.exactCredentialTitle || cert.title}
                        className="w-full h-full border-0"
                      />
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>

        {ACHIEVEMENTS_CONFIG.length > 0 && (
          <section className="pt-4 border-t border-slate-200">
            <h2 className="text-sm font-semibold text-slate-900 mb-2">Achievements</h2>
            <ul className="space-y-1.5 text-sm text-slate-700 list-disc pl-5">
              {ACHIEVEMENTS_CONFIG.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </div>
  );
}
