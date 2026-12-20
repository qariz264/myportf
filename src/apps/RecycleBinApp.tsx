import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  Archive,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ChevronRight,
  Cpu,
  FolderArchive,
  Gamepad2,
  LayoutGrid,
  List,
  PanelRight,
  Search,
  Sparkles,
  Trash2,
} from 'lucide-react';
import {
  DUMPED_PROJECTS_CONFIG,
  DUMPED_PROJECT_POOL_DESCRIPTION,
} from '../data/portfolioConfig';
import type { DumpedProjectDomain, DumpedProjectItem } from '../types/desktop';

type PoolLocation = 'root' | string;

const DOMAIN_LABELS: Record<DumpedProjectDomain | 'all', string> = {
  all: 'All',
  ai: 'AI',
  gaming: 'Gaming',
  web: 'Web',
  product: 'Product',
  other: 'Other',
};

function DomainIcon({
  domain,
  className = 'w-4 h-4',
}: {
  domain: DumpedProjectDomain;
  className?: string;
}) {
  switch (domain) {
    case 'ai':
      return <Sparkles className={className} strokeWidth={1.9} />;
    case 'gaming':
      return <Gamepad2 className={className} strokeWidth={1.9} />;
    case 'web':
    case 'product':
      return <Cpu className={className} strokeWidth={1.9} />;
    default:
      return <FolderArchive className={className} strokeWidth={1.9} />;
  }
}

function ProjectThumbnail({
  project,
  archivedStyle = true,
  aspectClass = 'aspect-[16/10]',
}: {
  project: DumpedProjectItem;
  archivedStyle?: boolean;
  aspectClass?: string;
}) {
  if (project.image) {
    return (
      <div
        className={`w-full ${aspectClass} rounded-lg overflow-hidden bg-slate-200 relative border border-slate-300/70`}
      >
        <img
          src={project.image}
          alt={project.name}
          referrerPolicy="no-referrer"
          className={`w-full h-full object-cover transition-all duration-300 ${
            archivedStyle
              ? 'grayscale-[60%] opacity-85 group-hover:grayscale-[20%] group-hover:opacity-100 group-hover:scale-[1.03]'
              : 'grayscale-[25%] opacity-95'
          }`}
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-slate-900/35 via-transparent to-transparent pointer-events-none"
          aria-hidden="true"
        />
        <span className="absolute bottom-2 left-2 inline-flex items-center gap-1 px-2 py-0.5 rounded bg-slate-900/75 text-slate-100 text-[10px] font-medium backdrop-blur-sm">
          <DomainIcon domain={project.domain} className="w-3 h-3" />
          {project.status}
        </span>
      </div>
    );
  }

  return (
    <div
      className={`w-full ${aspectClass} rounded-lg overflow-hidden relative border border-slate-300/70 flex flex-col items-center justify-center text-slate-100 p-4 transition-all duration-300 ${
        archivedStyle
          ? 'bg-gradient-to-br from-slate-600 via-slate-700 to-zinc-800 opacity-90 group-hover:opacity-100'
          : 'bg-gradient-to-br from-slate-700 via-slate-800 to-zinc-900'
      }`}
    >
      <div
        className={`rounded-xl bg-white/10 border border-white/15 flex items-center justify-center mb-2 transition-transform duration-300 ${
          archivedStyle ? 'w-11 h-11 group-hover:scale-105' : 'w-14 h-14'
        }`}
      >
        <DomainIcon
          domain={project.domain}
          className={archivedStyle ? 'w-5 h-5 text-slate-200' : 'w-7 h-7 text-slate-100'}
        />
      </div>
      <div className={archivedStyle ? 'text-sm font-semibold tracking-tight' : 'text-xl font-bold tracking-tight'}>
        {project.name}
      </div>
      <div className="text-[11px] text-slate-300 mt-0.5 text-center line-clamp-1">
        {project.category}
      </div>
      <span className="absolute bottom-2 left-2 inline-flex items-center gap-1 px-2 py-0.5 rounded bg-slate-950/60 text-slate-200 text-[10px] font-medium">
        <Archive className="w-2.5 h-2.5" />
        {project.status}
      </span>
    </div>
  );
}

