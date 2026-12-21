import React, { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  BookOpen,
  Code2,
  Cpu,
  Database,
  Globe,
  Layers,
  Search,
  Wrench,
  X,
} from 'lucide-react';
import {
  CORE_COMPETENCIES_CONFIG,
  PROJECTS_CONFIG,
  SKILLS_CONFIG,
} from '../data/portfolioConfig';
import type { SkillCategory, SkillEntry } from '../types/desktop';

interface SkillsAppProps {
  onOpenProject?: (projectId: string) => void;
}

type TrackFilter = 'all' | 'practical' | 'academic';

const CATEGORY_VISUALS: Record<
  string,
  { icon: React.ReactNode; tileBg: string; tileText: string; badgeBg: string; abbrBg: string }
> = {
  'programming-languages': {
    icon: <Code2 className="w-4 h-4" />,
    tileBg: 'bg-[#eaf2ee]',
    tileText: 'text-[#164e3a]',
    badgeBg: 'text-[#164e3a]',
    abbrBg: 'bg-[#164e3a]/10 text-[#164e3a]',
  },
  'frameworks-runtimes': {
    icon: <Layers className="w-4 h-4" />,
    tileBg: 'bg-slate-100',
    tileText: 'text-slate-800',
    badgeBg: 'text-slate-700',
    abbrBg: 'bg-slate-800/10 text-slate-800',
  },
  'databases-backend': {
    icon: <Database className="w-4 h-4" />,
    tileBg: 'bg-teal-50',
    tileText: 'text-teal-900',
    badgeBg: 'text-teal-800',
    abbrBg: 'bg-teal-800/10 text-teal-900',
  },
  'development-tools': {
    icon: <Wrench className="w-4 h-4" />,
    tileBg: 'bg-zinc-100',
    tileText: 'text-zinc-800',
    badgeBg: 'text-zinc-700',
    abbrBg: 'bg-zinc-800/10 text-zinc-800',
  },
  'deployment-infrastructure': {
    icon: <Globe className="w-4 h-4" />,
    tileBg: 'bg-sky-50',
    tileText: 'text-sky-900',
    badgeBg: 'text-sky-800',
    abbrBg: 'bg-sky-800/10 text-sky-900',
  },
  'ai-automation': {
    icon: <Cpu className="w-4 h-4" />,
    tileBg: 'bg-emerald-50',
    tileText: 'text-emerald-900',
    badgeBg: 'text-emerald-800',
    abbrBg: 'bg-emerald-800/10 text-emerald-900',
  },
  'software-concepts': {
    icon: <BookOpen className="w-4 h-4" />,
    tileBg: 'bg-stone-100',
    tileText: 'text-stone-800',
    badgeBg: 'text-stone-700',
    abbrBg: 'bg-stone-700/10 text-stone-800',
  },
};

function getProjectName(projectId: string): string {
  return PROJECTS_CONFIG.find((p) => p.id === projectId)?.name || projectId;
}

