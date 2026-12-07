import React from 'react';
import { Sparkles, Lightbulb, Check } from 'lucide-react';
import {
  DASHBOARD_FINISHES,
  SEAT_PATTERNS,
  AMBIENT_LIGHTS
} from '../../data/autoSkinData';

export const MaterialDetailPanel = ({
  dashboardFinish,
  seatPattern,
  ambientLight,
  onSelectFinish,
  onSelectSeatPattern,
  onSelectAmbient,
  onSetCursorState
}) => {
  return (
    <div className="space-y-4 select-none text-left">
      <div>
        <span className="text-[10px] font-black tracking-[0.18em] text-[#c6a574] uppercase block">
          MATERIAL DETAIL CUSTOMIZATION
        </span>
        <p className="text-[11px] text-white/60 mt-0.5">
          Fascia finishes, seat surface treatments and spatial ambient lighting
        </p>
      </div>

      {/* 1. Dashboard Finishes */}
      <div className="space-y-1.5">
        <span className="text-[11px] font-semibold text-white/80 block">
          Dashboard & Console Fascia:
        </span>
        <div className="grid grid-cols-2 gap-1.5">
          {DASHBOARD_FINISHES.map((f) => {
            const isSelected = dashboardFinish === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => onSelectFinish(f.id)}
                onMouseEnter={() => onSetCursorState && onSetCursorState('CLICK')}
                onMouseLeave={() => onSetCursorState && onSetCursorState('CUSTOMIZE')}
                className={`p-2 rounded-xl border text-left flex items-center gap-2 transition-all ${
                  isSelected
                    ? 'glass ring-1 ring-[#c6a574] text-white'
                    : 'glass-subtle text-white/70 hover:text-white'
                }`}
              >
                <div
                  className="w-4 h-4 rounded-full border border-white/30 flex-shrink-0"
                  style={{ backgroundColor: f.hex }}
                />
                <span className="text-[11px] font-medium truncate">{f.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Seat Surface Treatments */}
      <div className="space-y-1.5">
        <span className="text-[11px] font-semibold text-white/80 block">
          Seat Surface Treatment:
        </span>
        <div className="grid grid-cols-1 gap-1.5">
          {SEAT_PATTERNS.map((pat) => {
            const isSelected = seatPattern === pat;
            return (
              <button
                key={pat}
                type="button"
                onClick={() => onSelectSeatPattern(pat)}
                onMouseEnter={() => onSetCursorState && onSetCursorState('CLICK')}
                onMouseLeave={() => onSetCursorState && onSetCursorState('CUSTOMIZE')}
                className={`p-2 px-3 rounded-xl border text-left flex items-center justify-between transition-all ${
                  isSelected
                    ? 'glass ring-1 ring-[#c6a574] text-white'
                    : 'glass-subtle text-white/70 hover:text-white'
                }`}
              >
                <span className="text-[11px] font-medium">{pat}</span>
                {isSelected && <Check className="w-3.5 h-3.5 text-[#c6a574]" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. Ambient Lighting Colors */}
      <div className="space-y-1.5">
        <div className="flex items-center gap-1.5">
          <Lightbulb className="w-3.5 h-3.5 text-[#c6a574]" />
          <span className="text-[11px] font-semibold text-white/80">
            Ambient Light Color (Spatial Glow):
          </span>
        </div>
        <div className="grid grid-cols-3 gap-1.5">
          {AMBIENT_LIGHTS.map((light) => {
            const isSelected = ambientLight === light.id;
            return (
              <button
                key={light.id}
                type="button"
                onClick={() => onSelectAmbient(light.id)}
                onMouseEnter={() => onSetCursorState && onSetCursorState('CLICK')}
                onMouseLeave={() => onSetCursorState && onSetCursorState('CUSTOMIZE')}
                className={`p-2 rounded-xl border flex items-center gap-1.5 transition-all ${
                  isSelected
                    ? 'glass ring-1 ring-[#c6a574] shadow-[0_0_12px_rgba(198,165,116,0.3)]'
                    : 'glass-subtle hover:bg-white/10'
                }`}
              >
                <div
                  className="w-3 h-3 rounded-full flex-shrink-0 shadow-[0_0_6px_currentColor]"
                  style={{ backgroundColor: light.hex, color: light.glow }}
                />
                <span className="text-[10px] font-medium text-white truncate">
                  {light.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

