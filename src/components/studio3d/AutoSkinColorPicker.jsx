import React, { useState } from 'react';
import { Check } from 'lucide-react';
import { COLORS, COLOR_FILTERS } from '../../data/autoSkinData';

export const AutoSkinColorPicker = ({
  selectedColorHex,
  onSelectColor,
  onSetCursorState
}) => {
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredColors = activeFilter === 'All'
    ? COLORS
    : COLORS.filter((c) => c.family === activeFilter);

  const activeColorObj = COLORS.find(
    (c) => c.hex.toLowerCase() === selectedColorHex?.toLowerCase()
  ) || COLORS[0];

  return (
    <div className="space-y-3.5 select-none text-left">
      {/* Title & Selected Color Label */}
      <div className="flex items-center justify-between">
        <div>
          <span className="text-[10px] font-black tracking-[0.18em] text-[#c6a574] uppercase block">
            CHOOSE YOUR COLOR
          </span>
          <h4 className="text-sm font-bold text-[#f5f4f1] flex items-center gap-2 mt-0.5">
            <span>{activeColorObj.name}</span>
            <span className="text-[9px] font-semibold text-white/50 px-2 py-0.5 rounded-full bg-white/10 uppercase tracking-wider">
              {activeColorObj.family}
            </span>
          </h4>
        </div>

        {/* Active swatch sample preview */}
        <div
          className="w-7 h-7 rounded-full border border-white/40 shadow-[0_0_12px_rgba(198,165,116,0.35)]"
          style={{ backgroundColor: activeColorObj.hex }}
        />
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
        {COLOR_FILTERS.map((filter) => {
          const isActive = activeFilter === filter;
          return (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              onMouseEnter={() => onSetCursorState && onSetCursorState('CLICK')}
              onMouseLeave={() => onSetCursorState && onSetCursorState('CUSTOMIZE')}
              className={`px-2.5 py-1 rounded-full text-[11px] font-medium whitespace-nowrap transition-all ${
                isActive
                  ? 'bg-white text-[#101113] font-bold shadow-md'
                  : 'text-white/60 bg-white/5 hover:bg-white/10 hover:text-white'
              }`}
            >
              {filter}
            </button>
          );
        })}
      </div>

      {/* 4 Columns Swatches Grid */}
      <div className="grid grid-cols-4 gap-2.5 pt-1">
        {filteredColors.map((col) => {
          const isSelected = selectedColorHex?.toLowerCase() === col.hex.toLowerCase();

          return (
            <button
              key={col.hex}
              type="button"
              onClick={() => onSelectColor(col.hex)}
              onMouseEnter={() => onSetCursorState && onSetCursorState('CLICK')}
              onMouseLeave={() => onSetCursorState && onSetCursorState('CUSTOMIZE')}
              className={`group flex flex-col items-center p-1.5 rounded-xl transition-all duration-200 ${
                isSelected ? 'scale-105' : 'hover:scale-[1.12]'
              }`}
            >
              {/* Circular leather swatch with subtle texture */}
              <div
                className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full relative shadow-lg flex items-center justify-center transition-all ${
                  isSelected
                    ? 'ring-2 ring-[#c6a574] shadow-[0_0_15px_rgba(198,165,116,0.8)] border border-white'
                    : 'border border-white/20 group-hover:border-white/50'
                }`}
                style={{
                  backgroundColor: col.hex,
                  backgroundImage: 'radial-gradient(circle at 35% 35%, rgba(255,255,255,0.22) 0%, rgba(0,0,0,0.4) 100%)'
                }}
              >
                {/* Leather micro grain */}
                <div className="absolute inset-0 opacity-25 bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:4px_4px] rounded-full" />

                {isSelected && (
                  <Check className="w-3.5 h-3.5 text-white stroke-[3] drop-shadow-md relative z-10" />
                )}
              </div>

              {/* Color Name Label */}
              <span
                className={`text-[9.5px] mt-1 text-center truncate max-w-[62px] leading-tight transition-colors ${
                  isSelected ? 'text-[#c6a574] font-bold' : 'text-white/70 group-hover:text-white'
                }`}
              >
                {col.name}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

