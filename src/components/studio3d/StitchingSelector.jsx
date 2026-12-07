import React from 'react';
import { Check } from 'lucide-react';
import { STITCHING_COLORS, STITCHING_PATTERNS } from '../../data/autoSkinData';

export const StitchingSelector = ({
  selectedPatternId,
  selectedColorHex,
  onSelectPattern,
  onSelectColor,
  onSetCursorState
}) => {
  const activePattern = STITCHING_PATTERNS.find((p) => p.id === selectedPatternId) || STITCHING_PATTERNS[2];
  const activeColor = STITCHING_COLORS.find(
    (c) => c.hex.toLowerCase() === selectedColorHex?.toLowerCase()
  ) || STITCHING_COLORS[0];

  return (
    <div className="space-y-4 select-none text-left">
      <div>
        <span className="text-[10px] font-black tracking-[0.18em] text-[#c6a574] uppercase block">
          STITCHING CUSTOMIZATION
        </span>
        <p className="text-[11px] text-white/60 mt-0.5">
          Artisan hand-stitched seams & quilted thread patterns
        </p>
      </div>

      {/* Realistic Close-up Stitching Visual Box */}
      <div
        className="w-full h-24 rounded-[18px] border border-white/20 p-3 relative overflow-hidden flex items-center justify-between shadow-inner"
        style={{
          background: 'linear-gradient(135deg, #2a221b 0%, #15110e 100%)'
        }}
      >
        {/* Dynamic thread rendering pattern */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-85">
          {activePattern.id === 'diamond' && (
            <div
              className="w-full h-full"
              style={{
                backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 18px, ${activeColor.hex} 18px, ${activeColor.hex} 20px), repeating-linear-gradient(-45deg, transparent, transparent 18px, ${activeColor.hex} 18px, ${activeColor.hex} 20px)`
              }}
            />
          )}
          {activePattern.id === 'double' && (
            <div className="flex gap-3 h-full items-center">
              <div className="w-[3px] h-full border-l-2 border-dashed" style={{ borderColor: activeColor.hex }} />
              <div className="w-[3px] h-full border-l-2 border-dashed" style={{ borderColor: activeColor.hex }} />
            </div>
          )}
          {activePattern.id === 'classic' && (
            <div className="w-[3px] h-full border-l-2 border-dashed" style={{ borderColor: activeColor.hex }} />
          )}
          {activePattern.id === 'cross' && (
            <div
              className="w-full h-full flex items-center justify-around text-lg font-bold"
              style={{ color: activeColor.hex }}
            >
              <span>✕</span>
              <span>✕</span>
              <span>✕</span>
              <span>✕</span>
            </div>
          )}
          {activePattern.id === 'sport' && (
            <div
              className="w-full h-full flex items-center justify-around text-xl font-bold"
              style={{ color: activeColor.hex }}
            >
              <span>〰️</span>
              <span>〰️</span>
              <span>〰️</span>
            </div>
          )}
        </div>

        {/* Info overlay */}
        <div className="relative z-10 glass-subtle px-3 py-1.5 rounded-xl border border-white/10">
          <span className="text-[9px] text-white/50 block">Pattern & Thread:</span>
          <span className="text-xs font-bold text-white flex items-center gap-1.5">
            <span
              className="w-2.5 h-2.5 rounded-full border border-white/40"
              style={{ backgroundColor: activeColor.hex }}
            />
            {activePattern.name} · {activeColor.name}
          </span>
        </div>
      </div>

      {/* Stitching Patterns */}
      <div className="space-y-1.5">
        <span className="text-[11px] font-semibold text-white/80 block">
          Embroidery Pattern:
        </span>
        <div className="grid grid-cols-1 gap-1.5">
          {STITCHING_PATTERNS.map((p) => {
            const isSelected = selectedPatternId === p.id;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => onSelectPattern(p.id)}
                onMouseEnter={() => onSetCursorState && onSetCursorState('CLICK')}
                onMouseLeave={() => onSetCursorState && onSetCursorState('CUSTOMIZE')}
                className={`p-2.5 rounded-xl border text-left transition-all flex items-center justify-between ${
                  isSelected
                    ? 'glass ring-1 ring-[#c6a574] text-white shadow-sm'
                    : 'glass-subtle text-white/70 hover:text-white hover:bg-white/10'
                }`}
              >
                <div>
                  <div className="text-xs font-bold">{p.name}</div>
                  <div className="text-[9.5px] text-white/50">{p.desc}</div>
                </div>
                {isSelected && <Check className="w-4 h-4 text-[#c6a574]" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* 10 Stitching Colors */}
      <div className="space-y-1.5">
        <span className="text-[11px] font-semibold text-white/80 block">
          Thread Color (10 Shades):
        </span>
        <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
          {STITCHING_COLORS.map((col) => {
            const isSelected = selectedColorHex?.toLowerCase() === col.hex.toLowerCase();
            return (
              <button
                key={col.name}
                type="button"
                onClick={() => onSelectColor(col.hex)}
                onMouseEnter={() => onSetCursorState && onSetCursorState('CLICK')}
                onMouseLeave={() => onSetCursorState && onSetCursorState('CUSTOMIZE')}
                title={col.name}
                className={`w-7 h-7 rounded-full flex-shrink-0 border transition-all flex items-center justify-center ${
                  isSelected
                    ? 'border-white scale-110 ring-2 ring-[#c6a574] shadow-[0_0_10px_rgba(198,165,116,0.6)]'
                    : 'border-white/20 hover:scale-105'
                }`}
                style={{ backgroundColor: col.hex }}
              >
                {isSelected && (
                  <Check
                    className={`w-3 h-3 stroke-[3] ${
                      col.hex === '#FFFFFF' || col.hex === '#FFF2D6' ? 'text-black' : 'text-white'
                    }`}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
