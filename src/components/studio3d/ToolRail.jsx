import React from 'react';
import {
  Rotate3d,
  Focus,
  SplitSquareVertical,
  RotateCcw
} from 'lucide-react';

export const ToolRail = ({
  viewMode, // 'rotate' | 'focus'
  onSetViewMode,
  onOpenCompare,
  onResetView,
  onSetCursorState
}) => {
  const tools = [
    {
      id: 'rotate',
      name: 'Rotate View',
      desc: 'Free 360° orbit inspection',
      icon: Rotate3d,
      active: viewMode === 'rotate',
      action: () => onSetViewMode('rotate')
    },
    {
      id: 'focus',
      name: 'Focus Component',
      desc: 'Cinematic close-up on active part',
      icon: Focus,
      active: viewMode === 'focus',
      action: () => onSetViewMode('focus')
    },
    {
      id: 'compare',
      name: 'Compare',
      desc: 'Side-by-side OEM vs Custom',
      icon: SplitSquareVertical,
      active: false,
      action: onOpenCompare
    },
    {
      id: 'reset',
      name: 'Reset View',
      desc: 'Return to default 3/4 angle',
      icon: RotateCcw,
      active: false,
      action: onResetView
    }
  ];

  return (
    <div
      className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-30 flex flex-col gap-3 p-2 rounded-full glass shadow-[0_20px_50px_rgba(0,0,0,0.5)] select-none"
      onMouseEnter={() => onSetCursorState && onSetCursorState('CLICK')}
      onMouseLeave={() => onSetCursorState && onSetCursorState('DRAG')}
    >
      {tools.map((t) => {
        const Icon = t.icon;
        return (
          <button
            key={t.id}
            type="button"
            onClick={t.action}
            title={`${t.name} — ${t.desc}`}
            className={`w-11 h-11 rounded-full flex items-center justify-center transition-all duration-300 relative group ${
              t.active
                ? 'bg-white text-[#101113] shadow-lg scale-105 ring-2 ring-[#c6a574]'
                : 'text-white/70 hover:text-white hover:bg-white/15 active:scale-95'
            }`}
          >
            <Icon className="w-5 h-5" />

            {/* Micro Hover Tooltip */}
            <div className="absolute left-14 px-3 py-1.5 rounded-xl glass text-white text-xs font-semibold whitespace-nowrap opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity border border-white/10 shadow-xl hidden sm:block text-left">
              <span className="font-bold text-[#c6a574]">{t.name}</span>
              <span className="text-white/50 block text-[9.5px]">{t.desc}</span>
            </div>
          </button>
        );
      })}
    </div>
  );
};
