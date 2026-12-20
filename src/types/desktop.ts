export type AppId =
  | 'this-pc'
  | 'about'
  | 'projects'
  | 'experience'
  | 'skills'
  | 'education'
  | 'certifications'
  | 'cv'
  | 'contact'
  | 'recycle-bin'
  | 'settings';

export type ExplorerFolderId =
  | 'quick-access'
  | 'desktop'
  | 'documents'
  | 'downloads'
  | 'projects'
  | 'cv'
  | 'this-pc';

export type WindowKey = AppId | `project:${string}`;

export interface WindowState {
  key: WindowKey;
  title: string;
  subtitle?: string;
  appType: AppId | 'project-detail';
  projectId?: string;
  initialFolder?: ExplorerFolderId;
  x: number;
  y: number;
  width: number;
  height: number;
  zIndex: number;
  isMinimized: boolean;
  isMaximized: boolean;
  restoreBounds?: {
    x: number;
    y: number;
    width: number;
    height: number;
  };
}

export interface ProjectItem {
  id: string;
  name: string;
  category: string;
  tagline: string;
  overview: string;
  problemSolved: string;
  solutionImplemented: string;
  technicalFocus: string[];
  features: string[];
  technologies: {
    name: string;
    configured: boolean;
  }[];
  contribution: string;
  image?: string;
  accentColor: string;
  monogram: string;
  liveUrl?: string;
  githubUrl?: string;
  statusNote: string;
  folderDate: string;
  galleryNote: string;
}

export type DumpedProjectDomain = 'ai' | 'gaming' | 'web' | 'product' | 'other';

export interface DumpedProjectFeature {
  title: string;
  description?: string;
}

export interface DumpedProjectExampleMatch {
  heading: string;
  summary: string;
  rows: {
    label: string;
    value: string;
    note?: string;
  }[];
}

export interface DumpedProjectItem {
  id: string;
  name: string;
  category: string;
  domain: DumpedProjectDomain;
  status: string;
  dateAdded?: string;
  shortDescription: string;
  descriptionParagraphs: string[];
  featuresHeading: string;
  features: DumpedProjectFeature[];
  exampleMatch?: DumpedProjectExampleMatch;
  disclaimer?: string;
  reflection?: string;
  image?: string;
  accentColor: string;
  monogram: string;
}

export interface StudyAreaGroup {
  id: string;
  title: string;
  topics: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  credential: string;
  issuer: string;
  recognition: string;
  description: string;
  exactCredentialTitle?: string;
  credentialId?: string;
  date?: string;
  expiryDate?: string;
  credentialUrl?: string;
  previewPdfUrl?: string;
  signatory?: string;
}

export type CvVersion = 'designed' | 'ats';

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  type: string;
  description: string;
  responsibilities: string[];
  skills: string[];
  dateLabel?: string;
}

export type SkillLevelLabel = 'Proficient' | 'Intermediate' | 'Familiar' | 'Exploring' | 'Core';

export type SkillTrack = 'practical' | 'academic' | 'mixed';

export interface SkillEntry {
  name: string;
  level?: SkillLevelLabel;
  steps?: number;
  note?: string;
  abbr?: string;
  track?: 'practical' | 'academic';
  relatedProjectIds?: string[];
}

export interface SkillCategory {
  id: string;
  name: string;
  description: string;
  track?: SkillTrack;
  skills: SkillEntry[];
}

export interface ContextMenuState {
  x: number;
  y: number;
  kind: 'desktop' | 'icon' | 'window';
  targetAppId?: AppId;
}

export interface DesktopSettings {
  dimOverlay: number; // 0.1 to 0.45
  iconSize: 'normal' | 'compact';
  showDesktopIcons: boolean;
  accentColor: string;
  soundMuted: boolean;
}
