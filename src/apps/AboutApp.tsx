import React from 'react';
import { FolderOpen, FileText, Mail, MapPin, GraduationCap } from 'lucide-react';
import { PROFILE_CONFIG } from '../data/portfolioConfig';
import type { AppId } from '../types/desktop';

interface AboutAppProps {
  onOpenApp: (appId: AppId) => void;
}

export function AboutApp({ onOpenApp }: AboutAppProps) {
  return (
    <div className="h-full overflow-y-auto win-scroll bg-[#f8faf9] text-slate-900">
      <div className="max-w-3xl mx-auto p-6 sm:p-8 space-y-8">
        {/* Profile Header */}
        <div className="flex flex-col sm:flex-row gap-6 items-start pb-6 border-b border-slate-200">
          {/* Portrait Placeholder Frame (configurable via PROFILE_CONFIG.profilePhotoUrl) */}
          <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-2xl overflow-hidden shrink-0 border border-slate-200 bg-gradient-to-br from-emerald-900 via-emerald-800 to-slate-800 flex flex-col items-center justify-center text-white shadow-sm">
            {PROFILE_CONFIG.profilePhotoUrl ? (
              <img
                src={PROFILE_CONFIG.profilePhotoUrl}
                alt={PROFILE_CONFIG.fullName}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            ) : (
              <span className="text-4xl font-semibold tracking-tight">
                {PROFILE_CONFIG.initials}
              </span>
            )}
          </div>

          <div className="flex-1 min-w-0">
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              {PROFILE_CONFIG.fullName}
            </h1>
            <p className="text-sm font-medium text-emerald-800 mt-1">{PROFILE_CONFIG.title}</p>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 mt-3 text-xs text-slate-600">
              <span className="inline-flex items-center gap-1.5">
                <GraduationCap className="w-3.5 h-3.5 text-slate-500" />
                {PROFILE_CONFIG.institution}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-slate-500" />
                {PROFILE_CONFIG.location}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2 mt-4">
              <button
                type="button"
                onClick={() => onOpenApp('projects')}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-medium transition-colors"
              >
                <FolderOpen className="w-3.5 h-3.5" />
                View My Projects
              </button>
              <button
                type="button"
                onClick={() => onOpenApp('cv')}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white hover:bg-slate-50 border border-slate-300 text-slate-800 text-xs font-medium transition-colors"
              >
                <FileText className="w-3.5 h-3.5" />
                Open My CV
              </button>
              <button
                type="button"
                onClick={() => onOpenApp('contact')}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white hover:bg-slate-50 border border-slate-300 text-slate-800 text-xs font-medium transition-colors"
              >
                <Mail className="w-3.5 h-3.5" />
                Contact Me
              </button>
            </div>
          </div>
        </div>

        {/* Authentic Introduction */}
        <section className="space-y-3">
          <h2 className="text-base font-semibold text-slate-900">Introduction</h2>
          <div className="space-y-3 text-sm sm:text-[15px] text-slate-700 leading-relaxed max-w-[68ch]">
            {PROFILE_CONFIG.introductionParagraphs.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>
        </section>

        {/* Interests & Ambitions */}
        <section className="pt-6 border-t border-slate-200">
          <h2 className="text-base font-semibold text-slate-900 mb-4">
            Focus Areas and Ambitions
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
            {PROFILE_CONFIG.interests.map((item) => (
              <div key={item.heading} className="space-y-1.5">
                <h3 className="text-sm font-semibold text-slate-900">{item.heading}</h3>
                <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
