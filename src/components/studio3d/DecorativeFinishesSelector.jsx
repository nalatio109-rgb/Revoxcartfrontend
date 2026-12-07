import React from 'react';
import { Check, Sparkles, Lightbulb } from 'lucide-react';
import {
  DASHBOARD_FINISHES,
  DECORATIVE_ACCENTS,
  AMBIENT_LIGHTING_COLORS,
  STEERING_MATERIALS
} from '../../data/configuratorData';

export const DecorativeFinishesSelector = ({
  selectedFinishId,
  selectedAccentId,
  selectedAmbientId,
  selectedSteeringMaterialId,
  onSelectFinish,
  onSelectAccent,
  onSelectAmbient,
  onSelectSteeringMaterial
}) => {
  return (
    <div className="space-y-5">
      <div>
        <span className="text-[11px] font-bold tracking-wider text-revox-red uppercase">
          CHI TIẾT HOÀN THIỆN
        </span>
        <p className="text-xs text-white/60">
          Ốp trang trí táp-lô, kim loại satin & đèn viền nội thất Ambient Light
        </p>
      </div>

      {/* 1. Dashboard & Console Finishes */}
      <div>
        <span className="text-[11px] font-semibold text-white/80 block mb-2">
          Vật liệu ốp táp-lô & bệ điều khiển:
        </span>
        <div className="grid grid-cols-2 gap-2">
          {DASHBOARD_FINISHES.map((finish) => {
            const isSelected = selectedFinishId === finish.id;
            return (
              <button
                key={finish.id}
                type="button"
                onClick={() => onSelectFinish(finish.id)}
                className={`p-2.5 rounded-xl border text-left transition-all flex items-center gap-2.5 ${
                  isSelected
                    ? 'bg-white/15 border-white ring-1 ring-white/60 text-white shadow-sm'
                    : 'bg-white/5 border-white/10 text-white/70 hover:bg-white/10 hover:text-white'
                }`}
              >
                <div
                  className="w-5 h-5 rounded-lg border border-white/30 flex-shrink-0"
                  style={{
                    backgroundColor: finish.hex,
                    backgroundImage: finish.type === 'carbon' ? 'repeating-linear-gradient(45deg, #000, #000 2px, #333 2px, #333 4px)' : undefined
                  }}
                />
                <div className="min-w-0">
                  <div className="text-xs font-bold truncate">{finish.name}</div>
                  <div className="text-[9px] text-white/50 truncate">{finish.desc}</div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Metallic Accent Finishes */}
      <div>
        <span className="text-[11px] font-semibold text-white/80 block mb-2">
          Chi tiết kim loại trang trí (Viền & Cửa gió):
        </span>
        <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
          {DECORATIVE_ACCENTS.map((accent) => {
            const isSelected = selectedAccentId === accent.id;
            return (
              <button
                key={accent.id}
                type="button"
                onClick={() => onSelectAccent(accent.id)}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs font-medium whitespace-nowrap transition-all ${
                  isSelected
                    ? 'bg-white/20 border-white text-white font-bold shadow-sm'
                    : 'bg-white/5 border-white/10 text-white/70 hover:bg-white/10 hover:text-white'
                }`}
              >
                <div
                  className="w-3.5 h-3.5 rounded-full border border-white/40"
                  style={{ backgroundColor: accent.hex }}
                />
                <span>{accent.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. Ambient Lighting Colors */}
      <div>
        <div className="flex items-center gap-1.5 mb-2">
          <Lightbulb className="w-3.5 h-3.5 text-amber-400" />
          <span className="text-[11px] font-semibold text-white/80">
            Màu đèn viền nội thất (Ambient Light 64 màu):
          </span>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {AMBIENT_LIGHTING_COLORS.map((light) => {
            const isSelected = selectedAmbientId === light.id;
            return (
              <button
                key={light.id}
                type="button"
                onClick={() => onSelectAmbient(light.id)}
                className={`p-2 rounded-xl border transition-all flex items-center gap-2 ${
                  isSelected
                    ? 'bg-white/15 border-white ring-1 ring-white/60 shadow-[0_0_15px_rgba(255,255,255,0.2)]'
                    : 'bg-white/5 border-white/10 hover:bg-white/10'
                }`}
              >
                <div
                  className="w-4 h-4 rounded-full flex-shrink-0 shadow-[0_0_8px_currentColor]"
                  style={{ backgroundColor: light.hex, color: light.glow }}
                />
                <span className="text-xs font-medium text-white truncate">
                  {light.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 4. Steering Wheel Option */}
      <div>
        <span className="text-[11px] font-semibold text-white/80 block mb-2">
          Chất liệu bọc vành vô lăng:
        </span>
        <div className="grid grid-cols-2 gap-2">
          {STEERING_MATERIALS.map((sm) => {
            const isSelected = selectedSteeringMaterialId === sm.id;
            return (
              <button
                key={sm.id}
                type="button"
                onClick={() => onSelectSteeringMaterial(sm.id)}
                className={`p-2.5 rounded-xl border text-left transition-all ${
                  isSelected
                    ? 'bg-white/15 border-white text-white font-bold'
                    : 'bg-white/5 border-white/10 text-white/70 hover:bg-white/10'
                }`}
              >
                <div className="text-xs">{sm.name}</div>
                <div className="text-[9px] text-white/50">{sm.desc}</div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

