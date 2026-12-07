import React from 'react';
import {
  Armchair,
  Gauge,
  DoorClosed,
  Disc,
  Layers,
  SunMedium,
  Grid
} from 'lucide-react';
import { COMPONENTS } from '../../data/autoSkinData';

const iconMap = {
  Armchair: Armchair,
  Gauge: Gauge,
  DoorClosed: DoorClosed,
  Disc: Disc,
  Layers: Layers,
  SunMedium: SunMedium,
  Grid: Grid
};

export const ComponentSelector = ({
  activeComponentId,
  onSelectComponent,
  onSetCursorState
}) => {
  return (
    <div className="absolute top-20 sm:top-24 left-1/2 -translate-x-1/2 z-30 max-w-[94vw] sm:max-w-max select-none">
      <div className="flex items-center gap-1.5 sm:gap-2 p-1.5 rounded-full glass shadow-[0_20px_50px_rgba(0,0,0,0.45)] overflow-x-auto no-scrollbar">
        {COMPONENTS.map((comp) => {
          const Icon = iconMap[comp.icon] || Armchair;
          const isActive = activeComponentId === comp.id;

          return (
            <button
              key={comp.id}
              type="button"
              onClick={() => onSelectComponent(comp.id)}
              onMouseEnter={() => onSetCursorState && onSetCursorState('CLICK')}
              onMouseLeave={() => onSetCursorState && onSetCursorState('CUSTOMIZE')}
              className={`flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all duration-300 ${
                isActive
                  ? 'bg-white text-[#101113] shadow-md scale-100 ring-2 ring-[#c6a574]/60 font-bold'
                  : 'text-white/70 hover:text-white hover:bg-white/10 active:scale-95'
              }`}
            >
              <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-[#c6a574]' : 'text-white/60'}`} />
              <span>{comp.name}</span>
              {isActive && (
                <span className="w-1.5 h-1.5 rounded-full bg-[#c6a574] animate-pulse" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};

