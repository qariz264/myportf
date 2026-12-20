import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronRight,
  FolderOpen,
  Lock,
  Minimize2,
  Power,
  RotateCcw,
  Search,
} from 'lucide-react';
import { APPS_REGISTRY, PINNED_START_APPS } from '../data/appsRegistry';
import { PROFILE_CONFIG, PROJECTS_CONFIG } from '../data/portfolioConfig';
import type { AppId } from '../types/desktop';

interface StartMenuProps {
  isOpen: boolean;
  focusSearchOnOpen: boolean;
  onClose: () => void;
  onOpenApp: (appId: AppId) => void;
  onOpenProject: (projectId: string) => void;
  onMinimizeAll: () => void;
  onLockScreen: () => void;
  onRestartDesktop: () => void;
}

export function StartMenu({
  isOpen,
  focusSearchOnOpen,
  onClose,
  onOpenApp,
  onOpenProject,
  onMinimizeAll,
  onLockScreen,
  onRestartDesktop,
}: StartMenuProps) {
  const [query, setQuery] = useState('');
  const [powerOpen, setPowerOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setPowerOpen(false);
      if (focusSearchOnOpen) {
        requestAnimationFrame(() => inputRef.current?.focus());
      }
    } else {
      setQuery('');
    }
  }, [focusSearchOnOpen, isOpen]);

  const trimmed = query.trim().toLowerCase();

  const matchingApps = useMemo(() => {
    if (!trimmed) return [];
    return APPS_REGISTRY.filter(
      (app) =>
        app.label.toLowerCase().includes(trimmed) ||
        app.description.toLowerCase().includes(trimmed)
    );
  }, [trimmed]);

  const matchingProjects = useMemo(() => {
    if (!trimmed) return [];
    return PROJECTS_CONFIG.filter(
      (p) =>
        p.name.toLowerCase().includes(trimmed) ||
        p.category.toLowerCase().includes(trimmed) ||
        p.tagline.toLowerCase().includes(trimmed)
    );
  }, [trimmed]);

  if (!isOpen) return null;

  const handleSearchKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      if (matchingApps.length > 0) {
        onOpenApp(matchingApps[0].id);
        onClose();
      } else if (matchingProjects.length > 0) {
        onOpenProject(matchingProjects[0].id);
        onClose();
      }
    }
  };

  return (
    <>
      <div
        className="fixed inset-0 z-[9970]"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        role="dialog"
        aria-label="Start Menu"
        className="fixed bottom-14 left-1/2 -translate-x-1/2 w-[min(600px,calc(100vw-16px))] max-h-[calc(100vh-76px)] flex flex-col rounded-2xl acrylic-panel overflow-hidden z-[9975] animate-panel-rise text-slate-900"
      >
        <div className="p-5 pb-4 flex-1 overflow-y-auto win-scroll">
          {/* Search Field */}
          <div className="relative mb-5">
            <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              ref={inputRef}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={handleSearchKeyDown}
              placeholder="Search applications and projects..."
              aria-label="Search applications and projects"
              className="w-full h-10 pl-10 pr-4 rounded-lg bg-white/90 border border-slate-900/12 text-sm text-slate-900 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-700/60"
            />
          </div>

          {trimmed ? (
            <div className="space-y-4">
              <div className="text-xs font-semibold text-slate-600">
                Search results for “{query}”
              </div>

              {matchingApps.length === 0 && matchingProjects.length === 0 ? (
                <div className="py-10 text-center text-sm text-slate-500">
                  No applications or projects matched your search.
                </div>
              ) : (
                <>
                  {matchingApps.length > 0 && (
                    <div className="space-y-1">
                      <div className="text-xs font-medium text-slate-500 mb-1.5">Applications</div>
                      {matchingApps.map((app) => (
                        <button
                          key={app.id}
                          type="button"
                          onClick={() => {
                            onOpenApp(app.id);
                            onClose();
                          }}
                          className="w-full flex items-center gap-3 p-2.5 rounded-lg hover:bg-black/6 text-left transition-colors"
                        >
                          {app.renderIcon('md')}
                          <div className="min-w-0 flex-1">
                            <div className="text-sm font-medium text-slate-900 truncate">
                              {app.label}
                            </div>
                            <div className="text-xs text-slate-500 truncate">{app.description}</div>
                          </div>
                          <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
                        </button>
                      ))}
                    </div>
                  )}

                  {matchingProjects.length > 0 && (
                    <div className="space-y-1">
                      <div className="text-xs font-medium text-slate-500 mb-1.5">Projects</div>
                      {matchingProjects.map((project) => (
                        <button
                          key={project.id}
                          type="button"
                          onClick={() => {
                            onOpenProject(project.id);
                            onClose();
                          }}
                          className="w-full flex items-center gap-3 p-2.5 rounded-lg hover:bg-black/6 text-left transition-colors"
                        >
                          <div
                            className="w-9 h-9 rounded-lg flex items-center justify-center text-white text-xs font-semibold shrink-0"
                            style={{ backgroundColor: project.accentColor }}
                          >
                            {project.monogram}
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="text-sm font-medium text-slate-900 truncate">
                              {project.name}
                            </div>
                            <div className="text-xs text-slate-500 truncate">
                              {project.category} · {project.tagline}
                            </div>
                          </div>
                          <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
                        </button>
                      ))}
                    </div>
                  )}
                </>
              )}
            </div>
          ) : (
            <>
              {/* Pinned Applications */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-3 px-1">
                  <span className="text-[13px] font-semibold text-slate-900">Pinned</span>
                  <button
                    type="button"
                    onClick={() => {
                      onOpenApp('this-pc');
                      onClose();
                    }}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium text-slate-700 bg-white/70 hover:bg-white border border-black/8 transition-colors"
                  >
                    All files
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                  {PINNED_START_APPS.map((app) => (
                    <button
                      key={app.id}
                      type="button"
                      onClick={() => {
                        onOpenApp(app.id);
                        onClose();
                      }}
                      className="flex flex-col items-center gap-2 p-2.5 rounded-xl hover:bg-black/6 transition-colors text-center"
                    >
                      {app.renderIcon('md')}
                      <span className="text-xs font-medium text-slate-800 leading-tight line-clamp-1">
                        {app.label}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Recommended Projects */}
              <div>
                <div className="flex items-center justify-between mb-3 px-1">
                  <span className="text-[13px] font-semibold text-slate-900">
                    Recommended Projects
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      onOpenApp('projects');
                      onClose();
                    }}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium text-slate-700 bg-white/70 hover:bg-white border border-black/8 transition-colors"
                  >
                    Open folder
                    <FolderOpen className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                  {PROJECTS_CONFIG.map((project) => (
                    <button
                      key={project.id}
                      type="button"
                      onClick={() => {
                        onOpenProject(project.id);
                        onClose();
                      }}
                      className="flex items-center gap-3 p-2 rounded-lg hover:bg-black/6 text-left transition-colors"
                    >
                      <div
                        className="w-9 h-9 rounded-lg flex items-center justify-center text-white text-xs font-semibold shrink-0 shadow-sm"
                        style={{ backgroundColor: project.accentColor }}
                      >
                        {project.monogram}
                      </div>
                      <div className="min-w-0">
                        <div className="text-[13px] font-medium text-slate-900 truncate">
                          {project.name}
                        </div>
                        <div className="text-[11px] text-slate-500 truncate">
                          {project.category}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>

        {/* Bottom User Profile & Power Bar */}
        <div className="relative h-14 px-5 bg-black/[0.045] border-t border-black/8 flex items-center justify-between shrink-0">
          <button
            type="button"
            onClick={() => {
              onOpenApp('about');
              onClose();
            }}
            className="flex items-center gap-2.5 py-1.5 px-2 -ml-2 rounded-lg hover:bg-black/6 transition-colors min-w-0"
          >
            <div className="w-8 h-8 rounded-full bg-emerald-800 text-white text-xs font-semibold flex items-center justify-center shrink-0">
              {PROFILE_CONFIG.initials}
            </div>
            <div className="text-left min-w-0">
              <div className="text-xs font-semibold text-slate-900 truncate">
                {PROFILE_CONFIG.fullName}
              </div>
              <div className="text-[11px] text-slate-600 truncate">
                {PROFILE_CONFIG.venture}
              </div>
            </div>
          </button>

          <div className="relative">
            <button
              type="button"
              onClick={() => setPowerOpen((v) => !v)}
              aria-label="Power options"
              aria-expanded={powerOpen}
              className="w-9 h-9 rounded-lg flex items-center justify-center text-slate-700 hover:bg-black/8 transition-colors"
            >
              <Power className="w-4 h-4" />
            </button>

            {powerOpen && (
              <div
                role="menu"
                className="absolute bottom-11 right-0 w-48 rounded-xl py-1.5 acrylic-panel shadow-xl z-20 animate-fade-in-fast"
              >
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    onMinimizeAll();
                    onClose();
                  }}
                  className="w-full px-3 py-2 flex items-center gap-2.5 text-xs font-medium text-slate-800 hover:bg-black/6 text-left"
                >
                  <Minimize2 className="w-3.5 h-3.5 text-slate-600" />
                  Minimize all windows
                </button>
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    onLockScreen();
                    onClose();
                  }}
                  className="w-full px-3 py-2 flex items-center gap-2.5 text-xs font-medium text-slate-800 hover:bg-black/6 text-left"
                >
                  <Lock className="w-3.5 h-3.5 text-slate-600" />
                  Lock screen
                </button>
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    onRestartDesktop();
                    onClose();
                  }}
                  className="w-full px-3 py-2 flex items-center gap-2.5 text-xs font-medium text-slate-800 hover:bg-black/6 text-left"
                >
                  <RotateCcw className="w-3.5 h-3.5 text-slate-600" />
                  Restart desktop
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
