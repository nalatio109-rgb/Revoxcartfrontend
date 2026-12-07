import React from 'react';
import {
  Armchair,
  Gauge,
  DoorClosed,
  Disc,
  SunMedium,
  Grid,
  Sparkles
} from 'lucide-react';
import { CATEGORIES } from '../../data/configuratorData';

const iconMap = {
  Armchair: Armchair,
  Gauge: Gauge,
  DoorClosed: DoorClosed,
  Disc: Disc,
  SunMedium: SunMedium,
  Grid: Grid,
  Sparkles: Sparkles
};

export const TopCategoryBar = ({ activeCategory, onSelectCategory }) => {
  return (
    <div className="absolute top-4 sm:top-6 left-1/2 -translate-x-1/2 z-30 max-w-[94vw] sm:max-w-max">
      <div className="flex items-center gap-1.5 sm:gap-2 p-1.5 rounded-full bg-[rgba(25,25,28,0.72)] backdrop-blur-[24px] border border-white/15 shadow-[0_20px_60px_rgba(0,0,0,0.35)] overflow-x-auto no-scrollbar">
        {CATEGORIES.map((cat) => {
          const Icon = iconMap[cat.icon] || Sparkles;
          const isActive = activeCategory === cat.id;

          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => onSelectCategory(cat.id, cat.componentId)}
              className={`flex items-center gap-2 px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all duration-300 ${
                isActive
                  ? 'bg-white text-revox-dark shadow-md scale-100 ring-2 ring-revox-red/40'
                  : 'text-white/70 hover:text-white hover:bg-white/10 active:scale-95'
              }`}
            >
              <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-revox-red' : 'text-white/60'}`} />
              <span>{cat.label}</span>
              {isActive && (
                <span className="w-1.5 h-1.5 rounded-full bg-revox-red animate-pulse" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};

