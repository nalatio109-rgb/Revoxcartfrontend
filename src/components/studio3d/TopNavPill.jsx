import React from 'react';
import { Sparkles, Palette, Layers, Sliders, Scissors } from 'lucide-react';

export const TopNavPill = ({
  activeTab,
  onSelectTab,
  onSetCursorState
}) => {
  const tabs = [
    { id: 'INTERIOR', label: 'INTERIOR', icon: Sparkles },
    { id: 'MATERIALS', label: 'MATERIALS', icon: Layers },
    { id: 'COLORS', label: 'COLORS', icon: Palette },
    { id: 'STITCHING', label: 'STITCHING', icon: Scissors },
    { id: 'DETAILS', label: 'DETAILS', icon: Sliders }
  ];

  return (
    <header className="absolute top-4 sm:top-6 left-1/2 -translate-x-1/2 z-40 select-none">
      <nav className="flex items-center gap-1 p-1.5 rounded-full glass shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-white/15">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          const Icon = tab.icon;

          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onSelectTab(tab.id)}
              onMouseEnter={() => onSetCursorState && onSetCursorState('CLICK')}
              onMouseLeave={() => onSetCursorState && onSetCursorState('DRAG')}
              className={`relative px-4 sm:px-5 py-2 rounded-full text-xs font-black tracking-wider transition-all duration-300 flex items-center gap-2 ${
                isActive
                  ? 'text-[#101113] shadow-md'
                  : 'text-white/70 hover:text-white hover:bg-white/5 active:scale-95'
              }`}
            >
              {/* Sliding white translucent pill background */}
              {isActive && (
                <span className="absolute inset-0 rounded-full bg-white shadow-lg transition-all duration-300 -z-10" />
              )}
              <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-[#c6a574]' : 'text-white/60'}`} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </nav>
    </header>
  );
};

