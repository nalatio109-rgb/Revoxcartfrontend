import React, { useState } from 'react';
import {
  X,
  RotateCcw,
  Check,
  Palette,
  Layers,
  Scissors,
  Sliders,
  ChevronRight
} from 'lucide-react';
import { AutoSkinColorPicker } from './AutoSkinColorPicker';
import { StitchingSelector } from './StitchingSelector';
import { MaterialDetailPanel } from './MaterialDetailPanel';
import { COMPONENTS, MATERIALS } from '../../data/autoSkinData';

export const CustomizationPanel = ({
  activeComponentId,
  configuration,
  activeTab,
  onUpdateComponent,
  onResetComponent,
  isCollapsed,
  onToggleCollapse,
  onSetCursorState
}) => {
  const [internalTab, setInternalTab] = useState('COLORS');

  const currentComp = COMPONENTS.find((c) => c.id === activeComponentId) || COMPONENTS[0];
  const compConfig = configuration[currentComp.id] || configuration.seats;

  // Determine which sub-view to display based on activeTab or internalTab
  const currentView = activeTab === 'INTERIOR' ? internalTab : activeTab;

  if (isCollapsed) {
    return (
      <div className="absolute right-4 sm:right-6 top-24 z-30 select-none">
        <button
          type="button"
          onClick={onToggleCollapse}
          onMouseEnter={() => onSetCursorState && onSetCursorState('CLICK')}
          onMouseLeave={() => onSetCursorState && onSetCursorState('DRAG')}
          className="flex items-center gap-2 px-4 py-2.5 rounded-full glass shadow-2xl hover:bg-white/20 transition-all text-xs font-bold text-white"
        >
          <Sliders className="w-4 h-4 text-[#c6a574]" />
          <span>Config Panel</span>
        </button>
      </div>
    );
  }

  return (
    <aside
      className="absolute right-3 sm:right-6 top-24 z-30 w-[92vw] sm:w-[300px] max-h-[72vh] flex flex-col rounded-[24px] bg-[rgba(20,20,23,0.76)] backdrop-blur-[24px] border border-white/[0.14] shadow-[0_20px_50px_rgba(0,0,0,0.55)] text-white overflow-hidden transition-all duration-300 select-none"
      onMouseEnter={() => onSetCursorState && onSetCursorState('CUSTOMIZE')}
      onMouseLeave={() => onSetCursorState && onSetCursorState('DRAG')}
    >
      {/* 1. Header */}
      <div className="p-3.5 sm:p-4 border-b border-white/10 flex items-center justify-between bg-gradient-to-b from-white/10 to-transparent flex-shrink-0">
        <div>
          <span className="text-[9px] font-black tracking-[0.16em] uppercase text-[#c6a574] block">
            CUSTOMIZING COMPONENT
          </span>
          <h3 className="text-sm font-extrabold text-white mt-0.5">
            {currentComp.name}
          </h3>
          <p className="text-[10px] text-white/50 truncate max-w-[200px]">
            {currentComp.desc}
          </p>
        </div>

        <button
          type="button"
          onClick={onToggleCollapse}
          onMouseEnter={() => onSetCursorState && onSetCursorState('CLICK')}
          onMouseLeave={() => onSetCursorState && onSetCursorState('CUSTOMIZE')}
          className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white/70 hover:text-white transition-colors"
          title="Collapse panel"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* 2. Micro Navigation Chips (Colors, Materials, Stitching, Details) */}
      <div className="flex border-b border-white/10 p-1.5 bg-black/20 flex-shrink-0 gap-1 overflow-x-auto no-scrollbar">
        {[
          { id: 'COLORS', label: 'Color', icon: Palette },
          { id: 'MATERIALS', label: 'Material', icon: Layers },
          { id: 'STITCHING', label: 'Stitch', icon: Scissors },
          { id: 'DETAILS', label: 'Details', icon: Sliders }
        ].map((t) => {
          const isAct = currentView === t.id;
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setInternalTab(t.id)}
              onMouseEnter={() => onSetCursorState && onSetCursorState('CLICK')}
              onMouseLeave={() => onSetCursorState && onSetCursorState('CUSTOMIZE')}
              className={`flex-1 flex items-center justify-center gap-1 py-1.5 px-2 rounded-lg text-[10px] font-bold tracking-wider transition-all whitespace-nowrap ${
                isAct
                  ? 'bg-white text-[#101113] shadow-sm'
                  : 'text-white/60 hover:text-white hover:bg-white/5'
              }`}
            >
              <Icon className={`w-3 h-3 ${isAct ? 'text-[#c6a574]' : ''}`} />
              <span>{t.label}</span>
            </button>
          );
        })}
      </div>

      {/* 3. Independent Scrollable Content Area */}
      <div
        className="flex-1 overflow-y-auto p-3.5 sm:p-4 space-y-4 no-scrollbar"
        onWheel={(e) => e.stopPropagation()} // Do not zoom 3D scene while scrolling panel
      >
        {currentView === 'COLORS' && (
          <AutoSkinColorPicker
            selectedColorHex={compConfig.color}
            onSelectColor={(hex) => onUpdateComponent(currentComp.id, { color: hex })}
            onSetCursorState={onSetCursorState}
          />
        )}

        {currentView === 'MATERIALS' && (
          <div className="space-y-2">
            <span className="text-[10px] font-black tracking-[0.18em] text-[#c6a574] uppercase block">
              SELECT MATERIAL
            </span>
            <div className="grid grid-cols-1 gap-1.5">
              {MATERIALS.map((m) => {
                const isSel = compConfig.material === m.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => onUpdateComponent(currentComp.id, { material: m.id })}
                    onMouseEnter={() => onSetCursorState && onSetCursorState('SELECT MATERIAL')}
                    onMouseLeave={() => onSetCursorState && onSetCursorState('CUSTOMIZE')}
                    className={`p-2.5 rounded-xl border text-left flex items-center justify-between transition-all ${
                      isSel
                        ? 'glass ring-1 ring-[#c6a574] text-white shadow-sm'
                        : 'glass-subtle text-white/70 hover:text-white'
                    }`}
                  >
                    <div>
                      <div className="text-xs font-bold">{m.name}</div>
                      <div className="text-[9.5px] text-white/50">{m.category}</div>
                    </div>
                    {isSel && <Check className="w-3.5 h-3.5 text-[#c6a574]" />}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {currentView === 'STITCHING' && (
          <StitchingSelector
            selectedPatternId={compConfig.stitchingPattern}
            selectedColorHex={compConfig.stitchingColor}
            onSelectPattern={(patternId) => onUpdateComponent(currentComp.id, { stitchingPattern: patternId })}
            onSelectColor={(colorHex) => onUpdateComponent(currentComp.id, { stitchingColor: colorHex })}
            onSetCursorState={onSetCursorState}
          />
        )}

        {currentView === 'DETAILS' && (
          <MaterialDetailPanel
            dashboardFinish={configuration.dashboard?.finish}
            seatPattern={compConfig.seatPattern}
            ambientLight={configuration.ambientLighting}
            onSelectFinish={(fId) => onUpdateComponent('dashboard', { finish: fId })}
            onSelectSeatPattern={(pat) => onUpdateComponent(currentComp.id, { seatPattern: pat })}
            onSelectAmbient={(ambId) => onUpdateComponent('ambientLighting', ambId)}
            onSetCursorState={onSetCursorState}
          />
        )}
      </div>

      {/* 4. Footer */}
      <div className="p-3 border-t border-white/10 bg-black/40 flex items-center justify-between flex-shrink-0">
        <button
          type="button"
          onClick={() => onResetComponent(currentComp.id)}
          onMouseEnter={() => onSetCursorState && onSetCursorState('CLICK')}
          onMouseLeave={() => onSetCursorState && onSetCursorState('CUSTOMIZE')}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[10px] font-bold text-white/70 hover:text-white glass-subtle transition-all"
        >
          <RotateCcw className="w-3 h-3" />
          <span>Reset</span>
        </button>

        <span className="text-[10px] font-bold text-[#c6a574]">
          AutoSkin Studio v2.4
        </span>
      </div>
    </aside>
  );
};
