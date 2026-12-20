import React, { useEffect, useRef } from 'react';
import { Minus, Square, Copy, X } from 'lucide-react';
import type { WindowState } from '../types/desktop';

interface DesktopWindowProps {
  win: WindowState;
  isActive: boolean;
  isMobile: boolean;
  icon: React.ReactNode;
  onFocus: () => void;
  onMinimize: () => void;
  onToggleMaximize: () => void;
  onClose: () => void;
  onUpdateBounds: (bounds: { x: number; y: number; width: number; height: number }) => void;
  minWidth?: number;
  minHeight?: number;
  taskbarHeight: number;
  children: React.ReactNode;
}

type ResizeDirection = 'e' | 's' | 'w' | 'n' | 'se' | 'sw' | 'ne' | 'nw';

export function DesktopWindow({
  win,
  isActive,
  isMobile,
  icon,
  onFocus,
  onMinimize,
  onToggleMaximize,
  onClose,
  onUpdateBounds,
  minWidth = 380,
  minHeight = 280,
  taskbarHeight,
  children,
}: DesktopWindowProps) {
  const dragRef = useRef<{
    startX: number;
    startY: number;
    origX: number;
    origY: number;
    width: number;
    height: number;
  } | null>(null);

  const resizeRef = useRef<{
    dir: ResizeDirection;
    startX: number;
    startY: number;
    origX: number;
    origY: number;
    origW: number;
    origH: number;
  } | null>(null);

  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      const vw = window.innerWidth;
      const vh = window.innerHeight - taskbarHeight;

      if (dragRef.current) {
        const d = dragRef.current;
        const dx = e.clientX - d.startX;
        const dy = e.clientY - d.startY;
        const maxX = Math.max(0, vw - 120);
        const minX = Math.min(0, -(d.width - 120));
        const nextX = Math.min(Math.max(d.origX + dx, minX), maxX);
        const nextY = Math.min(Math.max(d.origY + dy, 0), Math.max(0, vh - 40));
        onUpdateBounds({ x: nextX, y: nextY, width: d.width, height: d.height });
      } else if (resizeRef.current) {
        const r = resizeRef.current;
        const dx = e.clientX - r.startX;
        const dy = e.clientY - r.startY;

        let nextX = r.origX;
        let nextY = r.origY;
        let nextW = r.origW;
        let nextH = r.origH;

        if (r.dir.includes('e')) {
          nextW = Math.min(Math.max(r.origW + dx, minWidth), vw - r.origX);
        }
        if (r.dir.includes('s')) {
          nextH = Math.min(Math.max(r.origH + dy, minHeight), vh - r.origY);
        }
        if (r.dir.includes('w')) {
          const proposedW = Math.min(Math.max(r.origW - dx, minWidth), r.origX + r.origW);
          nextX = r.origX + (r.origW - proposedW);
          nextW = proposedW;
        }
        if (r.dir.includes('n')) {
          const proposedH = Math.min(Math.max(r.origH - dy, minHeight), r.origY + r.origH);
          nextY = Math.max(0, r.origY + (r.origH - proposedH));
          nextH = r.origY + r.origH - nextY;
        }

        onUpdateBounds({ x: nextX, y: nextY, width: nextW, height: nextH });
      }
    };

    const handlePointerUp = () => {
      dragRef.current = null;
      resizeRef.current = null;
      document.body.style.cursor = '';
    };

    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
    };
  }, [minHeight, minWidth, onUpdateBounds, taskbarHeight]);

  if (win.isMinimized) {
    return null;
  }

  const startDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isMobile || win.isMaximized) return;
    if ((e.target as HTMLElement).closest('button')) return;
    onFocus();
    dragRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      origX: win.x,
      origY: win.y,
      width: win.width,
      height: win.height,
    };
    document.body.style.cursor = 'grabbing';
  };

  const startResize = (dir: ResizeDirection) => (e: React.PointerEvent<HTMLDivElement>) => {
    if (isMobile || win.isMaximized) return;
    e.stopPropagation();
    onFocus();
    resizeRef.current = {
      dir,
      startX: e.clientX,
      startY: e.clientY,
      origX: win.x,
      origY: win.y,
      origW: win.width,
      origH: win.height,
    };
  };

  const isFullViewport = isMobile || win.isMaximized;

  const style: React.CSSProperties = isFullViewport
    ? {
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: taskbarHeight,
        zIndex: win.zIndex,
      }
    : {
        position: 'fixed',
        left: win.x,
        top: win.y,
        width: win.width,
        height: win.height,
        zIndex: win.zIndex,
      };

  return (
    <section
      role="dialog"
      aria-label={win.title}
      style={style}
      onMouseDown={onFocus}
      onTouchStart={onFocus}
      className={`animate-win-open flex flex-col overflow-hidden transition-shadow duration-150 ${
        isFullViewport ? 'rounded-none' : 'rounded-xl'
      } ${isActive ? 'mica-window' : 'mica-window-inactive'}`}
    >
      {/* Window Title Bar */}
      <div
        onPointerDown={startDrag}
        onDoubleClick={() => {
          if (!isMobile) onToggleMaximize();
        }}
        className={`h-10 shrink-0 flex items-center justify-between pl-3 pr-0 border-b border-black/8 select-none ${
          isActive ? 'bg-white/60' : 'bg-slate-100/50'
        } ${!isFullViewport ? 'cursor-grab active:cursor-grabbing' : ''}`}
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="scale-[0.72] origin-left shrink-0 flex items-center">{icon}</div>
          <span className="text-[13px] font-medium text-slate-900 truncate whitespace-nowrap">
            {win.title}
          </span>
          {win.subtitle && (
            <span className="hidden sm:inline text-xs text-slate-500 truncate whitespace-nowrap">
              · {win.subtitle}
            </span>
          )}
        </div>

        <div className="flex items-center h-full shrink-0">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onMinimize();
            }}
            aria-label={`Minimize ${win.title}`}
            title="Minimize"
            className="h-full w-11 flex items-center justify-center text-slate-600 hover:bg-black/6 hover:text-slate-900 transition-colors"
          >
            <Minus className="w-3.5 h-3.5" />
          </button>

          {!isMobile && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onToggleMaximize();
              }}
              aria-label={win.isMaximized ? `Restore ${win.title}` : `Maximize ${win.title}`}
              title={win.isMaximized ? 'Restore' : 'Maximize'}
              className="h-full w-11 flex items-center justify-center text-slate-600 hover:bg-black/6 hover:text-slate-900 transition-colors"
            >
              {win.isMaximized ? (
                <Copy className="w-3 h-3" />
              ) : (
                <Square className="w-3 h-3" />
              )}
            </button>
          )}

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onClose();
            }}
            aria-label={`Close ${win.title}`}
            title="Close"
            className="h-full w-11 flex items-center justify-center text-slate-600 hover:bg-[#c42b1c] hover:text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Window Content Body */}
      <div className="flex-1 min-h-0 overflow-hidden bg-white/80 flex flex-col">
        {children}
      </div>

      {/* Resize handles (desktop floating windows only) */}
      {!isFullViewport && (
        <>
          <div onPointerDown={startResize('n')} className="absolute top-0 left-2 right-2 h-1.5 cursor-ns-resize" />
          <div onPointerDown={startResize('s')} className="absolute bottom-0 left-2 right-2 h-1.5 cursor-ns-resize" />
          <div onPointerDown={startResize('w')} className="absolute top-2 bottom-2 left-0 w-1.5 cursor-ew-resize" />
          <div onPointerDown={startResize('e')} className="absolute top-2 bottom-2 right-0 w-1.5 cursor-ew-resize" />
          <div onPointerDown={startResize('nw')} className="absolute top-0 left-0 w-3 h-3 cursor-nwse-resize" />
          <div onPointerDown={startResize('ne')} className="absolute top-0 right-0 w-3 h-3 cursor-nesw-resize" />
          <div onPointerDown={startResize('sw')} className="absolute bottom-0 left-0 w-3 h-3 cursor-nesw-resize" />
          <div onPointerDown={startResize('se')} className="absolute bottom-0 right-0 w-3 h-3 cursor-nwse-resize" />
        </>
      )}
    </section>
  );
}
