import React, { useState } from 'react';
import { Check } from 'lucide-react';
import { LEATHER_COLORS, COLOR_FAMILIES } from '../../data/configuratorData';

export const LeatherColorPicker = ({ selectedColorHex, onSelectColor }) => {
  const [activeFamily, setActiveFamily] = useState('Tất cả');

  const filteredColors = activeFamily === 'Tất cả'
    ? LEATHER_COLORS
    : LEATHER_COLORS.filter((c) => c.family === activeFamily);

  const activeColorObj = LEATHER_COLORS.find((c) => c.hex.toLowerCase() === selectedColorHex?.toLowerCase()) || LEATHER_COLORS[10];

  return (
    <div className="space-y-4">
      {/* Header with active name & finish */}
      <div className="flex items-center justify-between">
        <div>
          <span className="text-[11px] font-bold tracking-wider text-revox-red uppercase">
            CHỌN MÀU DA
          </span>
          <h4 className="text-sm font-bold text-white flex items-center gap-2">
            <span>{activeColorObj.name}</span>
            <span className="text-[10px] font-normal text-white/50 px-2 py-0.5 rounded-full bg-white/10">
              {activeColorObj.finish}
            </span>
          </h4>
        </div>
        <div className="w-6 h-6 rounded-full border border-white/30 shadow-inner" style={{ backgroundColor: activeColorObj.hex }} />
      </div>

      {/* Color Family Filter Chips */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
        {COLOR_FAMILIES.map((fam) => (
          <button
            key={fam}
            type="button"
            onClick={() => setActiveFamily(fam)}
            className={`px-2.5 py-1 rounded-full text-[11px] font-medium whitespace-nowrap transition-all ${
              activeFamily === fam
                ? 'bg-white text-revox-dark font-bold shadow-sm'
                : 'text-white/60 bg-white/5 hover:bg-white/10 hover:text-white'
            }`}
          >
            {fam}
          </button>
        ))}
      </div>

      {/* Swatches Grid (4 columns) */}
      <div className="grid grid-cols-4 gap-2.5 sm:gap-3 pt-1">
        {filteredColors.map((col) => {
          const isSelected = selectedColorHex?.toLowerCase() === col.hex.toLowerCase();

          return (
            <button
              key={col.id}
              type="button"
              onClick={() => onSelectColor(col.hex)}
              title={`${col.name} (${col.finish})`}
              className={`group relative flex flex-col items-center p-2 rounded-xl border transition-all duration-300 ${
                isSelected
                  ? 'border-white bg-white/15 scale-[1.08] shadow-[0_0_18px_rgba(255,255,255,0.35)] ring-2 ring-white/80'
                  : 'border-white/10 bg-white/5 hover:border-white/30 hover:bg-white/10 hover:scale-105'
              }`}
            >
              {/* Circular leather sample with realistic grain texture */}
              <div
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-full relative shadow-md overflow-hidden flex items-center justify-center border border-white/20 transition-transform"
                style={{
                  backgroundColor: col.hex,
                  backgroundImage: `radial-gradient(circle at 35% 35%, rgba(255,255,255,0.22) 0%, rgba(0,0,0,0.35) 100%)`
                }}
              >
                {/* Subtle leather grain overlay */}
                <div className="absolute inset-0 opacity-25 bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:4px_4px]" />

                {isSelected && (
                  <div className="w-5 h-5 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center text-white">
                    <Check className="w-3 h-3 stroke-[3]" />
                  </div>
                )}
              </div>

              {/* Color name label */}
              <span className={`text-[10px] mt-1.5 text-center font-medium truncate max-w-[64px] ${
                isSelected ? 'text-white font-bold' : 'text-white/70 group-hover:text-white'
              }`}>
                {col.name}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

