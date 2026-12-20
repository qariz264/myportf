import React from 'react';
import { Briefcase } from 'lucide-react';
import { EXPERIENCE_CONFIG } from '../data/portfolioConfig';

export function ExperienceApp() {
  return (
    <div className="h-full overflow-y-auto win-scroll bg-[#f8faf9] text-slate-900">
      <div className="max-w-3xl mx-auto p-6 sm:p-8 space-y-6">
        <div className="pb-4 border-b border-slate-200">
          <div className="flex items-center gap-2 text-[#164e3a] text-xs font-medium mb-1">
            <Briefcase className="w-4 h-4" />
            Software Engineering & Product Development
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Professional Experience
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Independent freelance development and product leadership through Alpha Tech.
          </p>
        </div>

        <div className="divide-y divide-slate-200">
          {EXPERIENCE_CONFIG.map((item) => (
            <article key={item.id} className="py-6 first:pt-2 space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                <div>
                  <h2 className="text-base font-bold text-slate-950">{item.role}</h2>
                  <div className="text-sm text-[#164e3a] font-medium">
                    {item.organization}
                  </div>
                </div>
                <span className="text-xs text-slate-500">
                  {item.dateLabel || item.type}
                </span>
              </div>

              <p className="text-sm text-slate-600 leading-relaxed max-w-[68ch]">
                {item.description}
              </p>

              <ul className="space-y-1.5 pt-1">
                {item.responsibilities.map((resp, idx) => (
                  <li key={idx} className="text-xs sm:text-[13px] text-slate-700 leading-snug flex gap-2.5">
                    <span className="text-[#164e3a] font-bold shrink-0" aria-hidden="true">•</span>
                    <span>{resp}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-1 text-xs text-slate-500">
                <span className="font-medium text-slate-700 mr-1.5">Focus areas:</span>
                {item.skills.join(' · ')}
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
