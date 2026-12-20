import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ContextMenu } from './components/ContextMenu';
import { DesktopWindow } from './components/DesktopWindow';
import { LockScreen } from './components/LockScreen';
import { StartMenu } from './components/StartMenu';
import { Taskbar } from './components/Taskbar';
import { DESKTOP_ICONS, getAppDefinition } from './data/appsRegistry';
import { PROFILE_CONFIG, PROJECTS_CONFIG, WALLPAPER_ASSET } from './data/portfolioConfig';
import { AboutApp } from './apps/AboutApp';
import { CertificationsApp } from './apps/CertificationsApp';
import { ContactApp } from './apps/ContactApp';
import { CvApp } from './apps/CvApp';
import { EducationApp } from './apps/EducationApp';
import { ExperienceApp } from './apps/ExperienceApp';
import { FileExplorerApp } from './apps/FileExplorerApp';
import { ProjectDetailApp } from './apps/ProjectDetailApp';
import { RecycleBinApp } from './apps/RecycleBinApp';
import { SettingsApp } from './apps/SettingsApp';
import { SkillsApp } from './apps/SkillsApp';
import type {
  AppId,
  ContextMenuState,
  DesktopSettings,
  ExplorerFolderId,
  WindowKey,
  WindowState,
} from './types/desktop';

const TASKBAR_HEIGHT = 48;
const SETTINGS_STORAGE_KEY = 'sk_desktop_settings_v1';

const DEFAULT_SETTINGS: DesktopSettings = {
  dimOverlay: 0.16,
  iconSize: 'normal',
  showDesktopIcons: true,
  accentColor: '#1b6b4c',
  soundMuted: true,
};

