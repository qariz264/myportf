import React from 'react';
import { ArrowLeft, ExternalLink, Github, Layers } from 'lucide-react';
import { PROJECTS_CONFIG } from '../data/portfolioConfig';

interface ProjectDetailAppProps {
  projectId: string;
  onBackToProjects: () => void;
}

export function ProjectDetailApp({ projectId, onBackToProjects }: ProjectDetailAppProps) {
  const project = PROJECTS_CONFIG.find((p) => p.id === projectId);

  if (!project) {
    return (
      <div className="p-8 text-center">
        <p className="text-sm text-slate-600 mb-4">Project entry not found.</p>
        <button
          type="button"
          onClick={onBackToProjects}
          className="px-4 py-2 rounded-lg bg-[#164e3a] text-white text-xs font-medium"
        >
          Back to My Projects
        </button>
      </div>
    );
  }

  const verifiedTech = project.technologies.filter((t) => t.configured);

  return (
    <div className="h-full overflow-y-auto win-scroll bg-[#f8faf9] text-slate-900">
      <div className="max-w-3xl mx-auto p-5 sm:p-7 space-y-6">
        <button
          type="button"
          onClick={onBackToProjects}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-[#164e3a] transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to My Projects
        </button>

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-5 border-b border-slate-200">
          <div className="flex items-start gap-3.5">
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center text-white text-sm font-semibold shadow-sm shrink-0"
              style={{ backgroundColor: project.accentColor }}
            >
              {project.monogram}
            </div>
            <div>
              <div className="text-xs font-medium text-[#164e3a]">{project.category}</div>
              <h1 className="text-2xl font-bold tracking-tight text-slate-900 mt-0.5">
                {project.name}
              </h1>
              <p className="text-sm text-slate-600 mt-1">{project.tagline}</p>
            </div>
          </div>

          {(project.liveUrl || project.githubUrl) && (
            <div className="flex items-center gap-2 shrink-0 flex-wrap">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#164e3a] hover:bg-[#113d2d] text-white text-xs font-medium transition-colors"
                >
                  Live Demo
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white hover:bg-slate-50 border border-slate-300 text-slate-800 text-xs font-medium transition-colors"
                >
                  <Github className="w-3.5 h-3.5" />
                  Repository
                </a>
              )}
            </div>
          )}
        </div>

        {/* Hero Visual */}
        <div className="rounded-xl overflow-hidden border border-slate-200/90 bg-white">
          {project.image ? (
            <img
              src={project.image}
              alt={`${project.name} visual preview`}
              referrerPolicy="no-referrer"
              className="w-full aspect-[16/9] object-cover"
            />
          ) : (
            <div
              className="w-full aspect-[16/8] flex flex-col items-center justify-center text-white px-6 text-center"
              style={{ backgroundColor: project.accentColor }}
            >
              <div className="text-4xl font-bold tracking-tight mb-2">{project.monogram}</div>
              <div className="text-base font-medium">{project.name}</div>
              <div className="text-xs text-white/80 mt-1">{project.category}</div>
            </div>
          )}
        </div>

        {/* Overview & Problem */}
        <div className="space-y-4">
          <div>
            <h2 className="text-sm font-semibold text-slate-900 mb-1.5">Project Overview</h2>
            <p className="text-sm text-slate-700 leading-relaxed">{project.overview}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            <div>
              <h2 className="text-sm font-semibold text-slate-900 mb-1.5">Problem Addressed</h2>
              <p className="text-sm text-slate-600 leading-relaxed">{project.problemSolved}</p>
            </div>
            <div>
              <h2 className="text-sm font-semibold text-slate-900 mb-1.5">Solution Implemented</h2>
              <p className="text-sm text-slate-600 leading-relaxed">{project.solutionImplemented}</p>
            </div>
          </div>
        </div>

        {/* Technical Focus & Features */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-5 border-t border-slate-200">
          <div>
            <h2 className="text-sm font-semibold text-slate-900 mb-2.5">Key Capabilities</h2>
            <ul className="space-y-2">
              {project.features.map((feature, idx) => (
                <li key={idx} className="text-sm text-slate-700 leading-snug flex gap-2.5">
                  <span className="text-[#164e3a] font-bold shrink-0" aria-hidden="true">•</span>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-semibold text-slate-900 mb-2.5 flex items-center gap-1.5">
              <Layers className="w-4 h-4 text-slate-500" />
              Technical Focus
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              {project.technicalFocus.join(' · ')}
            </p>
            {verifiedTech.length > 0 && (
              <div className="mt-4">
                <h3 className="text-xs font-semibold text-slate-800 mb-1">Verified Technologies</h3>
                <p className="text-xs text-slate-600">
                  {verifiedTech.map((t) => t.name).join(' · ')}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Contribution */}
        <div className="pt-5 border-t border-slate-200">
          <h2 className="text-sm font-semibold text-slate-900 mb-1.5">Technical Contribution</h2>
          <p className="text-sm text-slate-700 leading-relaxed">{project.contribution}</p>
        </div>
      </div>
    </div>
  );
}
