import React, { useEffect, useState } from 'react';
import {
  BatteryCharging,
  Search,
  Volume2,
  VolumeX,
  Wifi,
} from 'lucide-react';
import { getAppDefinition, PINNED_TASKBAR_APPS } from '../data/appsRegistry';
import type { AppId, WindowKey, WindowState } from '../types/desktop';

interface TaskbarProps {
  windows: WindowState[];
  activeWindowKey: WindowKey | null;
  startOpen: boolean;
  searchOpen: boolean;
  trayPanel: 'none' | 'network' | 'volume' | 'battery' | 'clock';
  volumeLevel: number;
  isMuted: boolean;
  isMobile: boolean;
  onToggleStart: () => void;
  onToggleSearch: () => void;
  onToggleTrayPanel: (panel: 'network' | 'volume' | 'battery' | 'clock') => void;
  onVolumeChange: (val: number) => void;
  onToggleMute: () => void;
  onOpenApp: (appId: AppId) => void;
  onFocusOrRestoreWindow: (key: WindowKey) => void;
  onMinimizeAll: () => void;
  onCloseTrayPanels: () => void;
}

function WindowsLogoMark() {
  return (
    <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" aria-hidden="true">
      <rect x="2" y="2" width="9" height="9" rx="1.2" fill="#e6f2ec" />
      <rect x="13" y="2" width="9" height="9" rx="1.2" fill="#b7decb" />
      <rect x="2" y="13" width="9" height="9" rx="1.2" fill="#8cc9ac" />
      <rect x="13" y="13" width="9" height="9" rx="1.2" fill="#5ab28b" />
    </svg>
  );
}

