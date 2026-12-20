import React from 'react';
import {
  Eye,
  EyeOff,
  FolderOpen,
  Lock,
  RefreshCw,
  SlidersHorizontal,
} from 'lucide-react';
import type { AppId, ContextMenuState } from '../types/desktop';

interface ContextMenuProps {
  menu: ContextMenuState | null;
  showIcons: boolean;
  onClose: () => void;
  onOpenApp: (appId: AppId) => void;
  onToggleIcons: () => void;
  onRefresh: () => void;
  onLockScreen: () => void;
}

export function ContextMenu({
  menu,
  showIcons,
  onClose,
  onOpenApp,
  onToggleIcons,
  onRefresh,
  onLockScreen,
}: ContextMenuProps) {
  if (!menu) return null;

  const vw = typeof window !== 'undefined' ? window.innerWidth : 1200;
  const vh = typeof window !== 'undefined' ? window.innerHeight : 800;
  const left = Math.min(menu.x, vw - 220);
  const top = Math.min(menu.y, vh - 260);

  return (
    <>
      <div className="fixed inset-0 z-[9992]" onClick={onClose} onContextMenu={(e) => { e.preventDefault(); onClose(); }} />
      <div
        role="menu"
        style={{ left: Math.max(8, left), top: Math.max(8, top) }}
        className="fixed w-52 rounded-xl py-1.5 acrylic-panel text-slate-800 z-[9996] animate-fade-in-fast"
      >
        {menu.kind === 'icon' && menu.targetAppId ? (
          <>
            <button
              type="button"
              role="menuitem"
              onClick={() => {
                onOpenApp(menu.targetAppId!);
                onClose();
              }}
              className="w-full px-3 py-2 text-left text-xs font-semibold hover:bg-emerald-800/10 flex items-center gap-2.5"
            >
              <FolderOpen className="w-3.5 h-3.5 text-emerald-800" />
              Open
            </button>
            <div className="my-1 border-t border-black/8" />
            <button
              type="button"
              role="menuitem"
              onClick={() => {
                onOpenApp('this-pc');
                onClose();
              }}
              className="w-full px-3 py-2 text-left text-xs hover:bg-black/6 flex items-center gap-2.5"
            >
              Show in File Explorer
            </button>
          </>
        ) : (
          <>
            <button
              type="button"
              role="menuitem"
              onClick={() => {
                onRefresh();
                onClose();
              }}
              className="w-full px-3 py-2 text-left text-xs hover:bg-black/6 flex items-center gap-2.5"
            >
              <RefreshCw className="w-3.5 h-3.5 text-slate-600" />
              Refresh desktop
            </button>
            <button
              type="button"
              role="menuitem"
              onClick={() => {
                onToggleIcons();
                onClose();
              }}
              className="w-full px-3 py-2 text-left text-xs hover:bg-black/6 flex items-center gap-2.5"
            >
              {showIcons ? (
                <EyeOff className="w-3.5 h-3.5 text-slate-600" />
              ) : (
                <Eye className="w-3.5 h-3.5 text-slate-600" />
              )}
              {showIcons ? 'Hide desktop icons' : 'Show desktop icons'}
            </button>
            <div className="my-1 border-t border-black/8" />
            <button
              type="button"
              role="menuitem"
              onClick={() => {
                onOpenApp('projects');
                onClose();
              }}
              className="w-full px-3 py-2 text-left text-xs hover:bg-black/6 flex items-center gap-2.5"
            >
              <FolderOpen className="w-3.5 h-3.5 text-slate-600" />
              Open My Projects
            </button>
            <button
              type="button"
              role="menuitem"
              onClick={() => {
                onOpenApp('settings');
                onClose();
              }}
              className="w-full px-3 py-2 text-left text-xs hover:bg-black/6 flex items-center gap-2.5"
            >
              <SlidersHorizontal className="w-3.5 h-3.5 text-slate-600" />
              Personalize
            </button>
            <div className="my-1 border-t border-black/8" />
            <button
              type="button"
              role="menuitem"
              onClick={() => {
                onLockScreen();
                onClose();
              }}
              className="w-full px-3 py-2 text-left text-xs hover:bg-black/6 flex items-center gap-2.5"
            >
              <Lock className="w-3.5 h-3.5 text-slate-600" />
              Lock screen
            </button>
          </>
        )}
      </div>
    </>
  );
}
