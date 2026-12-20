import React from 'react';
import {
  Archive,
  Award,
  Briefcase,
  Cpu,
  FileText,
  FolderOpen,
  GraduationCap,
  Mail,
  Monitor,
  Settings,
  Trash2,
  User,
} from 'lucide-react';
import type { AppId } from '../types/desktop';

export interface AppDefinition {
  id: AppId;
  label: string;
  shortLabel: string;
  description: string;
  defaultWidth: number;
  defaultHeight: number;
  minWidth: number;
  minHeight: number;
  showOnDesktop: boolean;
  pinnedInStart: boolean;
  pinnedInTaskbar: boolean;
  accentBg: string;
  accentColor: string;
  renderIcon: (size?: 'sm' | 'md' | 'lg') => React.ReactNode;
}

const iconSizes = {
  sm: 'w-4 h-4',
  md: 'w-5 h-5',
  lg: 'w-6 h-6',
};

const tileSizes = {
  sm: 'w-7 h-7 rounded-md',
  md: 'w-9 h-9 rounded-lg',
  lg: 'w-12 h-12 rounded-xl',
};

function FolderIconVisual({
  size = 'lg',
  tint = '#d9a441',
  innerIcon,
}: {
  size?: 'sm' | 'md' | 'lg';
  tint?: string;
  innerIcon?: React.ReactNode;
}) {
  const dim = size === 'sm' ? 'w-7 h-6' : size === 'md' ? 'w-9 h-8' : 'w-12 h-10';
  return (
    <div className={`relative ${dim} flex items-center justify-center shrink-0`} aria-hidden="true">
      <svg viewBox="0 0 48 40" className="w-full h-full drop-shadow-sm">
        <path
          d="M4 6a3 3 0 0 1 3-3h11.5a3 3 0 0 1 2.2 1l2.8 3H41a3 3 0 0 1 3 3v24a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V6Z"
          fill={tint}
          opacity="0.88"
        />
        <rect x="4" y="11" width="40" height="26" rx="3" fill={tint} />
        <rect x="4" y="11" width="40" height="4" rx="1.5" fill="rgba(255,255,255,0.28)" />
      </svg>
      {innerIcon && (
        <span className="absolute inset-0 flex items-center justify-center pt-2 text-white/90">
          {innerIcon}
        </span>
      )}
    </div>
  );
}

function AppTile({
  size = 'lg',
  bg,
  color,
  children,
}: {
  size?: 'sm' | 'md' | 'lg';
  bg: string;
  color: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={`${tileSizes[size]} ${bg} ${color} flex items-center justify-center shadow-sm border border-white/25 shrink-0`}
      aria-hidden="true"
    >
      {children}
    </div>
  );
}