export function Taskbar({
  windows,
  activeWindowKey,
  startOpen,
  searchOpen,
  trayPanel,
  volumeLevel,
  isMuted,
  isMobile,
  onToggleStart,
  onToggleSearch,
  onToggleTrayPanel,
  onVolumeChange,
  onToggleMute,
  onOpenApp,
  onFocusOrRestoreWindow,
  onMinimizeAll,
  onCloseTrayPanels,
}: TaskbarProps) {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const timeString = now.toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  });
  const dateString = now.toLocaleDateString([], {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
  const fullDateString = now.toLocaleDateString([], {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });

  // Build unique taskbar window buttons: pinned first + any extra open windows
  const pinnedIds = new Set<string>(PINNED_TASKBAR_APPS.map((a) => a.id));
  const extraWindows = windows.filter((w) => !pinnedIds.has(w.key));

  // Build simple current-month calendar grid
  const year = now.getFullYear();
  const month = now.getMonth();
  const firstDayOfMonth = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const calendarCells: (number | null)[] = [];
  for (let i = 0; i < firstDayOfMonth; i++) calendarCells.push(null);
  for (let d = 1; d <= daysInMonth; d++) calendarCells.push(d);

  return (
    <>
      {/* System Tray Flyout Panels */}
      {trayPanel !== 'none' && (
        <div
          className="fixed inset-0 z-[9990]"
          onClick={onCloseTrayPanels}
          aria-hidden="true"
        />
      )}

      {trayPanel === 'network' && (
        <div
          role="dialog"
          aria-label="Network status"
          className="fixed bottom-14 right-3 w-72 rounded-xl p-4 text-slate-100 acrylic-panel-dark z-[9995] animate-panel-rise"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-semibold">Network</span>
            <Wifi className="w-4 h-4 text-emerald-300" />
          </div>
          <p className="text-xs text-slate-300 mb-2">
            Connected to portfolio session. External links open in a new tab once configured.
          </p>
          <div className="pt-2 border-t border-white/10 text-xs text-slate-400 flex items-center justify-between">
            <span>Host status</span>
            <span className="text-emerald-200 font-medium">Available</span>
          </div>
        </div>
      )}

      {trayPanel === 'volume' && (
        <div
          role="dialog"
          aria-label="Audio level"
          className="fixed bottom-14 right-3 w-72 rounded-xl p-4 text-slate-100 acrylic-panel-dark z-[9995] animate-panel-rise"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-semibold">Sound</span>
            <span className="text-xs font-mono tabular-nums text-slate-300">
              {isMuted ? 'Muted' : `${volumeLevel}%`}
            </span>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onToggleMute}
              aria-label={isMuted ? 'Unmute' : 'Mute'}
              className="p-2 rounded-lg hover:bg-white/10 text-slate-200 transition-colors"
            >
              {isMuted || volumeLevel === 0 ? (
                <VolumeX className="w-4 h-4" />
              ) : (
                <Volume2 className="w-4 h-4" />
              )}
            </button>
            <input
              type="range"
              min={0}
              max={100}
              value={isMuted ? 0 : volumeLevel}
              onChange={(e) => onVolumeChange(Number(e.target.value))}
              aria-label="Volume slider"
              className="flex-1 accent-emerald-400 h-1.5 cursor-pointer"
            />
          </div>
          <p className="text-[11px] text-slate-400 mt-3">
            Portfolio desktop audio is silent by default for quiet browsing.
          </p>
        </div>
      )}

      {trayPanel === 'battery' && (
        <div
          role="dialog"
          aria-label="Power status"
          className="fixed bottom-14 right-3 w-64 rounded-xl p-4 text-slate-100 acrylic-panel-dark z-[9995] animate-panel-rise"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-semibold">Power</span>
            <BatteryCharging className="w-4 h-4 text-emerald-300" />
          </div>
          <p className="text-xs text-slate-300">
            Running smoothly in your browser session with reduced-motion preferences respected.
          </p>
        </div>
      )}

      {trayPanel === 'clock' && (
        <div
          role="dialog"
          aria-label="Date and calendar"
          className="fixed bottom-14 right-3 w-[300px] rounded-xl p-4 text-slate-100 acrylic-panel-dark z-[9995] animate-panel-rise"
        >
          <div className="mb-3 pb-3 border-b border-white/10">
            <div className="text-2xl font-semibold font-mono tabular-nums tracking-tight">
              {now.toLocaleTimeString([], {
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit',
              })}
            </div>
            <div className="text-xs text-emerald-200/90 mt-0.5">{fullDateString}</div>
          </div>

          <div className="text-xs font-medium text-slate-200 mb-2">
            {now.toLocaleDateString([], { month: 'long', year: 'numeric' })}
          </div>
          <div className="grid grid-cols-7 gap-1 text-center text-[11px] text-slate-400 mb-1">
            {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((d) => (
              <span key={d}>{d}</span>
            ))}
          </div>
          <div className="grid grid-cols-7 gap-1 text-center text-xs font-mono tabular-nums">
            {calendarCells.map((day, idx) => {
              const isToday = day === now.getDate();
              return (
                <div
                  key={idx}
                  className={`h-7 flex items-center justify-center rounded-md ${
                    day === null
                      ? ''
                      : isToday
                        ? 'bg-emerald-600 text-white font-semibold'
                        : 'text-slate-200 hover:bg-white/10'
                  }`}
                >
                  {day ?? ''}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Main Taskbar */}
      <footer
        aria-label="Desktop taskbar"
        className="fixed bottom-0 left-0 right-0 h-12 acrylic-taskbar z-[9980] flex items-center justify-between px-2 sm:px-3"
      >
        {/* Left spacer on desktop to keep primary dock centered like Windows 11 */}
        <div className="hidden md:flex items-center w-36 shrink-0" />

        {/* Center Dock: Start, Search, Pinned Apps, Open Extra Windows */}
        <div className="flex items-center gap-1 overflow-x-auto no-scrollbar max-w-[calc(100%-108px)] md:max-w-none py-1">
          <button
            type="button"
            onClick={onToggleStart}
            aria-label="Open Start Menu"
            aria-expanded={startOpen}
            title="Start"
            className={`h-10 w-10 rounded-lg flex items-center justify-center shrink-0 transition-all duration-150 ${
              startOpen ? 'bg-white/20 ring-1 ring-white/25' : 'hover:bg-white/12'
            }`}
          >
            <WindowsLogoMark />
          </button>

          <button
            type="button"
            onClick={onToggleSearch}
            aria-label="Search portfolio"
            aria-expanded={searchOpen}
            title="Search"
            className={`h-10 rounded-lg flex items-center justify-center gap-2 shrink-0 transition-all duration-150 ${
              isMobile ? 'w-10' : 'px-3 lg:w-44 lg:justify-start'
            } ${
              searchOpen
                ? 'bg-white/22 text-white ring-1 ring-white/25'
                : 'bg-white/10 text-slate-200 hover:bg-white/16 border border-white/10'
            }`}
          >
            <Search className="w-4 h-4 shrink-0" />
            {!isMobile && (
              <span className="hidden lg:inline text-xs text-slate-200/90 truncate whitespace-nowrap">
                Search portfolio
              </span>
            )}
          </button>

          <div className="w-px h-5 bg-white/15 mx-1 shrink-0 hidden sm:block" aria-hidden="true" />

          {PINNED_TASKBAR_APPS.map((app) => {
            const win = windows.find((w) => w.key === app.id);
            const isActive = Boolean(win && !win.isMinimized && activeWindowKey === app.id);
            const isOpen = Boolean(win);

            return (
              <button
                key={app.id}
                type="button"
                onClick={() => (win ? onFocusOrRestoreWindow(app.id) : onOpenApp(app.id))}
                title={app.label}
                aria-label={app.label}
                className={`relative h-10 w-10 rounded-lg flex items-center justify-center shrink-0 transition-all duration-150 ${
                  isActive
                    ? 'bg-white/20 ring-1 ring-white/25'
                    : isOpen
                      ? 'bg-white/10 hover:bg-white/16'
                      : 'hover:bg-white/12'
                }`}
              >
                <div className="scale-90 flex items-center justify-center">
                  {app.renderIcon('sm')}
                </div>
                {isOpen && (
                  <span
                    aria-hidden="true"
                    className={`absolute bottom-0.5 rounded-full transition-all duration-150 ${
                      isActive ? 'w-4 h-[3px] bg-emerald-300' : 'w-1.5 h-[3px] bg-slate-300/80'
                    }`}
                  />
                )}
              </button>
            );
          })}

          {extraWindows.map((win) => {
            const isActive = !win.isMinimized && activeWindowKey === win.key;
            const appDef =
              win.appType === 'project-detail'
                ? getAppDefinition('projects')
                : getAppDefinition(win.appType);

            return (
              <button
                key={win.key}
                type="button"
                onClick={() => onFocusOrRestoreWindow(win.key)}
                title={win.title}
                aria-label={win.title}
                className={`relative h-10 w-10 rounded-lg flex items-center justify-center shrink-0 transition-all duration-150 ${
                  isActive
                    ? 'bg-white/20 ring-1 ring-white/25'
                    : 'bg-white/10 hover:bg-white/16'
                }`}
              >
                <div className="scale-90 flex items-center justify-center">
                  {appDef.renderIcon('sm')}
                </div>
                <span
                  aria-hidden="true"
                  className={`absolute bottom-0.5 rounded-full transition-all duration-150 ${
                    isActive ? 'w-4 h-[3px] bg-emerald-300' : 'w-1.5 h-[3px] bg-slate-300/80'
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* Right System Tray */}
        <div className="flex items-center gap-0.5 shrink-0">
          {!isMobile && (
            <div className="flex items-center">
              <button
                type="button"
                onClick={() => onToggleTrayPanel('network')}
                aria-label="Network indicator"
                title="Network"
                className={`h-9 w-8 rounded-md flex items-center justify-center text-slate-200 transition-colors ${
                  trayPanel === 'network' ? 'bg-white/20' : 'hover:bg-white/12'
                }`}
              >
                <Wifi className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => onToggleTrayPanel('volume')}
                aria-label="Volume indicator"
                title="Sound"
                className={`h-9 w-8 rounded-md flex items-center justify-center text-slate-200 transition-colors ${
                  trayPanel === 'volume' ? 'bg-white/20' : 'hover:bg-white/12'
                }`}
              >
                {isMuted || volumeLevel === 0 ? (
                  <VolumeX className="w-3.5 h-3.5" />
                ) : (
                  <Volume2 className="w-3.5 h-3.5" />
                )}
              </button>
              <button
                type="button"
                onClick={() => onToggleTrayPanel('battery')}
                aria-label="Battery indicator"
                title="Power"
                className={`h-9 w-8 rounded-md flex items-center justify-center text-slate-200 transition-colors ${
                  trayPanel === 'battery' ? 'bg-white/20' : 'hover:bg-white/12'
                }`}
              >
                <BatteryCharging className="w-4 h-4" />
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={() => onToggleTrayPanel('clock')}
            aria-label={`Clock ${timeString}, ${dateString}`}
            title={fullDateString}
            className={`h-10 px-2 sm:px-2.5 rounded-md flex flex-col items-end justify-center text-slate-100 leading-tight transition-colors ${
              trayPanel === 'clock' ? 'bg-white/20' : 'hover:bg-white/12'
            }`}
          >
            <span className="text-[11px] font-medium font-mono tabular-nums whitespace-nowrap">
              {timeString}
            </span>
            <span className="text-[10px] text-slate-300 font-mono tabular-nums whitespace-nowrap">
              {dateString}
            </span>
          </button>

          {/* Show Desktop sliver */}
          {!isMobile && (
            <button
              type="button"
              onClick={onMinimizeAll}
              title="Show desktop"
              aria-label="Show desktop"
              className="w-2 h-8 ml-0.5 border-l border-white/15 hover:bg-white/18 transition-colors rounded-r-sm"
            />
          )}
        </div>
      </footer>
    </>
  );
}
