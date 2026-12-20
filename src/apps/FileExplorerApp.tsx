import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ChevronRight,
  Download,
  ExternalLink,
  FileText,
  Folder,
  FolderOpen,
  Globe,
  HardDrive,
  LayoutGrid,
  List,
  Monitor,
  PanelRight,
  Star,
} from 'lucide-react';
import { DESKTOP_ICONS, getAppDefinition } from '../data/appsRegistry';
import { PROFILE_CONFIG, PROJECTS_CONFIG } from '../data/portfolioConfig';
import type { AppId, ExplorerFolderId, ProjectItem } from '../types/desktop';
import { downloadCvAsPdf } from '../utils/generateCvPdf';

interface FileExplorerAppProps {
  initialFolder?: ExplorerFolderId;
  onOpenApp: (appId: AppId) => void;
  onOpenProject: (projectId: string) => void;
}

interface ExplorerEntry {
  id: string;
  name: string;
  type: 'folder' | 'app' | 'project' | 'document';
  subtitle: string;
  meta: string;
  appId?: AppId;
  project?: ProjectItem;
  targetFolder?: ExplorerFolderId;
  action?: () => void;
}

const SIDEBAR_ITEMS: { id: ExplorerFolderId; label: string; icon: React.ReactNode }[] = [
  { id: 'quick-access', label: 'Quick Access', icon: <Star className="w-4 h-4 text-amber-600" /> },
  { id: 'this-pc', label: 'This PC', icon: <Monitor className="w-4 h-4 text-slate-600" /> },
  { id: 'desktop', label: 'Desktop', icon: <Monitor className="w-4 h-4 text-emerald-700" /> },
  { id: 'documents', label: 'Documents', icon: <FileText className="w-4 h-4 text-sky-700" /> },
  { id: 'downloads', label: 'Downloads', icon: <Download className="w-4 h-4 text-teal-700" /> },
  { id: 'projects', label: 'Projects', icon: <FolderOpen className="w-4 h-4 text-amber-600" /> },
  { id: 'cv', label: 'CV', icon: <FileText className="w-4 h-4 text-blue-700" /> },
];

const FOLDER_LABELS: Record<ExplorerFolderId, string> = {
  'quick-access': 'Quick Access',
  'this-pc': 'This PC',
  desktop: 'Desktop',
  documents: 'Documents',
  downloads: 'Downloads',
  projects: 'My Projects',
  cv: 'CV',
};

