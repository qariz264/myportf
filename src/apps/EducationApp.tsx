import React from 'react';
import { Award, GraduationCap } from 'lucide-react';
import { CERTIFICATIONS_CONFIG, EDUCATION_CONFIG } from '../data/portfolioConfig';
import type { AppId } from '../types/desktop';

interface EducationAppProps {
  onOpenApp: (appId: AppId) => void;
}

export function EducationApp({ onOpenApp }: EducationAppProps) {
  return (
    <div className="h-full overflow-y-auto win-scroll bg-[#f8faf9] text-slate-900">
      <div className="max-w-3xl mx-auto p-6 sm:p-8 space-y-7">
        <div className="pb-5 border-b border-slate-200 flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl bg-stone-700 text-amber-100 flex items-center justify-center shrink-0">
            <GraduationCap className="w-6 h-6" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h1 className="text-2xl font-bold tracking-tight text-slate-900">
                {EDUCATION_CONFIG.institution}
              </h1>
              <span className="text-xs font-mono tabular-nums text-slate-600">
                {EDUCATION_CONFIG.timeframe}
              </span>
            </div>
            <div className="text-sm font-medium text-[#164e3a] mt-1">
              {EDUCATION_CONFIG.programme}
            </div>
          </div>
        </div>

        <section className="space-y-2">
          <h2 className="text-sm font-semibold text-slate-900">Programme Overview</h2>
          <p className="text-sm text-slate-600 leading-relaxed max-w-[68ch]">
            {EDUCATION_CONFIG.overview}
          </p>
        </section>

        <section className="pt-5 border-t border-slate-200 space-y-4">
          <h2 className="text-sm font-semibold text-slate-900">Areas of Academic Study</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-5">
            {EDUCATION_CONFIG.studyAreas.map((area) => (
              <div key={area.id} className="space-y-1.5">
                <h3 className="text-sm font-semibold text-slate-900">{area.title}</h3>
                <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                  {area.topics.join(' · ')}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="pt-5 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white border rounded-xl p-4 border-slate-200">
          <div className="flex items-start gap-3">
            <Award className="w-5 h-5 text-[#164e3a] shrink-0 mt-0.5" />
            <div>
              <h3 className="text-sm font-semibold text-slate-900">
                Certifications and Credentials ({CERTIFICATIONS_CONFIG.length})
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                {CERTIFICATIONS_CONFIG.map((c) => `${c.issuer} (${c.title})`).join(' · ')}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onOpenApp('certifications')}
            className="px-3.5 py-2 rounded-lg bg-[#164e3a] hover:bg-[#113d2d] text-white text-xs font-medium whitespace-nowrap shrink-0 transition-colors"
          >
            View Certification
          </button>
        </section>
      </div>
    </div>
  );
}