export const APPS_REGISTRY: AppDefinition[] = [
  {
    id: 'this-pc',
    label: 'This PC',
    shortLabel: 'This PC',
    description: 'Browse portfolio drives, folders, and quick access items',
    defaultWidth: 940,
    defaultHeight: 600,
    minWidth: 520,
    minHeight: 380,
    showOnDesktop: true,
    pinnedInStart: false,
    pinnedInTaskbar: true,
    accentBg: 'bg-sky-700',
    accentColor: 'text-white',
    renderIcon: (size = 'lg') => (
      <AppTile size={size} bg="bg-gradient-to-br from-slate-700 to-slate-900" color="text-sky-200">
        <Monitor className={iconSizes[size]} strokeWidth={1.9} />
      </AppTile>
    ),
  },
  {
    id: 'about',
    label: 'About Me',
    shortLabel: 'About',
    description: 'Profile, background, interests, and Alpha Tech overview',
    defaultWidth: 820,
    defaultHeight: 580,
    minWidth: 460,
    minHeight: 360,
    showOnDesktop: true,
    pinnedInStart: true,
    pinnedInTaskbar: true,
    accentBg: 'bg-emerald-800',
    accentColor: 'text-white',
    renderIcon: (size = 'lg') => (
      <AppTile size={size} bg="bg-gradient-to-br from-emerald-700 to-emerald-900" color="text-emerald-50">
        <User className={iconSizes[size]} strokeWidth={1.9} />
      </AppTile>
    ),
  },
  {
    id: 'projects',
    label: 'My Projects',
    shortLabel: 'Projects',
    description: 'Explore software products in a File Explorer directory',
    defaultWidth: 960,
    defaultHeight: 620,
    minWidth: 520,
    minHeight: 400,
    showOnDesktop: true,
    pinnedInStart: true,
    pinnedInTaskbar: true,
    accentBg: 'bg-amber-600',
    accentColor: 'text-white',
    renderIcon: (size = 'lg') => (
      <FolderIconVisual
        size={size}
        tint="#d49b35"
        innerIcon={<FolderOpen className={size === 'sm' ? 'w-3 h-3' : 'w-4 h-4'} strokeWidth={2} />}
      />
    ),
  },
  {
    id: 'experience',
    label: 'My Experience',
    shortLabel: 'Experience',
    description: 'Freelance development, client delivery, and Alpha Tech',
    defaultWidth: 800,
    defaultHeight: 580,
    minWidth: 460,
    minHeight: 360,
    showOnDesktop: true,
    pinnedInStart: false,
    pinnedInTaskbar: false,
    accentBg: 'bg-teal-800',
    accentColor: 'text-white',
    renderIcon: (size = 'lg') => (
      <AppTile size={size} bg="bg-gradient-to-br from-teal-700 to-teal-900" color="text-teal-50">
        <Briefcase className={iconSizes[size]} strokeWidth={1.9} />
      </AppTile>
    ),
  },
  {
    id: 'skills',
    label: 'Technical Skills',
    shortLabel: 'Skills',
    description: 'Programming, frameworks, databases, deployment, and AI',
    defaultWidth: 840,
    defaultHeight: 590,
    minWidth: 480,
    minHeight: 360,
    showOnDesktop: true,
    pinnedInStart: true,
    pinnedInTaskbar: false,
    accentBg: 'bg-slate-800',
    accentColor: 'text-white',
    renderIcon: (size = 'lg') => (
      <AppTile size={size} bg="bg-gradient-to-br from-slate-600 to-slate-800" color="text-emerald-200">
        <Cpu className={iconSizes[size]} strokeWidth={1.9} />
      </AppTile>
    ),
  },
  {
    id: 'education',
    label: 'Education',
    shortLabel: 'Education',
    description: 'B.Tech. in Information Technology — Technical University of Mombasa',
    defaultWidth: 760,
    defaultHeight: 560,
    minWidth: 440,
    minHeight: 340,
    showOnDesktop: true,
    pinnedInStart: false,
    pinnedInTaskbar: false,
    accentBg: 'bg-stone-700',
    accentColor: 'text-white',
    renderIcon: (size = 'lg') => (
      <AppTile size={size} bg="bg-gradient-to-br from-stone-600 to-stone-800" color="text-amber-100">
        <GraduationCap className={iconSizes[size]} strokeWidth={1.9} />
      </AppTile>
    ),
  },
  {
    id: 'certifications',
    label: 'Certifications',
    shortLabel: 'Certs',
    description: 'micro1 Frontier Engineering Challenge & Sovrano AI credentials',
    defaultWidth: 740,
    defaultHeight: 520,
    minWidth: 440,
    minHeight: 320,
    showOnDesktop: true,
    pinnedInStart: false,
    pinnedInTaskbar: false,
    accentBg: 'bg-amber-700',
    accentColor: 'text-white',
    renderIcon: (size = 'lg') => (
      <AppTile size={size} bg="bg-gradient-to-br from-amber-600 to-amber-800" color="text-amber-50">
        <Award className={iconSizes[size]} strokeWidth={1.9} />
      </AppTile>
    ),
  },
  {
    id: 'cv',
    label: 'My CV',
    shortLabel: 'My CV',
    description: 'ATS-friendly document preview, print, and real PDF export',
    defaultWidth: 880,
    defaultHeight: 650,
    minWidth: 480,
    minHeight: 400,
    showOnDesktop: true,
    pinnedInStart: true,
    pinnedInTaskbar: true,
    accentBg: 'bg-emerald-900',
    accentColor: 'text-white',
    renderIcon: (size = 'lg') => (
      <AppTile size={size} bg="bg-gradient-to-br from-blue-700 to-slate-800" color="text-white">
        <FileText className={iconSizes[size]} strokeWidth={1.9} />
      </AppTile>
    ),
  },
  {
    id: 'contact',
    label: 'Contact Me',
    shortLabel: 'Contact',
    description: 'Reach out via email, WhatsApp, or the validated contact form',
    defaultWidth: 800,
    defaultHeight: 580,
    minWidth: 460,
    minHeight: 380,
    showOnDesktop: true,
    pinnedInStart: true,
    pinnedInTaskbar: true,
    accentBg: 'bg-cyan-800',
    accentColor: 'text-white',
    renderIcon: (size = 'lg') => (
      <AppTile size={size} bg="bg-gradient-to-br from-cyan-700 to-slate-800" color="text-cyan-50">
        <Mail className={iconSizes[size]} strokeWidth={1.9} />
      </AppTile>
    ),
  },
  {
    id: 'recycle-bin',
    label: 'Dumped Project Pool',
    shortLabel: 'Project Pool',
    description:
      "Ideas built, experiments explored, and projects that didn't make it to the finish line.",
    defaultWidth: 920,
    defaultHeight: 610,
    minWidth: 500,
    minHeight: 380,
    showOnDesktop: true,
    pinnedInStart: false,
    pinnedInTaskbar: false,
    accentBg: 'bg-slate-600',
    accentColor: 'text-white',
    renderIcon: (size = 'lg') => (
      <div className="relative inline-flex shrink-0" aria-hidden="true">
        <AppTile
          size={size}
          bg="bg-gradient-to-br from-slate-500 via-slate-600 to-zinc-800"
          color="text-slate-100"
        >
          <Trash2 className={iconSizes[size]} strokeWidth={1.85} />
        </AppTile>
        {size !== 'sm' && (
          <span
            className={`absolute -bottom-1 -right-1 rounded-full bg-amber-600 text-white border border-white/80 flex items-center justify-center shadow-sm ${
              size === 'md' ? 'w-3.5 h-3.5' : 'w-4 h-4'
            }`}
          >
            <Archive className={size === 'md' ? 'w-2 h-2' : 'w-2.5 h-2.5'} strokeWidth={2.4} />
          </span>
        )}
      </div>
    ),
  },
  {
    id: 'settings',
    label: 'Personalize',
    shortLabel: 'Settings',
    description: 'Adjust wallpaper overlay, desktop icon sizing, and display',
    defaultWidth: 620,
    defaultHeight: 460,
    minWidth: 400,
    minHeight: 320,
    showOnDesktop: false,
    pinnedInStart: false,
    pinnedInTaskbar: false,
    accentBg: 'bg-slate-700',
    accentColor: 'text-white',
    renderIcon: (size = 'lg') => (
      <AppTile size={size} bg="bg-gradient-to-br from-slate-600 to-slate-800" color="text-white">
        <Settings className={iconSizes[size]} strokeWidth={1.9} />
      </AppTile>
    ),
  },
];

export const DESKTOP_ICONS = APPS_REGISTRY.filter((app) => app.showOnDesktop);
export const PINNED_START_APPS = APPS_REGISTRY.filter((app) => app.pinnedInStart);
export const PINNED_TASKBAR_APPS = APPS_REGISTRY.filter((app) => app.pinnedInTaskbar);

export function getAppDefinition(id: AppId): AppDefinition {
  return APPS_REGISTRY.find((app) => app.id === id) || APPS_REGISTRY[0];
}