export function FileExplorerApp({
  initialFolder = 'this-pc',
  onOpenApp,
  onOpenProject,
}: FileExplorerAppProps) {
  const [history, setHistory] = useState<ExplorerFolderId[]>([initialFolder]);
  const [historyIndex, setHistoryIndex] = useState(0);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showPreview, setShowPreview] = useState(true);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const currentFolder = history[historyIndex];

  const navigate = (folder: ExplorerFolderId) => {
    if (folder === currentFolder) return;
    const next = [...history.slice(0, historyIndex + 1), folder];
    setHistory(next);
    setHistoryIndex(next.length - 1);
    setSelectedId(null);
  };

  const goBack = () => {
    if (historyIndex > 0) {
      setHistoryIndex((i) => i - 1);
      setSelectedId(null);
    }
  };

  const goForward = () => {
    if (historyIndex < history.length - 1) {
      setHistoryIndex((i) => i + 1);
      setSelectedId(null);
    }
  };

  const goUp = () => {
    if (currentFolder !== 'this-pc') navigate('this-pc');
  };

  const entries: ExplorerEntry[] = useMemo(() => {
    switch (currentFolder) {
      case 'projects':
        return PROJECTS_CONFIG.map((project) => ({
          id: `project:${project.id}`,
          name: project.name,
          type: 'project',
          subtitle: project.category,
          meta: project.folderDate,
          project,
        }));
      case 'desktop':
        return DESKTOP_ICONS.map((app) => ({
          id: `app:${app.id}`,
          name: app.label,
          type: 'app',
          subtitle: app.description,
          meta: 'Application Shortcut',
          appId: app.id,
        }));
      case 'documents':
        return [
          {
            id: 'doc:about',
            name: 'About Stephen Kariuki',
            type: 'app',
            subtitle: PROFILE_CONFIG.title,
            meta: 'Profile Document',
            appId: 'about',
          },
          {
            id: 'doc:experience',
            name: 'Experience & Alpha Tech',
            type: 'app',
            subtitle: 'Freelance development, web platforms, and entrepreneurship',
            meta: 'Career Record',
            appId: 'experience',
          },
          {
            id: 'doc:education',
            name: 'Academic Profile (TUM)',
            type: 'app',
            subtitle: 'Information Technology · Technical University of Mombasa',
            meta: 'Education Record',
            appId: 'education',
          },
          {
            id: 'doc:certs',
            name: 'Certifications Log',
            type: 'app',
            subtitle: 'Configurable record for verified certifications',
            meta: 'Archive',
            appId: 'certifications',
          },
        ];
      case 'downloads':
        return [
          {
            id: 'dl:cv-pdf',
            name: 'Stephen_Kariuki_CV.pdf',
            type: 'document',
            subtitle: 'Generate and download a real, ATS-friendly A4 PDF resume.',
            meta: 'PDF Generator',
            action: () => downloadCvAsPdf(),
          },
          {
            id: 'dl:cv-preview',
            name: 'Open Online CV Viewer',
            type: 'app',
            subtitle: 'Preview, format, and print Stephen Kariuki’s full CV.',
            meta: 'Application',
            appId: 'cv',
          },
        ];
      case 'cv':
        return [
          {
            id: 'cv:open-app',
            name: 'My CV — Document Viewer',
            type: 'app',
            subtitle: 'Interactive preview, print layout, and ATS-friendly structure',
            meta: 'Resume App',
            appId: 'cv',
          },
          {
            id: 'cv:export-pdf',
            name: 'Download Stephen_Kariuki_CV.pdf',
            type: 'document',
            subtitle: 'Exports a selectable-text PDF generated directly from portfolio data.',
            meta: 'Action · PDF',
            action: () => downloadCvAsPdf(),
          },
        ];
      case 'quick-access':
        return [
          {
            id: 'qa:projects',
            name: 'My Projects',
            type: 'folder',
            subtitle: `${PROJECTS_CONFIG.length} software projects`,
            meta: 'Folder',
            targetFolder: 'projects',
          },
          {
            id: 'qa:cv',
            name: 'My CV',
            type: 'app',
            subtitle: 'Online CV & PDF download',
            meta: 'Application',
            appId: 'cv',
          },
          {
            id: 'qa:about',
            name: 'About Me',
            type: 'app',
            subtitle: PROFILE_CONFIG.fullName,
            meta: 'Application',
            appId: 'about',
          },
          {
            id: 'qa:skills',
            name: 'Technical Skills',
            type: 'app',
            subtitle: 'Languages, frameworks, databases, deployment, and AI',
            meta: 'Application',
            appId: 'skills',
          },
          ...PROJECTS_CONFIG.slice(0, 4).map((project) => ({
            id: `qa-project:${project.id}`,
            name: project.name,
            type: 'project' as const,
            subtitle: project.category,
            meta: 'Project Folder',
            project,
          })),
        ];
      case 'this-pc':
      default:
        return [
          {
            id: 'pc:projects',
            name: 'My Projects',
            type: 'folder',
            subtitle: `${PROJECTS_CONFIG.length} featured project folders`,
            meta: 'Directory',
            targetFolder: 'projects',
          },
          {
            id: 'pc:documents',
            name: 'Documents',
            type: 'folder',
            subtitle: 'About Me, Experience, Education, Certifications',
            meta: 'Directory',
            targetFolder: 'documents',
          },
          {
            id: 'pc:cv',
            name: 'CV',
            type: 'folder',
            subtitle: 'Online CV viewer and downloadable PDF',
            meta: 'Directory',
            targetFolder: 'cv',
          },
          {
            id: 'pc:downloads',
            name: 'Downloads',
            type: 'folder',
            subtitle: 'Exportable portfolio documents',
            meta: 'Directory',
            targetFolder: 'downloads',
          },
          {
            id: 'pc:desktop',
            name: 'Desktop',
            type: 'folder',
            subtitle: `${DESKTOP_ICONS.length} desktop shortcuts`,
            meta: 'Directory',
            targetFolder: 'desktop',
          },
          {
            id: 'pc:contact',
            name: 'Contact Me',
            type: 'app',
            subtitle: 'Email, WhatsApp, profiles, and contact form',
            meta: 'Application',
            appId: 'contact',
          },
        ];
    }
  }, [currentFolder]);

  const selectedEntry = entries.find((item) => item.id === selectedId) || null;

  const activateEntry = (entry: ExplorerEntry) => {
    if (entry.type === 'folder' && entry.targetFolder) {
      navigate(entry.targetFolder);
    } else if (entry.type === 'project' && entry.project) {
      onOpenProject(entry.project.id);
    } else if (entry.type === 'app' && entry.appId) {
      onOpenApp(entry.appId);
    } else if (entry.action) {
      entry.action();
    }
  };

  return (
    <div className="flex flex-col h-full bg-[#f8faf9] text-slate-900">
      {/* Navigation & Command Toolbar */}
      <div className="shrink-0 flex flex-wrap items-center gap-2 px-3 py-2 border-b border-black/8 bg-white">
        <div className="flex items-center gap-0.5">
          <button
            type="button"
            onClick={goBack}
            disabled={historyIndex === 0}
            aria-label="Back"
            className="p-1.5 rounded-md text-slate-700 hover:bg-black/6 disabled:opacity-35 disabled:hover:bg-transparent transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={goForward}
            disabled={historyIndex >= history.length - 1}
            aria-label="Forward"
            className="p-1.5 rounded-md text-slate-700 hover:bg-black/6 disabled:opacity-35 disabled:hover:bg-transparent transition-colors"
          >
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={goUp}
            disabled={currentFolder === 'this-pc'}
            aria-label="Up one folder"
            className="p-1.5 rounded-md text-slate-700 hover:bg-black/6 disabled:opacity-35 disabled:hover:bg-transparent transition-colors"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>

        {/* Breadcrumb Address Bar */}
        <div className="flex-1 min-w-[160px] h-8 px-2.5 rounded-md border border-slate-200 bg-slate-50/90 flex items-center gap-1 text-xs text-slate-700 overflow-hidden">
          <HardDrive className="w-3.5 h-3.5 text-slate-500 shrink-0 mr-1" />
          <button
            type="button"
            onClick={() => navigate('this-pc')}
            className="hover:underline whitespace-nowrap shrink-0 text-slate-600"
          >
            This PC
          </button>
          {currentFolder !== 'this-pc' && (
            <>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <span className="font-medium text-slate-900 truncate whitespace-nowrap">
                {FOLDER_LABELS[currentFolder]}
              </span>
            </>
          )}
        </div>

        {/* View Mode & Preview Pane Controls */}
        <div className="flex items-center gap-1 shrink-0">
          <div className="flex items-center bg-slate-100 rounded-md p-0.5 border border-slate-200/80">
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              aria-label="Grid view"
              title="Grid view"
              className={`p-1.5 rounded ${
                viewMode === 'grid'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setViewMode('list')}
              aria-label="List view"
              title="List view"
              className={`p-1.5 rounded ${
                viewMode === 'list'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              <List className="w-3.5 h-3.5" />
            </button>
          </div>
          <button
            type="button"
            onClick={() => setShowPreview((p) => !p)}
            aria-label="Toggle preview pane"
            title="Preview pane"
            className={`hidden md:flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium border transition-colors ${
              showPreview
                ? 'bg-emerald-50 text-emerald-900 border-emerald-200'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
            }`}
          >
            <PanelRight className="w-3.5 h-3.5" />
            Preview
          </button>
        </div>
      </div>

      {/* Main Explorer Workspace */}
      <div className="flex-1 min-h-0 flex overflow-hidden">
        {/* Sidebar */}
        <aside className="hidden sm:flex w-44 md:w-48 shrink-0 flex-col border-r border-black/8 bg-[#f1f4f2] p-2 overflow-y-auto win-scroll">
          <nav aria-label="Explorer folders" className="space-y-0.5">
            {SIDEBAR_ITEMS.map((item) => {
              const active = currentFolder === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigate(item.id)}
                  className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-xs font-medium text-left transition-colors ${
                    active
                      ? 'bg-emerald-800/10 text-emerald-950 font-semibold'
                      : 'text-slate-700 hover:bg-black/5'
                  }`}
                >
                  {item.icon}
                  <span className="truncate whitespace-nowrap">{item.label}</span>
                </button>
              );
            })}
          </nav>

          <div className="mt-auto pt-4 px-2 border-t border-black/6 text-[11px] text-slate-500 leading-relaxed">
            <div className="font-medium text-slate-700">{PROFILE_CONFIG.fullName}</div>
            <div>{PROFILE_CONFIG.venture}</div>
          </div>
        </aside>

        {/* Mobile Folder Tabs */}
        <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
          <div className="flex sm:hidden items-center gap-1 overflow-x-auto px-2 py-2 border-b border-black/6 bg-[#f1f4f2]">
            {SIDEBAR_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => navigate(item.id)}
                className={`px-2.5 py-1.5 rounded-md text-xs font-medium whitespace-nowrap shrink-0 ${
                  currentFolder === item.id
                    ? 'bg-white text-emerald-900 shadow-sm'
                    : 'text-slate-600'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="flex-1 min-h-0 flex overflow-hidden">
            {/* Folder Contents */}
            <div className="flex-1 min-w-0 overflow-y-auto win-scroll p-4">
              <div className="mb-3 flex items-baseline justify-between gap-4">
                <h2 className="text-sm font-semibold text-slate-900">
                  {FOLDER_LABELS[currentFolder]}
                </h2>
                <span className="text-xs text-slate-500 font-mono tabular-nums">
                  {entries.length} {entries.length === 1 ? 'item' : 'items'}
                </span>
              </div>

              {viewMode === 'grid' ? (
                <div
                  className={
                    currentFolder === 'projects'
                      ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5'
                      : 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3'
                  }
                >
                  {entries.map((entry) => {
                    const isSelected = selectedId === entry.id;
                    const appDef = entry.appId ? getAppDefinition(entry.appId) : null;

                    if (entry.type === 'project' && entry.project) {
                      const project = entry.project;
                      const displayHost = project.liveUrl
                        ? project.liveUrl.replace(/^https?:\/\//i, '').replace(/\/$/, '')
                        : '';

                      return (
                        <div
                          key={entry.id}
                          role="button"
                          tabIndex={0}
                          onClick={() => {
                            setSelectedId(entry.id);
                            if (window.innerWidth < 768) {
                              activateEntry(entry);
                            }
                          }}
                          onDoubleClick={() => activateEntry(entry)}
                          onKeyDown={(e) => {
                            if (e.target === e.currentTarget && (e.key === 'Enter' || e.key === ' ')) {
                              e.preventDefault();
                              activateEntry(entry);
                            }
                          }}
                          className={`group flex flex-col h-full text-left rounded-xl p-3 border cursor-pointer transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700/40 ${
                            isSelected
                              ? 'bg-emerald-50/90 border-emerald-700/40 ring-1 ring-emerald-700/20 shadow-sm'
                              : 'bg-white border-slate-200/90 hover:border-emerald-700/30 hover:shadow-md hover:-translate-y-0.5'
                          }`}
                        >
                          <div className="w-full aspect-[16/10] rounded-lg overflow-hidden mb-3 bg-slate-100 relative border border-black/6">
                            {project.image ? (
                              <img
                                src={project.image}
                                alt={project.name}
                                referrerPolicy="no-referrer"
                                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                              />
                            ) : (
                              <div
                                className="w-full h-full flex flex-col items-center justify-center text-white p-3 transition-transform duration-300 group-hover:scale-[1.02]"
                                style={{ backgroundColor: project.accentColor }}
                              >
                                <span className="text-2xl font-semibold tracking-tight">
                                  {project.monogram}
                                </span>
                                <span className="text-[11px] text-white/85 mt-0.5 text-center line-clamp-1">
                                  {project.category}
                                </span>
                              </div>
                            )}
                          </div>

                          <div className="flex items-start justify-between gap-2">
                            <h3 className="text-[14px] font-semibold text-slate-900 leading-snug">
                              {project.name}
                            </h3>
                            <span className="text-[10px] font-medium text-slate-500 shrink-0 pt-0.5">
                              {project.folderDate}
                            </span>
                          </div>

                          {displayHost && (
                            <div className="inline-flex items-center gap-1 text-[11px] text-emerald-800/90 mt-0.5 min-w-0">
                              <Globe className="w-3 h-3 shrink-0" />
                              <span className="truncate">{displayHost}</span>
                            </div>
                          )}

                          <p className="text-[12px] text-slate-600 mt-1.5 leading-relaxed line-clamp-3">
                            {project.tagline}
                          </p>

                          {project.technicalFocus.length > 0 && (
                            <p className="text-[11px] text-slate-500 mt-2 leading-snug line-clamp-2">
                              {project.technicalFocus.slice(0, 3).join(' · ')}
                            </p>
                          )}

                          <div className="mt-auto pt-3 flex items-center gap-2 border-t border-slate-100/90">
                            {project.liveUrl && (
                              <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={(e) => e.stopPropagation()}
                                onDoubleClick={(e) => e.stopPropagation()}
                                onKeyDown={(e) => e.stopPropagation()}
                                className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#164e3a] hover:bg-[#113d2d] text-white text-xs font-medium transition-colors whitespace-nowrap"
                              >
                                Live Demo
                                <ExternalLink className="w-3.5 h-3.5" />
                              </a>
                            )}
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                activateEntry(entry);
                              }}
                              onDoubleClick={(e) => e.stopPropagation()}
                              onKeyDown={(e) => e.stopPropagation()}
                              className={`inline-flex items-center justify-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
                                project.liveUrl
                                  ? 'bg-slate-100 hover:bg-slate-200/80 text-slate-700'
                                  : 'bg-[#164e3a] hover:bg-[#113d2d] text-white'
                              }`}
                            >
                              Details
                            </button>
                          </div>
                        </div>
                      );
                    }

                    return (
                      <button
                        key={entry.id}
                        type="button"
                        onClick={() => {
                          setSelectedId(entry.id);
                          if (window.innerWidth < 768) {
                            activateEntry(entry);
                          }
                        }}
                        onDoubleClick={() => activateEntry(entry)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') activateEntry(entry);
                        }}
                        className={`group flex flex-col text-left rounded-xl p-3 border transition-all duration-150 ${
                          isSelected
                            ? 'bg-emerald-50/90 border-emerald-700/40 ring-1 ring-emerald-700/20'
                            : 'bg-white border-slate-200/80 hover:border-slate-300 hover:bg-slate-50/60'
                        }`}
                      >
                        <div className="h-12 flex items-center mb-2">
                          {entry.type === 'folder' ? (
                            <Folder className="w-10 h-10 text-amber-500 fill-amber-400/90" />
                          ) : entry.type === 'document' ? (
                            <div className="w-10 h-10 rounded-lg bg-emerald-800 text-white flex items-center justify-center">
                              <Download className="w-5 h-5" />
                            </div>
                          ) : (
                            appDef?.renderIcon('md')
                          )}
                        </div>

                        <div className="text-[13px] font-semibold text-slate-900 truncate w-full">
                          {entry.name}
                        </div>
                        <div className="text-[11px] text-slate-500 mt-0.5 line-clamp-2 leading-snug">
                          {entry.subtitle}
                        </div>
                      </button>
                    );
                  })}
                </div>
              ) : (
                <div className="border border-slate-200 rounded-xl overflow-hidden bg-white">
                  <div className="grid grid-cols-[1fr_140px_110px] gap-2 px-3 py-2 text-[11px] font-semibold text-slate-500 border-b border-slate-200 bg-slate-50/80">
                    <span>Name</span>
                    <span className="hidden sm:inline">Category</span>
                    <span className="hidden sm:inline text-right">Action</span>
                  </div>
                  {entries.map((entry) => {
                    const isSelected = selectedId === entry.id;
                    const appDef = entry.appId ? getAppDefinition(entry.appId) : null;

                    if (entry.type === 'project' && entry.project) {
                      const project = entry.project;
                      return (
                        <div
                          key={entry.id}
                          role="button"
                          tabIndex={0}
                          onClick={() => {
                            setSelectedId(entry.id);
                            if (window.innerWidth < 768) {
                              activateEntry(entry);
                            }
                          }}
                          onDoubleClick={() => activateEntry(entry)}
                          onKeyDown={(e) => {
                            if (e.target === e.currentTarget && (e.key === 'Enter' || e.key === ' ')) {
                              e.preventDefault();
                              activateEntry(entry);
                            }
                          }}
                          className={`w-full grid grid-cols-1 sm:grid-cols-[1fr_140px_110px] items-center gap-2 px-3 py-2.5 text-left border-b last:border-b-0 border-slate-100 cursor-pointer transition-colors ${
                            isSelected ? 'bg-emerald-50 text-emerald-950' : 'hover:bg-slate-50'
                          }`}
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <Folder className="w-4 h-4 text-amber-500 fill-amber-400 shrink-0" />
                            <div className="min-w-0">
                              <div className="text-[13px] font-medium truncate">{entry.name}</div>
                              <div className="text-[11px] text-slate-500 truncate sm:hidden">
                                {project.category}
                              </div>
                            </div>
                          </div>
                          <span className="hidden sm:inline text-xs text-slate-500 truncate">
                            {project.category}
                          </span>
                          <div className="flex sm:justify-end">
                            {project.liveUrl ? (
                              <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={(e) => e.stopPropagation()}
                                onDoubleClick={(e) => e.stopPropagation()}
                                onKeyDown={(e) => e.stopPropagation()}
                                className="inline-flex items-center gap-1 text-xs font-medium text-[#164e3a] hover:text-[#113d2d] hover:underline whitespace-nowrap"
                              >
                                Live Demo
                                <ExternalLink className="w-3 h-3" />
                              </a>
                            ) : (
                              <span className="text-xs text-slate-400 capitalize">project</span>
                            )}
                          </div>
                        </div>
                      );
                    }

                    return (
                      <button
                        key={entry.id}
                        type="button"
                        onClick={() => {
                          setSelectedId(entry.id);
                          if (window.innerWidth < 768) {
                            activateEntry(entry);
                          }
                        }}
                        onDoubleClick={() => activateEntry(entry)}
                        className={`w-full grid grid-cols-1 sm:grid-cols-[1fr_140px_110px] items-center gap-2 px-3 py-2.5 text-left border-b last:border-b-0 border-slate-100 transition-colors ${
                          isSelected ? 'bg-emerald-50 text-emerald-950' : 'hover:bg-slate-50'
                        }`}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          {entry.type === 'folder' ? (
                            <Folder className="w-4 h-4 text-amber-500 fill-amber-400 shrink-0" />
                          ) : entry.type === 'document' ? (
                            <Download className="w-4 h-4 text-emerald-700 shrink-0" />
                          ) : (
                            <div className="scale-75 origin-left shrink-0">{appDef?.renderIcon('sm')}</div>
                          )}
                          <span className="text-[13px] font-medium truncate">{entry.name}</span>
                        </div>
                        <span className="hidden sm:inline text-xs text-slate-500 truncate">
                          {entry.meta}
                        </span>
                        <span className="hidden sm:inline text-xs text-slate-400 text-right capitalize">
                          {entry.type}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}

              <p className="text-[11px] text-slate-400 mt-4">
                Double-click an item to open it, or select an item to inspect it in the preview pane.
              </p>
            </div>

            {/* Preview Pane */}
            {showPreview && (
              <aside className="hidden md:flex w-64 shrink-0 flex-col border-l border-black/8 bg-white p-4 overflow-y-auto win-scroll">
                <div className="text-[11px] font-semibold text-slate-500 mb-3">Preview</div>
                {selectedEntry ? (
                  <div className="flex flex-col flex-1">
                    {selectedEntry.project ? (
                      <div className="w-full aspect-[4/3] rounded-lg overflow-hidden mb-3 border border-black/8 bg-slate-100">
                        {selectedEntry.project.image ? (
                          <img
                            src={selectedEntry.project.image}
                            alt={selectedEntry.project.name}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div
                            className="w-full h-full flex items-center justify-center text-white text-2xl font-semibold"
                            style={{ backgroundColor: selectedEntry.project.accentColor }}
                          >
                            {selectedEntry.project.monogram}
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="w-full h-24 rounded-lg bg-slate-50 border border-slate-200/80 flex items-center justify-center mb-3">
                        {selectedEntry.type === 'folder' ? (
                          <Folder className="w-12 h-12 text-amber-500 fill-amber-400" />
                        ) : selectedEntry.type === 'document' ? (
                          <FileText className="w-10 h-10 text-emerald-700" />
                        ) : (
                          selectedEntry.appId && getAppDefinition(selectedEntry.appId).renderIcon('lg')
                        )}
                      </div>
                    )}

                    <h3 className="text-sm font-semibold text-slate-900">{selectedEntry.name}</h3>
                    <div className="text-xs text-slate-500 mt-0.5">{selectedEntry.meta}</div>
                    <p className="text-xs text-slate-600 leading-relaxed mt-3">
                      {selectedEntry.project ? selectedEntry.project.overview : selectedEntry.subtitle}
                    </p>

                    <div className="mt-4 flex flex-col gap-2">
                      {selectedEntry.project?.liveUrl && (
                        <a
                          href={selectedEntry.project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full py-2 px-3 rounded-lg bg-[#164e3a] hover:bg-[#113d2d] text-white text-xs font-medium transition-colors inline-flex items-center justify-center gap-1.5"
                        >
                          Live Demo
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={() => activateEntry(selectedEntry)}
                        className={`w-full py-2 px-3 rounded-lg text-xs font-medium transition-colors ${
                          selectedEntry.project?.liveUrl
                            ? 'bg-slate-100 hover:bg-slate-200/80 text-slate-800'
                            : 'bg-emerald-800 hover:bg-emerald-900 text-white'
                        }`}
                      >
                        {selectedEntry.type === 'document' ? 'Download PDF' : 'Open Details'}
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="flex-1 flex flex-col items-center justify-center text-center text-xs text-slate-400 px-2">
                    <FolderOpen className="w-8 h-8 text-slate-300 mb-2" />
                    Select a folder, project, or file to inspect details here.
                  </div>
                )}
              </aside>
            )}
          </div>
        </div>
      </div>

      {/* Subtle Explorer Footer */}
      <div className="shrink-0 h-7 px-3 border-t border-black/8 bg-[#f1f4f2] flex items-center justify-between text-[11px] text-slate-600">
        <span className="font-mono tabular-nums">
          {entries.length} {entries.length === 1 ? 'item' : 'items'}
          {selectedEntry ? `  |  1 item selected` : ''}
        </span>
        <span className="hidden sm:inline text-slate-500">
          {PROFILE_CONFIG.fullName} — Portfolio Directory
        </span>
      </div>
    </div>
  );
}