export function RecycleBinApp() {
  const [history, setHistory] = useState<PoolLocation[]>(['root']);
  const [historyIndex, setHistoryIndex] = useState(0);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showPreview, setShowPreview] = useState(true);
  const [selectedId, setSelectedId] = useState<string | null>(
    DUMPED_PROJECTS_CONFIG[0]?.id ?? null,
  );
  const [domainFilter, setDomainFilter] = useState<DumpedProjectDomain | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const currentLocation = history[historyIndex];
  const activeProject =
    currentLocation === 'root'
      ? null
      : DUMPED_PROJECTS_CONFIG.find((p) => p.id === currentLocation) ?? null;

  const availableDomains = useMemo(() => {
    const unique = Array.from(new Set(DUMPED_PROJECTS_CONFIG.map((p) => p.domain)));
    return ['all', ...unique] as (DumpedProjectDomain | 'all')[];
  }, []);

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return DUMPED_PROJECTS_CONFIG.filter((project) => {
      if (domainFilter !== 'all' && project.domain !== domainFilter) return false;
      if (!q) return true;
      return (
        project.name.toLowerCase().includes(q) ||
        project.category.toLowerCase().includes(q) ||
        project.status.toLowerCase().includes(q) ||
        project.shortDescription.toLowerCase().includes(q)
      );
    });
  }, [domainFilter, searchQuery]);

  const hasAnyDate = useMemo(
    () => DUMPED_PROJECTS_CONFIG.some((p) => Boolean(p.dateAdded && p.dateAdded.trim())),
    [],
  );

  const selectedProject =
    filteredProjects.find((p) => p.id === selectedId) ?? null;

  const navigateTo = (loc: PoolLocation) => {
    if (loc === currentLocation) return;
    const next = [...history.slice(0, historyIndex + 1), loc];
    setHistory(next);
    setHistoryIndex(next.length - 1);
    if (loc !== 'root') {
      setSelectedId(loc);
    }
  };

  const goBack = () => {
    if (historyIndex > 0) {
      setHistoryIndex((i) => i - 1);
    }
  };

  const goForward = () => {
    if (historyIndex < history.length - 1) {
      setHistoryIndex((i) => i + 1);
    }
  };

  const goUp = () => {
    if (currentLocation !== 'root') {
      navigateTo('root');
    }
  };

  return (
    <div className="flex flex-col h-full bg-[#f4f5f6] text-slate-900">
      {/* Windows 11 File Explorer Navigation & Command Toolbar */}
      <div className="shrink-0 flex flex-wrap items-center gap-2 px-3 py-2 border-b border-slate-200/90 bg-white/85 backdrop-blur-md">
        <div className="flex items-center gap-0.5">
          <button
            type="button"
            onClick={goBack}
            disabled={historyIndex === 0}
            aria-label="Back"
            className="p-1.5 rounded-md text-slate-700 hover:bg-slate-900/6 disabled:opacity-35 disabled:hover:bg-transparent transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={goForward}
            disabled={historyIndex >= history.length - 1}
            aria-label="Forward"
            className="p-1.5 rounded-md text-slate-700 hover:bg-slate-900/6 disabled:opacity-35 disabled:hover:bg-transparent transition-colors"
          >
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={goUp}
            disabled={currentLocation === 'root'}
            aria-label="Up to Dumped Project Pool"
            className="p-1.5 rounded-md text-slate-700 hover:bg-slate-900/6 disabled:opacity-35 disabled:hover:bg-transparent transition-colors"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>

        {/* Address Bar */}
        <div className="flex-1 min-w-[160px] h-8 px-2.5 rounded-md border border-slate-200 bg-slate-50/90 flex items-center gap-1 text-xs text-slate-600 overflow-hidden">
          <Trash2 className="w-3.5 h-3.5 text-slate-500 shrink-0 mr-1" />
          <span className="hidden sm:inline whitespace-nowrap shrink-0 text-slate-500">
            This PC
          </span>
          <ChevronRight className="hidden sm:inline w-3.5 h-3.5 text-slate-400 shrink-0" />
          <button
            type="button"
            onClick={() => navigateTo('root')}
            className={`hover:underline whitespace-nowrap shrink-0 ${
              activeProject ? 'text-slate-600' : 'font-semibold text-slate-900'
            }`}
          >
            Dumped Project Pool
          </button>
          {activeProject && (
            <>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <span className="font-semibold text-slate-900 truncate whitespace-nowrap">
                {activeProject.name}
              </span>
            </>
          )}
        </div>

        {/* Search & View Controls (Pool root only) */}
        {!activeProject && (
          <div className="flex items-center gap-1.5 shrink-0">
            <label className="hidden md:flex items-center gap-1.5 h-8 px-2.5 rounded-md border border-slate-200 bg-white text-xs text-slate-600 focus-within:border-slate-400">
              <Search className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search pool..."
                aria-label="Search dumped projects"
                className="w-28 lg:w-36 bg-transparent text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none"
              />
            </label>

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
                  ? 'bg-slate-200/80 text-slate-900 border-slate-300'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
              }`}
            >
              <PanelRight className="w-3.5 h-3.5" />
              Preview
            </button>
          </div>
        )}
      </div>

      {/* Main Workspace */}
      <div className="flex-1 min-h-0 flex overflow-hidden">
        {/* Windows 11 Explorer Sidebar */}
        <aside className="hidden sm:flex w-44 md:w-52 shrink-0 flex-col border-r border-slate-200/80 bg-[#eceef0]/90 p-2 overflow-y-auto win-scroll">
          <div className="px-2.5 pt-1 pb-1.5 text-[10px] font-semibold uppercase tracking-wider text-slate-500">
            Archive
          </div>
          <nav aria-label="Dumped Project Pool navigation" className="space-y-0.5">
            <button
              type="button"
              onClick={() => navigateTo('root')}
              className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-xs font-medium text-left transition-colors ${
                !activeProject
                  ? 'bg-slate-900/10 text-slate-950 font-semibold'
                  : 'text-slate-700 hover:bg-slate-900/5'
              }`}
            >
              <Archive className="w-4 h-4 text-slate-600 shrink-0" />
              <span className="truncate whitespace-nowrap">All Archived</span>
            </button>

            <div className="px-2.5 pt-3 pb-1 text-[10px] font-semibold uppercase tracking-wider text-slate-500">
              Projects
            </div>
            {DUMPED_PROJECTS_CONFIG.map((project) => {
              const active = activeProject?.id === project.id;
              return (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => navigateTo(project.id)}
                  className={`w-full flex items-center gap-2 px-2.5 py-2 rounded-lg text-xs font-medium text-left transition-colors ${
                    active
                      ? 'bg-slate-900/10 text-slate-950 font-semibold'
                      : 'text-slate-600 hover:bg-slate-900/5 hover:text-slate-900'
                  }`}
                >
                  <DomainIcon domain={project.domain} className="w-3.5 h-3.5 shrink-0 text-slate-500" />
                  <span className="truncate whitespace-nowrap">{project.name}</span>
                </button>
              );
            })}
          </nav>

          <div className="mt-auto pt-4 px-2.5 border-t border-slate-300/70 text-[11px] text-slate-500 leading-relaxed">
            <div className="font-medium text-slate-700">Dumped Project Pool</div>
            <div>Experiments &amp; archived concepts</div>
          </div>
        </aside>

        {/* Content Area */}
        {activeProject ? (
          <div className="flex-1 min-w-0 overflow-y-auto win-scroll bg-[#f4f5f6]">
            <div className="max-w-3xl mx-auto p-5 sm:p-7 space-y-6">
              <button
                type="button"
                onClick={() => navigateTo('root')}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                Back to Dumped Project Pool
              </button>

              {/* Archived Notice */}
              <div className="rounded-xl bg-slate-200/70 border border-slate-300/80 px-4 py-2.5 flex items-start sm:items-center gap-2.5 text-xs text-slate-700">
                <Archive className="w-4 h-4 text-slate-500 shrink-0 mt-0.5 sm:mt-0" />
                <span>
                  Archived in <strong>Dumped Project Pool</strong> — {activeProject.status}. Kept here to document exploration, product thinking, and lessons learned.
                </span>
              </div>

              {/* Header */}
              <header className="flex items-start gap-3.5 pb-5 border-b border-slate-200">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-slate-600 to-zinc-800 text-slate-100 flex items-center justify-center shadow-sm shrink-0 border border-slate-500/30">
                  <DomainIcon domain={activeProject.domain} className="w-5 h-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-xs font-medium text-slate-500 flex flex-wrap items-center gap-x-2 gap-y-0.5">
                    <span>{activeProject.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-slate-700">{activeProject.status}</span>
                    {activeProject.dateAdded && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>Added {activeProject.dateAdded}</span>
                      </>
                    )}
                  </div>
                  <h1 className="text-2xl font-bold tracking-tight text-slate-900 mt-0.5">
                    {activeProject.name}
                  </h1>
                </div>
              </header>

              {/* Visual Banner */}
              <ProjectThumbnail
                project={activeProject}
                archivedStyle={false}
                aspectClass={activeProject.image ? 'aspect-[16/9]' : 'aspect-[16/7]'}
              />

              {/* Description */}
              <section className="space-y-3">
                <h2 className="text-sm font-semibold text-slate-900">Project Overview</h2>
                {activeProject.descriptionParagraphs.map((paragraph, idx) => (
                  <p key={idx} className="text-sm text-slate-700 leading-relaxed">
                    {paragraph}
                  </p>
                ))}
              </section>

              {/* Explicit Concept / Business Model Disclaimer */}
              {activeProject.disclaimer && (
                <section className="rounded-xl bg-amber-50/90 border border-amber-200/90 p-4 flex items-start gap-3">
                  <AlertCircle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                  <p className="text-xs sm:text-[13px] text-amber-950 leading-relaxed">
                    {activeProject.disclaimer}
                  </p>
                </section>
              )}

              {/* Key Features / Intended Concept */}
              <section className="pt-5 border-t border-slate-200">
                <h2 className="text-sm font-semibold text-slate-900 mb-3">
                  {activeProject.featuresHeading}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {activeProject.features.map((feature, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl bg-white/85 border border-slate-200/90 p-3.5 text-sm"
                    >
                      <div className="font-semibold text-slate-800 text-[13px] flex items-start gap-2">
                        <span className="text-slate-400 font-bold shrink-0" aria-hidden="true">
                          •
                        </span>
                        <span>{feature.title}</span>
                      </div>
                      {feature.description && (
                        <p className="text-xs text-slate-600 leading-relaxed mt-1.5 pl-3.5">
                          {feature.description}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </section>

              {/* Optional Example Match Split */}
              {activeProject.exampleMatch && (
                <section className="pt-5 border-t border-slate-200">
                  <div className="rounded-xl bg-white border border-slate-200/90 overflow-hidden">
                    <div className="px-4 py-3 bg-slate-100/80 border-b border-slate-200/80">
                      <h2 className="text-sm font-semibold text-slate-900">
                        {activeProject.exampleMatch.heading}
                      </h2>
                      <p className="text-xs text-slate-600 mt-0.5">
                        {activeProject.exampleMatch.summary}
                      </p>
                    </div>
                    <div className="divide-y divide-slate-100">
                      {activeProject.exampleMatch.rows.map((row, idx) => (
                        <div
                          key={idx}
                          className="px-4 py-2.5 flex items-center justify-between gap-3 text-sm"
                        >
                          <div className="text-slate-700 text-xs sm:text-[13px]">
                            {row.label}
                            {row.note && (
                              <span className="text-slate-400 ml-1.5">({row.note})</span>
                            )}
                          </div>
                          <span className="font-mono font-semibold tabular-nums text-slate-900 text-xs sm:text-[13px]">
                            {row.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </section>
              )}

              {/* Reflection / Takeaway */}
              {activeProject.reflection && (
                <section className="pt-5 border-t border-slate-200">
                  <h2 className="text-sm font-semibold text-slate-900 mb-1.5">
                    Exploration &amp; Lessons Learned
                  </h2>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {activeProject.reflection}
                  </p>
                </section>
              )}
            </div>
          </div>
        ) : (
          <div className="flex-1 min-h-0 flex flex-col overflow-hidden">
            {/* Mobile Compact Search & Tabs */}
            <div className="flex flex-col sm:hidden gap-2 px-3 py-2 border-b border-slate-200/80 bg-[#eceef0]/80">
              <label className="flex items-center gap-1.5 h-8 px-2.5 rounded-md border border-slate-200 bg-white text-xs text-slate-600">
                <Search className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search Dumped Project Pool..."
                  aria-label="Search dumped projects"
                  className="flex-1 bg-transparent text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none"
                />
              </label>
            </div>

            <div className="flex-1 min-h-0 flex overflow-hidden">
              {/* Directory Listing */}
              <div className="flex-1 min-w-0 overflow-y-auto win-scroll p-4 space-y-4">
                {/* Pool Intro Header */}
                <div className="rounded-xl bg-white/75 backdrop-blur-md border border-slate-200/90 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-slate-500 to-zinc-700 text-slate-100 flex items-center justify-center shrink-0">
                      <Trash2 className="w-5 h-5" strokeWidth={1.8} />
                    </div>
                    <div>
                      <h1 className="text-base font-semibold text-slate-900 tracking-tight">
                        Dumped Project Pool
                      </h1>
                      <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                        {DUMPED_PROJECT_POOL_DESCRIPTION}
                      </p>
                    </div>
                  </div>
                  <div className="text-xs font-mono tabular-nums text-slate-500 shrink-0 sm:text-right">
                    {DUMPED_PROJECTS_CONFIG.length} archived{' '}
                    {DUMPED_PROJECTS_CONFIG.length === 1 ? 'project' : 'projects'}
                  </div>
                </div>

                {/* Category Filter Tabs */}
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <div className="flex items-center gap-1" role="tablist" aria-label="Filter archived projects">
                    {availableDomains.map((domain) => {
                      const active = domainFilter === domain;
                      return (
                        <button
                          key={domain}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          onClick={() => setDomainFilter(domain)}
                          className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                            active
                              ? 'bg-slate-800 text-white shadow-sm'
                              : 'text-slate-600 hover:bg-slate-200/70 hover:text-slate-900'
                          }`}
                        >
                          {DOMAIN_LABELS[domain]}
                        </button>
                      );
                    })}
                  </div>
                  <span className="text-[11px] text-slate-500 font-mono tabular-nums">
                    Showing {filteredProjects.length} of {DUMPED_PROJECTS_CONFIG.length}
                  </span>
                </div>

                {/* Items */}
                {filteredProjects.length === 0 ? (
                  <div className="rounded-xl bg-white/80 border border-slate-200 py-14 px-6 text-center">
                    <FolderArchive className="w-9 h-9 text-slate-300 mx-auto mb-2.5" />
                    <div className="text-sm font-semibold text-slate-800">
                      No matching archived projects
                    </div>
                    <p className="text-xs text-slate-500 mt-1">
                      Try clearing your search or switching category filters.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setDomainFilter('all');
                        setSearchQuery('');
                      }}
                      className="mt-3 px-3 py-1.5 rounded-md bg-slate-800 text-white text-xs font-medium hover:bg-slate-900 transition-colors"
                    >
                      Reset filters
                    </button>
                  </div>
                ) : viewMode === 'grid' ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {filteredProjects.map((project) => {
                      const isSelected = selectedId === project.id;
                      return (
                        <div
                          key={project.id}
                          role="button"
                          tabIndex={0}
                          onClick={() => {
                            setSelectedId(project.id);
                            if (window.innerWidth < 768) {
                              navigateTo(project.id);
                            }
                          }}
                          onDoubleClick={() => navigateTo(project.id)}
                          onKeyDown={(e) => {
                            if (
                              e.target === e.currentTarget &&
                              (e.key === 'Enter' || e.key === ' ')
                            ) {
                              e.preventDefault();
                              navigateTo(project.id);
                            }
                          }}
                          className={`group flex flex-col h-full text-left rounded-xl p-3 border cursor-pointer transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-500/40 ${
                            isSelected
                              ? 'bg-white border-slate-400 ring-1 ring-slate-400/30 shadow-sm'
                              : 'bg-slate-50/90 border-slate-200/90 hover:bg-white hover:border-slate-300 hover:shadow-md hover:-translate-y-0.5'
                          }`}
                        >
                          <ProjectThumbnail project={project} archivedStyle />

                          <div className="flex items-start gap-2 mt-3">
                            <span className="w-7 h-7 rounded-lg bg-slate-200/90 text-slate-600 flex items-center justify-center shrink-0 mt-0.5">
                              <DomainIcon domain={project.domain} className="w-3.5 h-3.5" />
                            </span>
                            <div className="min-w-0 flex-1">
                              <h2 className="text-[14px] font-semibold text-slate-800 leading-snug group-hover:text-slate-950">
                                {project.name}
                              </h2>
                              <div className="text-[11px] text-slate-500 truncate">
                                {project.category}
                              </div>
                            </div>
                          </div>

                          <p className="text-[12px] text-slate-600 mt-2 leading-relaxed line-clamp-3">
                            {project.shortDescription}
                          </p>

                          <div className="mt-auto pt-3 flex items-center justify-between gap-2 border-t border-slate-200/70">
                            <div className="text-[11px] text-slate-500 min-w-0 truncate">
                              {project.status}
                              {project.dateAdded ? ` · ${project.dateAdded}` : ''}
                            </div>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                navigateTo(project.id);
                              }}
                              onDoubleClick={(e) => e.stopPropagation()}
                              onKeyDown={(e) => e.stopPropagation()}
                              className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-900 text-white text-xs font-medium whitespace-nowrap transition-colors"
                            >
                              View Details
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="border border-slate-200 rounded-xl overflow-hidden bg-white">
                    <div
                      className={`grid gap-2 px-3 py-2 text-[11px] font-semibold text-slate-500 border-b border-slate-200 bg-slate-100/80 ${
                        hasAnyDate
                          ? 'grid-cols-1 sm:grid-cols-[1fr_160px_130px_100px]'
                          : 'grid-cols-1 sm:grid-cols-[1fr_170px_140px_90px]'
                      }`}
                    >
                      <span>Name</span>
                      <span className="hidden sm:inline">Category</span>
                      <span className="hidden sm:inline">Status</span>
                      <span className="hidden sm:inline text-right">
                        {hasAnyDate ? 'Date Added' : 'Details'}
                      </span>
                    </div>
                    {filteredProjects.map((project) => {
                      const isSelected = selectedId === project.id;
                      return (
                        <div
                          key={project.id}
                          role="button"
                          tabIndex={0}
                          onClick={() => {
                            setSelectedId(project.id);
                            if (window.innerWidth < 768) {
                              navigateTo(project.id);
                            }
                          }}
                          onDoubleClick={() => navigateTo(project.id)}
                          onKeyDown={(e) => {
                            if (
                              e.target === e.currentTarget &&
                              (e.key === 'Enter' || e.key === ' ')
                            ) {
                              e.preventDefault();
                              navigateTo(project.id);
                            }
                          }}
                          className={`w-full grid items-center gap-2 px-3 py-2.5 text-left border-b last:border-b-0 border-slate-100 cursor-pointer transition-colors ${
                            hasAnyDate
                              ? 'grid-cols-1 sm:grid-cols-[1fr_160px_130px_100px]'
                              : 'grid-cols-1 sm:grid-cols-[1fr_170px_140px_90px]'
                          } ${isSelected ? 'bg-slate-100 text-slate-950' : 'hover:bg-slate-50'}`}
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <span className="w-7 h-7 rounded-md bg-slate-200 text-slate-600 flex items-center justify-center shrink-0">
                              <DomainIcon domain={project.domain} className="w-3.5 h-3.5" />
                            </span>
                            <div className="min-w-0">
                              <div className="text-[13px] font-medium text-slate-800 truncate">
                                {project.name}
                              </div>
                              <div className="text-[11px] text-slate-500 truncate sm:hidden">
                                {project.category} · {project.status}
                              </div>
                            </div>
                          </div>
                          <span className="hidden sm:inline text-xs text-slate-500 truncate">
                            {project.category}
                          </span>
                          <span className="hidden sm:inline text-xs text-slate-600 truncate">
                            {project.status}
                          </span>
                          <div className="flex sm:justify-end">
                            {hasAnyDate ? (
                              <span className="text-xs text-slate-500">
                                {project.dateAdded || ''}
                              </span>
                            ) : (
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  navigateTo(project.id);
                                }}
                                onDoubleClick={(e) => e.stopPropagation()}
                                onKeyDown={(e) => e.stopPropagation()}
                                className="text-xs font-medium text-slate-700 hover:text-slate-950 hover:underline whitespace-nowrap"
                              >
                                Open
                              </button>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}

                <p className="text-[11px] text-slate-500">
                  Double-click an archived project or select View Details to inspect its full concept, features, and lessons learned.
                </p>
              </div>

              {/* Preview Pane */}
              {showPreview && (
                <aside className="hidden md:flex w-64 shrink-0 flex-col border-l border-slate-200/90 bg-white/90 p-4 overflow-y-auto win-scroll">
                  <div className="text-[11px] font-semibold text-slate-500 mb-3">Preview</div>
                  {selectedProject ? (
                    <div className="flex flex-col flex-1">
                      <ProjectThumbnail
                        project={selectedProject}
                        archivedStyle={false}
                        aspectClass="aspect-[4/3]"
                      />
                      <h3 className="text-sm font-semibold text-slate-900 mt-3">
                        {selectedProject.name}
                      </h3>
                      <div className="text-xs text-slate-500 mt-0.5">
                        {selectedProject.category}
                      </div>
                      <div className="text-[11px] text-slate-600 mt-1">
                        Status: {selectedProject.status}
                        {selectedProject.dateAdded ? ` · Added ${selectedProject.dateAdded}` : ''}
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed mt-3">
                        {selectedProject.shortDescription}
                      </p>
                      <button
                        type="button"
                        onClick={() => navigateTo(selectedProject.id)}
                        className="mt-4 w-full py-2 px-3 rounded-lg bg-slate-800 hover:bg-slate-900 text-white text-xs font-medium transition-colors"
                      >
                        Open Details
                      </button>
                    </div>
                  ) : (
                    <div className="flex-1 flex flex-col items-center justify-center text-center text-xs text-slate-400 px-2">
                      <FolderArchive className="w-8 h-8 text-slate-300 mb-2" />
                      Select an archived project to preview its summary here.
                    </div>
                  )}
                </aside>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Footer Status Bar */}
      <div className="shrink-0 h-7 px-3 border-t border-slate-200/90 bg-[#eceef0] flex items-center justify-between text-[11px] text-slate-600">
        <span className="font-mono tabular-nums">
          {activeProject
            ? `Viewing ${activeProject.name}  |  ${activeProject.status}`
            : `${filteredProjects.length} ${
                filteredProjects.length === 1 ? 'project' : 'projects'
              }${selectedProject ? '  |  1 selected' : ''}`}
        </span>
        <span className="hidden sm:inline text-slate-500">
          Dumped Project Pool — Archived Experiments
        </span>
      </div>
    </div>
  );
}
