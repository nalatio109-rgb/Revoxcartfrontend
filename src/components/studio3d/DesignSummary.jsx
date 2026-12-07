import React from 'react';
import { Bookmark, PhoneCall, Sparkles, ShieldCheck } from 'lucide-react';
import { MATERIALS, COLORS, STITCHING_PATTERNS } from '../../data/autoSkinData';

export const DesignSummary = ({
  configuration,
  onSaveDesign,
  onGetConsultation,
  onSetCursorState
}) => {
  const activeComponentKey = configuration.activeComponent || 'seats';
  const compConfig = configuration[activeComponentKey] || configuration.seats;

  const currentMat = MATERIALS.find((m) => m.id === compConfig.material) || MATERIALS[0];
  const currentCol = COLORS.find((c) => c.hex.toLowerCase() === compConfig.color?.toLowerCase()) || COLORS[9];
  const currentStitch = STITCHING_PATTERNS.find((s) => s.id === compConfig.stitchingPattern) || STITCHING_PATTERNS[2];

  // Dynamic price calculation
  let price = configuration.basePrice || 18500;
  price += currentMat.price || 0;
  if (compConfig.stitchingPattern === 'diamond') price += 850;
  if (configuration.dashboard?.finish === 'carbon-fiber') price += 1200;

  return (
    <div
      className="absolute bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 z-40 w-[95vw] max-w-3xl select-none"
      onMouseEnter={() => onSetCursorState && onSetCursorState('CLICK')}
      onMouseLeave={() => onSetCursorState && onSetCursorState('DRAG')}
    >
      <div className="p-3 sm:p-4 rounded-[24px] glass shadow-[0_20px_60px_rgba(0,0,0,0.65)] border border-white/15 text-white flex flex-col md:flex-row items-center justify-between gap-3.5">
        
        {/* Left: Selected Material Thumbnail & Specs */}
        <div className="flex items-center gap-3 w-full md:w-auto">
          {/* Swatch Thumbnail */}
          <div
            className="w-11 h-11 rounded-[16px] border border-white/30 shadow-md flex-shrink-0 relative overflow-hidden flex items-center justify-center"
            style={{
              backgroundColor: currentCol.hex,
              backgroundImage: currentMat.gradient
            }}
          >
            <div className="absolute inset-0 opacity-40 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:4px_4px]" />
            <Sparkles className="w-4 h-4 text-[#c6a574] relative z-10" />
          </div>

          <div className="min-w-0 text-left">
            <span className="text-[9px] font-black tracking-[0.16em] uppercase text-[#c6a574] block">
              AUTOSKIN CONFIGURATION
            </span>
            <div className="text-xs sm:text-sm font-black text-[#f5f4f1] truncate flex items-center gap-1.5">
              <span>{currentMat.name}</span>
              <span className="text-white/40">·</span>
              <span className="text-white/80">{currentCol.name}</span>
              <span className="text-white/40">·</span>
              <span className="text-[11px] text-[#c6a574] font-semibold">{currentStitch.name}</span>
            </div>
            <div className="text-[10px] text-white/50 flex items-center gap-1">
              <ShieldCheck className="w-3 h-3 text-green-400" />
              <span>Full Atelier Warranty · Bespoke Craftsmanship</span>
            </div>
          </div>
        </div>

        {/* Right: Estimated Price & Actions */}
        <div className="flex items-center justify-between md:justify-end gap-3 w-full md:w-auto border-t md:border-t-0 pt-2 md:pt-0 border-white/10">
          <div className="text-left md:text-right pr-2">
            <span className="text-[9px] uppercase tracking-wider text-white/40 block">
              ESTIMATED PACKAGE
            </span>
            <div className="text-base sm:text-lg font-black text-white tracking-tight">
              ${price.toLocaleString()} <span className="text-[10px] text-[#c6a574]">USD</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onSaveDesign}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-white glass hover:bg-white/15 transition-all active:scale-95"
            >
              <Bookmark className="w-3.5 h-3.5 text-[#c6a574]" />
              <span className="hidden sm:inline">SAVE DESIGN</span>
            </button>

            <button
              type="button"
              onClick={() => onGetConsultation(price)}
              className="flex items-center gap-1.5 px-4 sm:px-5 py-2 rounded-xl text-xs font-black text-[#101113] bg-[#c6a574] hover:bg-[#d8b786] shadow-[0_0_20px_rgba(198,165,116,0.6)] transition-all active:scale-95"
            >
              <PhoneCall className="w-3.5 h-3.5" />
              <span>GET CONSULTATION</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