export function SkillsApp({ onOpenProject }: SkillsAppProps) {
  const [trackFilter, setTrackFilter] = useState<TrackFilter>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [query, setQuery] = useState('');
  const [selectedSkillKey, setSelectedSkillKey] = useState<string | null>(null);

  const totalCount = useMemo(
    () => SKILLS_CONFIG.reduce((sum, cat) => sum + cat.skills.length, 0),
    []
  );

  const practicalCount = useMemo(
    () =>
      SKILLS_CONFIG.reduce(
        (sum, cat) => sum + cat.skills.filter((s) => s.track !== 'academic').length,
        0
      ),
    []
  );

  const academicCount = totalCount - practicalCount;

  const filteredCategories = useMemo(() => {
    const q = query.trim().toLowerCase();

    return SKILLS_CONFIG.filter((cat) =>
      selectedCategory === 'all' ? true : cat.id === selectedCategory
    )
      .map((cat) => {
        const skills = cat.skills.filter((skill) => {
          const matchesTrack =
            trackFilter === 'all'
              ? true
              : trackFilter === 'academic'
                ? skill.track === 'academic'
                : skill.track !== 'academic';

          const matchesQuery =
            !q ||
            skill.name.toLowerCase().includes(q) ||
            (skill.note && skill.note.toLowerCase().includes(q)) ||
            cat.name.toLowerCase().includes(q);

          return matchesTrack && matchesQuery;
        });

        return { ...cat, skills };
      })
      .filter((cat) => cat.skills.length > 0);
  }, [query, selectedCategory, trackFilter]);

  const handleToggleSkill = (cat: SkillCategory, skill: SkillEntry) => {
    const key = `${cat.id}:${skill.name}`;
    setSelectedSkillKey((prev) => (prev === key ? null : key));
  };

  return (
    <div className="h-full overflow-y-auto win-scroll bg-[#f8faf9] text-slate-900">
      <div className="max-w-4xl mx-auto p-5 sm:p-7 space-y-6">
        {/* Header */}
        <header className="pb-4 border-b border-slate-200 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-950">
              Technical Skills
            </h1>
            <p className="text-sm text-slate-600 mt-1">
              Applied development tools, languages, cloud platforms, AI tooling, software concepts, and networking study foundations.
            </p>
          </div>
          <div className="text-xs text-slate-500 font-mono tabular-nums whitespace-nowrap shrink-0">
            {SKILLS_CONFIG.length} categories · {practicalCount} applied · {academicCount} study
          </div>
        </header>

        {/* Controls: Track Switcher + Search */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div
            role="tablist"
            aria-label="Filter by skill type"
            className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg border border-slate-200/80 overflow-x-auto no-scrollbar"
          >
            {(
              [
                { id: 'all', label: 'All Skills' },
                { id: 'practical', label: 'Applied Skills' },
                { id: 'academic', label: 'Networking Study' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={trackFilter === tab.id}
                onClick={() => {
                  setTrackFilter(tab.id);
                  setSelectedSkillKey(null);
                }}
                className={`px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                  trackFilter === tab.id
                    ? 'bg-white text-slate-950 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-64 shrink-0">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter skills or tools..."
              aria-label="Filter skills or tools"
              className="w-full h-9 pl-9 pr-8 rounded-lg bg-white border border-slate-200 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#164e3a]/35 focus:border-[#164e3a]/50"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear filter"
                className="absolute right-2 top-1/2 -translate-y-1/2 p-0.5 text-slate-400 hover:text-slate-700"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className={`px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap shrink-0 border transition-colors ${
              selectedCategory === 'all'
                ? 'bg-[#164e3a] text-white border-[#164e3a]'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
            }`}
          >
            All Categories
          </button>
          {SKILLS_CONFIG.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap shrink-0 border transition-colors ${
                selectedCategory === cat.id
                  ? 'bg-[#164e3a] text-white border-[#164e3a]'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Categories Grid */}
        {filteredCategories.length === 0 ? (
          <div className="rounded-xl bg-white border border-slate-200 py-12 px-6 text-center space-y-2">
            <p className="text-sm font-medium text-slate-800">No matching skills found</p>
            <p className="text-xs text-slate-500">
              Try clearing your search or switching the skill type filter.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {filteredCategories.map((category) => {
              const visual =
                CATEGORY_VISUALS[category.id] || CATEGORY_VISUALS['programming-languages'];
              const isConceptsCard =
                category.id === 'software-concepts' && selectedCategory === 'all';
              const categoryMeta =
                category.track === 'academic'
                  ? 'Networking Study'
                  : category.track === 'mixed'
                    ? 'Applied & Networking Study'
                    : 'Applied Skills';

              return (
                <section
                  key={category.id}
                  className={`bg-white border border-slate-200/90 rounded-xl p-5 flex flex-col gap-3.5 transition-all duration-150 hover:border-slate-300 hover:shadow-sm ${
                    isConceptsCard ? 'lg:col-span-2' : ''
                  }`}
                >
                  {/* Category Header */}
                  <div className="flex items-start gap-3">
                    <div
                      className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${visual.tileBg} ${visual.tileText}`}
                      aria-hidden="true"
                    >
                      {visual.icon}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h2 className="text-sm font-bold text-slate-950 leading-snug">
                          {category.name}
                        </h2>
                        <span className="text-[11px] text-slate-500 whitespace-nowrap">
                          {categoryMeta}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">
                        {category.description}
                      </p>
                    </div>
                  </div>

                  {/* Skill Entries */}
                  <div
                    className={
                      isConceptsCard
                        ? 'grid grid-cols-1 sm:grid-cols-2 gap-2'
                        : 'space-y-1.5'
                    }
                  >
                    {category.skills.map((skill) => {
                      const key = `${category.id}:${skill.name}`;
                      const hasProjects = Boolean(
                        skill.relatedProjectIds && skill.relatedProjectIds.length > 0
                      );
                      const isExpanded = selectedSkillKey === key;

                      return (
                        <div
                          key={skill.name}
                          className={`rounded-lg border transition-all duration-150 ${
                            isExpanded
                              ? 'border-[#164e3a]/35 bg-[#f4f8f6]'
                              : 'border-slate-100 bg-slate-50/60 hover:bg-slate-50 hover:border-slate-200'
                          }`}
                        >
                          <button
                            type="button"
                            onClick={() => handleToggleSkill(category, skill)}
                            className="w-full px-3 py-2 flex items-center justify-between gap-2.5 text-left"
                          >
                            <div className="flex items-center gap-2.5 min-w-0">
                              {skill.abbr ? (
                                <span
                                  className={`w-7 h-7 rounded-md font-mono text-[10px] font-semibold flex items-center justify-center shrink-0 ${visual.abbrBg}`}
                                  aria-hidden="true"
                                >
                                  {skill.abbr}
                                </span>
                              ) : (
                                <span
                                  className="w-1.5 h-1.5 rounded-full bg-[#164e3a]/60 shrink-0 ml-1"
                                  aria-hidden="true"
                                />
                              )}
                              <div className="min-w-0">
                                <div className="text-[12.5px] font-medium text-slate-900 leading-snug">
                                  {skill.name}
                                </div>
                                {skill.note && (
                                  <div className="text-[11px] text-slate-500 leading-snug truncate">
                                    {skill.note}
                                  </div>
                                )}
                              </div>
                            </div>

                            <div className="flex items-center gap-2 shrink-0 text-[11px]">
                              {hasProjects && (
                                <span className="hidden sm:inline text-[#164e3a] font-medium">
                                  {skill.relatedProjectIds!.length}{' '}
                                  {skill.relatedProjectIds!.length === 1 ? 'project' : 'projects'}
                                </span>
                              )}
                              <span
                                className={
                                  skill.track === 'academic'
                                    ? 'text-stone-500'
                                    : 'text-slate-400'
                                }
                              >
                                {skill.track === 'academic' ? 'Study' : 'Applied'}
                              </span>
                            </div>
                          </button>

                          {isExpanded && hasProjects && skill.relatedProjectIds && (
                            <div className="px-3 pb-2.5 pt-1 border-t border-[#164e3a]/10 flex flex-wrap items-center gap-x-3 gap-y-1.5">
                              <span className="text-[11px] text-slate-600">
                                Related portfolio projects:
                              </span>
                              {skill.relatedProjectIds.map((pid) => (
                                <button
                                  key={pid}
                                  type="button"
                                  onClick={() => onOpenProject?.(pid)}
                                  className="inline-flex items-center gap-1 text-[11.5px] font-semibold text-[#164e3a] hover:underline"
                                >
                                  {getProjectName(pid)}
                                  <ArrowUpRight className="w-3 h-3" />
                                </button>
                              ))}
                            </div>
                          )}

                          {isExpanded && !hasProjects && (
                            <div className="px-3 pb-2.5 pt-1 border-t border-slate-200/70 text-[11px] text-slate-600">
                              {skill.track === 'academic'
                                ? 'Covered as part of Bachelor of Technology in Information Technology (BTIT) study at Technical University of Mombasa.'
                                : 'Part of the practical development, tooling, or deployment workflow.'}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </section>
              );
            })}
          </div>
        )}

        {/* Core Professional Competencies */}
        <section className="pt-4 border-t border-slate-200 space-y-2">
          <h2 className="text-xs font-semibold text-slate-900">
            Core Professional Competencies
          </h2>
          <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed">
            {CORE_COMPETENCIES_CONFIG.join(' · ')}
          </p>
        </section>

        {/* Quiet distinction note */}
        <p className="text-[11.5px] text-slate-500 pt-1">
          Items labeled <strong className="font-medium text-slate-700">Applied</strong> reflect hands-on software development, languages, tools, cloud services, deployment workflows, and engineering fundamentals. Items labeled <strong className="font-medium text-slate-700">Study</strong> cover computer networking concepts in B.Tech. in Information Technology coursework. Click any skill with linked projects to open the project directly.
        </p>
      </div>
    </div>
  );
}
