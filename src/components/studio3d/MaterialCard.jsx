import React from 'react';
import { Check, Sparkles } from 'lucide-react';

export const MaterialCard = ({
  material,
  isSelected,
  offset, // Distance from center card (-5 to +5)
  onClick,
  onMouseEnter,
  onMouseLeave
}) => {
  // Calculate 3D arc transformation
  const absOffset = Math.abs(offset);
  const isCenter = absOffset < 0.5;

  // Scale: center card is 1.15x, shrinking toward edges to 0.72x
  const scale = Math.max(0.72, 1.15 - absOffset * 0.12);

  // 3D rotation angle in degrees around Y axis to create spatial curve
  const rotateY = offset * -14;

  // X offset along curve
  const translateX = offset * 180;

  // Z depth: center card is closest (0px), edges push back (-260px)
  const translateZ = -Math.pow(absOffset, 1.5) * 45;

  // Opacity & Blur
  const opacity = Math.max(0.18, 1 - absOffset * 0.22);
  const blur = absOffset > 2 ? `${(absOffset - 2) * 2}px` : '0px';

  return (
    <div
      onClick={onClick}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-all duration-300 ease-out will-change-transform select-none"
      style={{
        transform: `translate3d(${translateX}px, calc(-50% + ${Math.sin(offset) * 12}px), ${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
        opacity: opacity,
        filter: blur !== '0px' ? `blur(${blur})` : 'none',
        zIndex: Math.round(50 - absOffset * 8)
      }}
    >
      {/* 22px Rounded Glass Card */}
      <div
        className={`w-[190px] sm:w-[220px] p-3.5 sm:p-4 rounded-[22px] transition-all duration-300 relative group overflow-hidden ${
          isSelected
            ? 'glass ring-2 ring-[#c6a574] shadow-[0_20px_50px_rgba(198,165,116,0.35)]'
            : 'glass hover:ring-1 hover:ring-white/40 shadow-[0_15px_35px_rgba(0,0,0,0.5)]'
        }`}
      >
        {/* Specular light sweep on glass card */}
        <div className="absolute inset-0 bg-gradient-to-tr from-white/10 via-transparent to-white/5 pointer-events-none" />

        {/* Selected badge */}
        <div className="flex items-center justify-between mb-2.5 relative z-10">
          <span className="text-[9px] font-black tracking-widest uppercase text-[#c6a574] px-2 py-0.5 rounded-full bg-[#c6a574]/15 border border-[#c6a574]/30">
            {material.tag}
          </span>
          {isSelected && (
            <span className="w-5 h-5 rounded-full bg-[#c6a574] text-[#101113] flex items-center justify-center shadow-md">
              <Check className="w-3 h-3 stroke-[3]" />
            </span>
          )}
        </div>

        {/* Realistic Material Texture Swatch Thumbnail */}
        <div
          className="w-full h-24 sm:h-28 rounded-[16px] mb-3 relative overflow-hidden shadow-inner border border-white/20 flex items-center justify-center"
          style={{ background: material.gradient }}
        >
          {/* Subtle noise/weave texture simulation */}
          <div className="absolute inset-0 opacity-45 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:4px_4px]" />
          
          {/* Centered classification badge */}
          <span className="relative z-10 text-[10px] font-bold text-white/90 bg-black/60 px-2.5 py-1 rounded-full backdrop-blur-md border border-white/10 text-center">
            {material.category}
          </span>
        </div>

        {/* Material Name & Classification */}
        <div className="relative z-10 text-left">
          <h4 className="text-sm font-extrabold text-[#f5f4f1] truncate tracking-tight">
            {material.name}
          </h4>
          <p className="text-[10px] text-white/60 line-clamp-1 mt-0.5">
            {material.desc}
          </p>
          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[10px]">
            <span className="text-white/40">Tier Addon</span>
            <span className="font-bold text-[#c6a574]">+${material.price}</span>
          </div>
        </div>

      </div>
    </div>
  );
};