function loadInitialSettings(): DesktopSettings {
  try {
    const raw = window.localStorage.getItem(SETTINGS_STORAGE_KEY);
    if (!raw) return DEFAULT_SETTINGS;
    return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export default function App() {
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );
  const [settings, setSettings] = useState<DesktopSettings>(loadInitialSettings);
  const [wallpaperFailed, setWallpaperFailed] = useState(false);

  const [windows, setWindows] = useState<WindowState[]>([]);
  const [activeWindowKey, setActiveWindowKey] = useState<WindowKey | null>(null);
  const zCounterRef = useRef(20);

  const [selectedIconId, setSelectedIconId] = useState<AppId | null>(null);
  const [startOpen, setStartOpen] = useState(false);
  const [focusSearchOnOpen, setFocusSearchOnOpen] = useState(false);
  const [trayPanel, setTrayPanel] = useState<'none' | 'network' | 'volume' | 'battery' | 'clock'>('none');
  const [volumeLevel, setVolumeLevel] = useState(65);
  const [contextMenu, setContextMenu] = useState<ContextMenuState | null>(null);
  const [isLocked, setIsLocked] = useState(false);
  const [refreshPulse, setRefreshPulse] = useState(false);
  const [altSwitcherOpen, setAltSwitcherOpen] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(settings));
    } catch {
      // Ignore storage quota issues
    }
  }, [settings]);

  const closeAllOverlays = useCallback(() => {
    setStartOpen(false);
    setTrayPanel('none');
    setContextMenu(null);
    setAltSwitcherOpen(false);
  }, []);

  const getNextZ = () => {
    zCounterRef.current += 1;
    return zCounterRef.current;
  };

  const clampInitialBounds = useCallback(
    (desiredW: number, desiredH: number, indexOffset: number) => {
      const vw = window.innerWidth;
      const vh = window.innerHeight - TASKBAR_HEIGHT;
      const width = Math.min(desiredW, Math.max(320, vw - 48));
      const height = Math.min(desiredH, Math.max(300, vh - 36));
      const cascade = (indexOffset % 6) * 28;
      const x = Math.min(
        Math.max(24, Math.round((vw - width) / 2) + cascade - 36),
        Math.max(8, vw - width - 8)
      );
      const y = Math.min(
        Math.max(16, Math.round((vh - height) / 2) + cascade - 28),
        Math.max(8, vh - height - 8)
      );
      return { x, y, width, height };
    },
    []
  );

  const openApp = useCallback(
    (appId: AppId, folderOverride?: ExplorerFolderId) => {
      closeAllOverlays();
      const def = getAppDefinition(appId);
      const key: WindowKey = appId;
      const nextZ = getNextZ();

      setWindows((prev) => {
        const existing = prev.find((w) => w.key === key);
        if (existing) {
          return prev.map((w) =>
            w.key === key
              ? {
                  ...w,
                  isMinimized: false,
                  zIndex: nextZ,
                  initialFolder: folderOverride ?? w.initialFolder,
                }
              : w
          );
        }
        const bounds = clampInitialBounds(def.defaultWidth, def.defaultHeight, prev.length);
        const newWindow: WindowState = {
          key,
          title: def.label,
          appType: appId,
          initialFolder:
            folderOverride ??
            (appId === 'projects' ? 'projects' : appId === 'this-pc' ? 'this-pc' : undefined),
          x: bounds.x,
          y: bounds.y,
          width: bounds.width,
          height: bounds.height,
          zIndex: nextZ,
          isMinimized: false,
          isMaximized: false,
        };
        return [...prev, newWindow];
      });
      setActiveWindowKey(key);
    },
    [clampInitialBounds, closeAllOverlays]
  );

  const openProject = useCallback(
    (projectId: string) => {
      closeAllOverlays();
      const project = PROJECTS_CONFIG.find((p) => p.id === projectId);
      if (!project) return;
      const key: WindowKey = `project:${projectId}`;
      const nextZ = getNextZ();

      setWindows((prev) => {
        const existing = prev.find((w) => w.key === key);
        if (existing) {
          return prev.map((w) =>
            w.key === key ? { ...w, isMinimized: false, zIndex: nextZ } : w
          );
        }
        const bounds = clampInitialBounds(860, 620, prev.length);
        return [
          ...prev,
          {
            key,
            title: project.name,
            subtitle: project.category,
            appType: 'project-detail',
            projectId,
            x: bounds.x,
            y: bounds.y,
            width: bounds.width,
            height: bounds.height,
            zIndex: nextZ,
            isMinimized: false,
            isMaximized: false,
          },
        ];
      });
      setActiveWindowKey(key);
    },
    [clampInitialBounds, closeAllOverlays]
  );

  const focusWindow = useCallback((key: WindowKey) => {
    const nextZ = getNextZ();
    setWindows((prev) =>
      prev.map((w) => (w.key === key ? { ...w, zIndex: nextZ, isMinimized: false } : w))
    );
    setActiveWindowKey(key);
  }, []);

  const focusOrRestoreFromTaskbar = useCallback(
    (key: WindowKey) => {
      closeAllOverlays();
      const target = windows.find((w) => w.key === key);
      if (!target) return;
      if (!target.isMinimized && activeWindowKey === key) {
        // Minimize when clicking active taskbar app, matching Windows behavior
        setWindows((prev) =>
          prev.map((w) => (w.key === key ? { ...w, isMinimized: true } : w))
        );
        const remaining = windows
          .filter((w) => w.key !== key && !w.isMinimized)
          .sort((a, b) => b.zIndex - a.zIndex);
        setActiveWindowKey(remaining[0]?.key ?? null);
      } else {
        focusWindow(key);
      }
    },
    [activeWindowKey, closeAllOverlays, focusWindow, windows]
  );

  const minimizeWindow = useCallback(
    (key: WindowKey) => {
      setWindows((prev) =>
        prev.map((w) => (w.key === key ? { ...w, isMinimized: true } : w))
      );
      if (activeWindowKey === key) {
        const remaining = windows
          .filter((w) => w.key !== key && !w.isMinimized)
          .sort((a, b) => b.zIndex - a.zIndex);
        setActiveWindowKey(remaining[0]?.key ?? null);
      }
    },
    [activeWindowKey, windows]
  );

  const toggleMaximizeWindow = useCallback((key: WindowKey) => {
    const nextZ = getNextZ();
    setWindows((prev) =>
      prev.map((w) => {
        if (w.key !== key) return w;
        if (w.isMaximized) {
          const restore = w.restoreBounds ?? { x: w.x, y: w.y, width: w.width, height: w.height };
          return {
            ...w,
            isMaximized: false,
            x: restore.x,
            y: restore.y,
            width: restore.width,
            height: restore.height,
            zIndex: nextZ,
          };
        }
        return {
          ...w,
          isMaximized: true,
          zIndex: nextZ,
          restoreBounds: { x: w.x, y: w.y, width: w.width, height: w.height },
        };
      })
    );
    setActiveWindowKey(key);
  }, []);

  const closeWindow = useCallback(
    (key: WindowKey) => {
      setWindows((prev) => prev.filter((w) => w.key !== key));
      if (activeWindowKey === key) {
        const remaining = windows
          .filter((w) => w.key !== key && !w.isMinimized)
          .sort((a, b) => b.zIndex - a.zIndex);
        setActiveWindowKey(remaining[0]?.key ?? null);
      }
    },
    [activeWindowKey, windows]
  );

  const updateWindowBounds = useCallback(
    (key: WindowKey, bounds: { x: number; y: number; width: number; height: number }) => {
      setWindows((prev) =>
        prev.map((w) => (w.key === key ? { ...w, ...bounds } : w))
      );
    },
    []
  );

  const minimizeAll = useCallback(() => {
    closeAllOverlays();
    setWindows((prev) => prev.map((w) => ({ ...w, isMinimized: true })));
    setActiveWindowKey(null);
  }, [closeAllOverlays]);

  const restartDesktop = useCallback(() => {
    closeAllOverlays();
    setWindows([]);
    setActiveWindowKey(null);
    setSelectedIconId(null);
    setIsLocked(false);
    setRefreshPulse(true);
    window.setTimeout(() => setRefreshPulse(false), 260);
  }, [closeAllOverlays]);

  const triggerRefresh = useCallback(() => {
    setRefreshPulse(true);
    window.setTimeout(() => setRefreshPulse(false), 220);
  }, []);

  // Keyboard shortcuts: ESC, Enter on selected desktop icon, Alt+Tab window cycling
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isLocked) return;

      if (e.key === 'Escape') {
        if (startOpen || trayPanel !== 'none' || contextMenu || altSwitcherOpen) {
          closeAllOverlays();
        }
        return;
      }

      if (e.altKey && e.key === 'Tab') {
        e.preventDefault();
        if (windows.length === 0) return;
        const sorted = [...windows].sort((a, b) => b.zIndex - a.zIndex);
        const currentIdx = sorted.findIndex((w) => w.key === activeWindowKey);
        const nextWin = sorted[(currentIdx + 1) % sorted.length];
        if (nextWin) {
          setAltSwitcherOpen(true);
          focusWindow(nextWin.key);
        }
        return;
      }

      if (e.key === 'Enter' && selectedIconId && !startOpen && trayPanel === 'none') {
        const tag = (e.target as HTMLElement)?.tagName;
        if (tag !== 'INPUT' && tag !== 'TEXTAREA' && tag !== 'BUTTON' && tag !== 'A') {
          openApp(selectedIconId);
        }
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      if (e.key === 'Alt') {
        setAltSwitcherOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [
    activeWindowKey,
    altSwitcherOpen,
    closeAllOverlays,
    contextMenu,
    focusWindow,
    isLocked,
    openApp,
    selectedIconId,
    startOpen,
    trayPanel,
    windows,
  ]);

  const sortedForSwitcher = useMemo(
    () => [...windows].sort((a, b) => b.zIndex - a.zIndex),
    [windows]
  );

  const renderWindowContent = (win: WindowState) => {
    switch (win.appType) {
      case 'this-pc':
        return (
          <FileExplorerApp
            initialFolder={win.initialFolder ?? 'this-pc'}
            onOpenApp={openApp}
            onOpenProject={openProject}
          />
        );
      case 'projects':
        return (
          <FileExplorerApp
            initialFolder="projects"
            onOpenApp={openApp}
            onOpenProject={openProject}
          />
        );
      case 'project-detail':
        return (
          <ProjectDetailApp
            projectId={win.projectId || ''}
            onBackToProjects={() => {
              closeWindow(win.key);
              openApp('projects', 'projects');
            }}
          />
        );
      case 'about':
        return <AboutApp onOpenApp={openApp} />;
      case 'experience':
        return <ExperienceApp />;
      case 'skills':
        return <SkillsApp onOpenProject={openProject} />;
      case 'education':
        return <EducationApp onOpenApp={openApp} />;
      case 'certifications':
        return <CertificationsApp />;
      case 'cv':
        return <CvApp />;
      case 'contact':
        return <ContactApp />;
      case 'recycle-bin':
        return <RecycleBinApp />;
      case 'settings':
        return (
          <SettingsApp
            settings={settings}
            onUpdate={(patch) => setSettings((prev) => ({ ...prev, ...patch }))}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div
      className="relative w-full h-full overflow-hidden bg-[#0e1f17]"
      onContextMenu={(e) => {
        if ((e.target as HTMLElement).closest('[role="dialog"]')) return;
        e.preventDefault();
        setStartOpen(false);
        setTrayPanel('none');
        setContextMenu({ x: e.clientX, y: e.clientY, kind: 'desktop' });
      }}
      onClick={(e) => {
        if (!(e.target as HTMLElement).closest('[data-desktop-icon]')) {
          setSelectedIconId(null);
        }
      }}
    >
      {/* Cinematic Forest Stream Wallpaper with graceful CSS fallback */}
      <div
        className="absolute inset-0 bg-gradient-to-br from-[#0e241b] via-[#1c3b2c] to-[#0b1913]"
        aria-hidden="true"
      />
      {!wallpaperFailed && (
        <img
          src={WALLPAPER_ASSET}
          alt="Crystal-clear stream flowing through a sunlit green forest"
          referrerPolicy="no-referrer"
          onError={() => setWallpaperFailed(true)}
          className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none select-none"
        />
      )}

      {/* Subtle adjustable contrast scrim + soft left edge legibility gradient */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none transition-colors duration-200"
        style={{ backgroundColor: `rgba(8, 18, 13, ${settings.dimOverlay})` }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-y-0 left-0 w-72 bg-gradient-to-r from-black/40 via-black/15 to-transparent pointer-events-none"
      />

      {/* Quiet Desktop Identity Stamp (top-right, unobstructed center stream) */}
      <div className="hidden md:block fixed top-5 right-6 z-[5] text-right pointer-events-none select-none">
        <div className="text-sm font-semibold text-white/95 desktop-icon-label">
          {PROFILE_CONFIG.fullName}
        </div>
        <div className="text-[11px] text-white/80 desktop-icon-label mt-0.5">
          {PROFILE_CONFIG.title}
        </div>
      </div>

      {/* Desktop Shortcuts Grid */}
      {settings.showDesktopIcons && (
        <main
          aria-label="Desktop shortcuts"
          className={`relative z-[10] h-[calc(100%-48px)] transition-opacity duration-150 ${
            refreshPulse ? 'opacity-65' : 'opacity-100'
          }`}
        >
          {/* Mobile Header Strip + Compact Touch Launcher */}
          {isMobile ? (
            <div className="h-full overflow-y-auto px-4 pt-6 pb-8 flex flex-col">
              <div className="mb-6 text-white">
                <h1 className="text-xl font-bold tracking-tight desktop-icon-label">
                  {PROFILE_CONFIG.fullName}
                </h1>
                <p className="text-xs text-white/85 desktop-icon-label mt-0.5">
                  {PROFILE_CONFIG.title}
                </p>
              </div>
              <div className="grid grid-cols-3 gap-x-2 gap-y-5">
                {DESKTOP_ICONS.map((app) => (
                  <button
                    key={app.id}
                    type="button"
                    data-desktop-icon
                    onClick={() => openApp(app.id)}
                    className="flex flex-col items-center gap-1.5 p-2 rounded-xl active:bg-white/15 focus-visible:bg-white/15 transition-colors min-h-[76px]"
                  >
                    {app.renderIcon('lg')}
                    <span className="text-[11px] font-medium text-white desktop-icon-label text-center leading-tight line-clamp-2">
                      {app.label}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            /* Desktop & Tablet Multi-Column Shortcut Grid */
            <div
              className={`h-full p-4 flex flex-col flex-wrap content-start ${
                settings.iconSize === 'compact' ? 'gap-1.5' : 'gap-2.5'
              }`}
            >
              {DESKTOP_ICONS.map((app) => {
                const isSelected = selectedIconId === app.id;
                return (
                  <button
                    key={app.id}
                    type="button"
                    data-desktop-icon
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedIconId(app.id);
                    }}
                    onDoubleClick={(e) => {
                      e.stopPropagation();
                      openApp(app.id);
                    }}
                    onContextMenu={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      setSelectedIconId(app.id);
                      setStartOpen(false);
                      setTrayPanel('none');
                      setContextMenu({
                        x: e.clientX,
                        y: e.clientY,
                        kind: 'icon',
                        targetAppId: app.id,
                      });
                    }}
                    className={`${
                      settings.iconSize === 'compact' ? 'w-[78px] py-1.5' : 'w-[88px] py-2'
                    } px-1 rounded-lg flex flex-col items-center gap-1.5 transition-colors duration-100 border ${
                      isSelected
                        ? 'bg-white/22 border-white/35 backdrop-blur-sm'
                        : 'border-transparent hover:bg-white/12'
                    }`}
                  >
                    <div className={settings.iconSize === 'compact' ? 'scale-90' : ''}>
                      {app.renderIcon('lg')}
                    </div>
                    <span className="text-[11.5px] font-medium text-white desktop-icon-label text-center leading-tight line-clamp-2">
                      {app.label}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </main>
      )}

      {/* Open Application Windows */}
      {windows.map((win) => {
        const appDef =
          win.appType === 'project-detail'
            ? getAppDefinition('projects')
            : getAppDefinition(win.appType);

        return (
          <DesktopWindow
            key={win.key}
            win={win}
            isActive={activeWindowKey === win.key}
            isMobile={isMobile}
            icon={appDef.renderIcon('sm')}
            minWidth={appDef.minWidth}
            minHeight={appDef.minHeight}
            taskbarHeight={TASKBAR_HEIGHT}
            onFocus={() => focusWindow(win.key)}
            onMinimize={() => minimizeWindow(win.key)}
            onToggleMaximize={() => toggleMaximizeWindow(win.key)}
            onClose={() => closeWindow(win.key)}
            onUpdateBounds={(bounds) => updateWindowBounds(win.key, bounds)}
          >
            {renderWindowContent(win)}
          </DesktopWindow>
        );
      })}

      {/* Alt+Tab Switcher HUD */}
      {altSwitcherOpen && sortedForSwitcher.length > 0 && (
        <div
          aria-label="Window switcher"
          className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[9997] p-3 rounded-2xl acrylic-panel-dark flex items-center gap-2 max-w-[90vw] overflow-x-auto"
        >
          {sortedForSwitcher.map((win) => {
            const def =
              win.appType === 'project-detail'
                ? getAppDefinition('projects')
                : getAppDefinition(win.appType);
            const active = win.key === activeWindowKey;
            return (
              <div
                key={win.key}
                className={`px-3 py-2.5 rounded-xl flex items-center gap-2.5 shrink-0 ${
                  active ? 'bg-white/20 ring-1 ring-emerald-300/70' : 'bg-white/5'
                }`}
              >
                {def.renderIcon('sm')}
                <span className="text-xs font-medium text-white whitespace-nowrap">{win.title}</span>
              </div>
            );
          })}
        </div>
      )}

      {/* Right-Click Context Menu */}
      <ContextMenu
        menu={contextMenu}
        showIcons={settings.showDesktopIcons}
        onClose={() => setContextMenu(null)}
        onOpenApp={(id) => openApp(id)}
        onToggleIcons={() =>
          setSettings((prev) => ({ ...prev, showDesktopIcons: !prev.showDesktopIcons }))
        }
        onRefresh={triggerRefresh}
        onLockScreen={() => {
          closeAllOverlays();
          setIsLocked(true);
        }}
      />

      {/* Start Menu */}
      <StartMenu
        isOpen={startOpen}
        focusSearchOnOpen={focusSearchOnOpen}
        onClose={() => setStartOpen(false)}
        onOpenApp={(id) => openApp(id)}
        onOpenProject={openProject}
        onMinimizeAll={minimizeAll}
        onLockScreen={() => {
          closeAllOverlays();
          setIsLocked(true);
        }}
        onRestartDesktop={restartDesktop}
      />

      {/* Taskbar */}
      <Taskbar
        windows={windows}
        activeWindowKey={activeWindowKey}
        startOpen={startOpen && !focusSearchOnOpen}
        searchOpen={startOpen && focusSearchOnOpen}
        trayPanel={trayPanel}
        volumeLevel={volumeLevel}
        isMuted={settings.soundMuted}
        isMobile={isMobile}
        onToggleStart={() => {
          setTrayPanel('none');
          setContextMenu(null);
          if (startOpen && !focusSearchOnOpen) {
            setStartOpen(false);
          } else {
            setFocusSearchOnOpen(false);
            setStartOpen(true);
          }
        }}
        onToggleSearch={() => {
          setTrayPanel('none');
          setContextMenu(null);
          if (startOpen && focusSearchOnOpen) {
            setStartOpen(false);
          } else {
            setFocusSearchOnOpen(true);
            setStartOpen(true);
          }
        }}
        onToggleTrayPanel={(panel) => {
          setStartOpen(false);
          setContextMenu(null);
          setTrayPanel((prev) => (prev === panel ? 'none' : panel));
        }}
        onVolumeChange={(val) => {
          setVolumeLevel(val);
          setSettings((prev) => ({ ...prev, soundMuted: val === 0 }));
        }}
        onToggleMute={() =>
          setSettings((prev) => ({ ...prev, soundMuted: !prev.soundMuted }))
        }
        onOpenApp={(id) => openApp(id)}
        onFocusOrRestoreWindow={focusOrRestoreFromTaskbar}
        onMinimizeAll={minimizeAll}
        onCloseTrayPanels={() => setTrayPanel('none')}
      />

      {/* Lock Screen Overlay */}
      {isLocked && <LockScreen onUnlock={() => setIsLocked(false)} />}
    </div>
  );
}
