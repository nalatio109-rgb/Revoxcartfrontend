import React from 'react';
import { Sparkles, Check, ChevronRight } from 'lucide-react';
import { MATERIALS } from '../../data/configuratorData';

export const MaterialSelector = ({ selectedMaterialId, onSelectMaterial }) => {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <div>
          <span className="text-[11px] font-bold tracking-wider text-revox-red uppercase">
            CHỌN CHẤT LIỆU
          </span>
          <p className="text-xs text-white/60">
            Công nghệ vật liệu cao cấp & bề mặt da chính hãng
          </p>
        </div>
      </div>

      {/* Horizontal scrolling gallery of material cards */}
      <div className="flex gap-3 overflow-x-auto pb-2 pt-1 no-scrollbar scroll-smooth">
        {MATERIALS.map((mat) => {
          const isSelected = selectedMaterialId === mat.id;

          return (
            <div
              key={mat.id}
              onClick={() => onSelectMaterial(mat.id)}
              className={`flex-shrink-0 w-64 p-3.5 rounded-2xl border cursor-pointer transition-all duration-300 relative group ${
                isSelected
                  ? 'bg-white/15 border-white shadow-[0_12px_30px_rgba(0,0,0,0.5)] ring-2 ring-white/70 -translate-y-1'
                  : 'bg-white/5 border-white/10 hover:border-white/25 hover:bg-white/10 hover:-translate-y-0.5'
              }`}
            >
              {/* Header Badge */}
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-revox-red bg-revox-red/15 px-2 py-0.5 rounded-full border border-revox-red/30">
                  {mat.tag}
                </span>
                {isSelected && (
                  <span className="w-5 h-5 rounded-full bg-white text-revox-dark flex items-center justify-center">
                    <Check className="w-3 h-3 stroke-[3]" />
                  </span>
                )}
              </div>

              {/* Texture Graphic Thumbnail */}
              <div
                className="w-full h-20 rounded-xl mb-3 overflow-hidden relative border border-white/15 flex items-center justify-center shadow-inner"
                style={{
                  background: mat.id === 'alcantara'
                    ? 'radial-gradient(circle, #383a42 0%, #1e2025 100%)'
                    : mat.id === 'leather-fabric'
                    ? 'linear-gradient(135deg, #2b2d34 50%, #17181c 50%)'
                    : 'radial-gradient(circle at 30% 30%, #4a3e36 0%, #221c18 100%)'
                }}
              >
                {/* Texture noise preview */}
                <div className="absolute inset-0 opacity-40 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:5px_5px]" />
                <span className="relative z-10 text-[11px] font-bold text-white/80 bg-black/50 px-2.5 py-1 rounded-full backdrop-blur-sm border border-white/10">
                  {mat.category}
                </span>
              </div>

              {/* Name & Desc */}
              <h5 className="text-sm font-bold text-white flex items-center justify-between">
                <span>{mat.name}</span>
                {mat.badge && (
                  <span className="text-[10px] text-amber-400 font-semibold">
                    {mat.badge}
                  </span>
                )}
              </h5>

              <p className="text-[11px] text-white/70 line-clamp-2 mt-1 leading-relaxed">
                {mat.desc}
              </p>

              <div className="mt-2.5 pt-2 border-t border-white/10 flex items-center justify-between text-[11px]">
                <span className="text-white/50">Phụ phí chất liệu:</span>
                <span className="font-bold text-white">
                  +{mat.priceAddition.toLocaleString('vi-VN')}đ
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

