import React from 'react';
import { Monitor } from 'lucide-react';
import { WALLPAPER_ASSET } from '../data/portfolioConfig';
import type { DesktopSettings } from '../types/desktop';

interface SettingsAppProps {
  settings: DesktopSettings;
  onUpdate: (patch: Partial<DesktopSettings>) => void;
}

export function SettingsApp({ settings, onUpdate }: SettingsAppProps) {
  return (
    <div className="h-full overflow-y-auto win-scroll bg-[#f8faf9] text-slate-900">
      <div className="max-w-xl mx-auto p-6 space-y-6">
        <div className="pb-4 border-b border-slate-200">
          <h1 className="text-xl font-bold tracking-tight text-slate-900">Personalize</h1>
          <p className="text-xs text-slate-600 mt-1">
            Adjust wallpaper legibility and desktop shortcut appearance.
          </p>
        </div>

        {/* Live Wallpaper Preview */}
        <div className="rounded-xl overflow-hidden border border-slate-200 relative aspect-[16/9] bg-[#0f1f18]">
          <img
            src={WALLPAPER_ASSET}
            alt="Forest stream desktop wallpaper preview"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div
            className="absolute inset-0 transition-opacity"
            style={{ backgroundColor: `rgba(8, 18, 13, ${settings.dimOverlay})` }}
          />
          <div className="absolute bottom-3 left-3 flex items-center gap-2 text-white text-xs font-medium drop-shadow">
            <Monitor className="w-4 h-4" />
            Forest Stream Wallpaper
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-2">
            <div className="flex items-center justify-between text-sm">
              <label htmlFor="dim-slider" className="font-medium text-slate-900">
                Wallpaper Contrast Overlay
              </label>
              <span className="text-xs font-mono tabular-nums text-slate-500">
                {Math.round(settings.dimOverlay * 100)}%
              </span>
            </div>
            <input
              id="dim-slider"
              type="range"
              min={0.05}
              max={0.5}
              step={0.01}
              value={settings.dimOverlay}
              onChange={(e) => onUpdate({ dimOverlay: Number(e.target.value) })}
              className="w-full accent-emerald-800 cursor-pointer"
            />
            <p className="text-xs text-slate-500">
              Adjusts the subtle dark scrim over the forest stream for icon readability.
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-4 flex items-center justify-between gap-4">
            <div>
              <div className="text-sm font-medium text-slate-900">Desktop Icon Size</div>
              <div className="text-xs text-slate-500">Choose standard or compact shortcut spacing.</div>
            </div>
            <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg border border-slate-200/80 shrink-0">
              {(['normal', 'compact'] as const).map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => onUpdate({ iconSize: size })}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium capitalize transition-colors ${
                    settings.iconSize === size
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-4 flex items-center justify-between gap-4">
            <div>
              <div className="text-sm font-medium text-slate-900">Show Desktop Icons</div>
              <div className="text-xs text-slate-500">
                Hide icons to enjoy an unobstructed view of the forest stream.
              </div>
            </div>
            <button
              type="button"
              onClick={() => onUpdate({ showDesktopIcons: !settings.showDesktopIcons })}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-medium border transition-colors shrink-0 ${
                settings.showDesktopIcons
                  ? 'bg-emerald-800 text-white border-emerald-800'
                  : 'bg-white text-slate-800 border-slate-300'
              }`}
            >
              {settings.showDesktopIcons ? 'Visible' : 'Hidden'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
