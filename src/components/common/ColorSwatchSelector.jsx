import React, { useState } from 'react';
import { Check, Sparkles, Palette, ChevronRight } from 'lucide-react';
import { MixedColorsModal } from './MixedColorsModal';

const basicColorSwatches = [
  { code: 'RV-2201P', name: 'Trắng', hex: '#F2F4F7', isDark: false },
  { code: 'RV-2202P', name: 'Đen', hex: '#1D1F22', isDark: true },
  { code: 'RV-2203P', name: 'Vàng', hex: '#FBC00D', isDark: false },
  { code: 'RV-2212P', name: 'Cam', hex: '#F45B05', isDark: true },
  { code: 'RV-2204P', name: 'Đỏ', hex: '#D40E1C', isDark: true },
  { code: 'RV-2208P', name: 'Đỏ đô', hex: '#880616', isDark: true },
  { code: 'RV-2213P', name: 'Đỏ rượu', hex: '#7E1924', isDark: true },
  { code: 'RV-2207P', name: 'Nâu', hex: '#5C3427', isDark: true },
  { code: 'RV-2209P', name: 'Tím', hex: '#3F2063', isDark: true },
  { code: 'RV-2205P', name: 'Xanh dương', hex: '#0936A8', isDark: true },
  { code: 'RV-2206P', name: 'Xanh lục', hex: '#1D5E46', isDark: true }
];

export const ColorSwatchSelector = ({ onSelectColor, selectedCode }) => {
  const [activeCode, setActiveCode] = useState(selectedCode || basicColorSwatches[0].code);
  const [isMixedModalOpen, setIsMixedModalOpen] = useState(false);

  const handleSelect = (color) => {
    setActiveCode(color.code);
    if (onSelectColor) onSelectColor(color);
  };

  return (
    <div className="bg-white rounded-xl sm:rounded-2xl p-3.5 sm:p-6 border border-revox-neutral-border shadow-card">
      <div className="flex items-center justify-between gap-2 mb-2.5 sm:mb-4">
        <div>
          <h4 className="font-bold text-revox-dark flex items-center gap-1.5 sm:gap-2 text-[13px] sm:text-base">
            <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-revox-red" />
            <span>11 Màu Cơ Bản REVOX</span>
          </h4>
          <p className="hidden sm:block text-xs text-revox-neutral-dark mt-0.5">
            Hệ màu gốc tiêu chuẩn, dễ dàng pha phối chuẩn theo mọi mã màu nội thất ô tô
          </p>
        </div>
        <span className="text-[10.5px] sm:text-[11px] font-bold text-revox-red bg-revox-red-light px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full shrink-0">
          11 màu gốc
        </span>
      </div>

      {/* 11 Basic Color Swatches */}
      <div className="grid grid-cols-6 lg:grid-cols-11 gap-1.5 sm:gap-2 mb-2.5 sm:mb-4">
        {basicColorSwatches.map((color) => {
          const isSelected = color.code === activeCode;
          return (
            <button
              key={color.code}
              type="button"
              onClick={() => handleSelect(color)}
              title={`${color.name} (${color.code})`}
              aria-label={`Chọn màu ${color.name} (${color.code})`}
              className={`group flex flex-col items-center gap-0 sm:gap-1 p-0.5 sm:p-1.5 rounded-lg sm:rounded-xl transition-all duration-200 border cursor-pointer ${
                isSelected
                  ? 'border-revox-red bg-revox-red-light/40 shadow-sm'
                  : 'border-transparent hover:border-revox-neutral-border hover:bg-revox-light'
              }`}
            >
              <div
                className="w-full h-7 sm:h-9 rounded-md sm:rounded-lg shadow-sm relative flex items-center justify-center transition-transform group-hover:scale-[1.04] border border-black/15"
                style={{ backgroundColor: color.hex }}
              >
                {isSelected && (
                  <Check
                    className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${color.isDark ? 'text-white' : 'text-revox-dark'}`}
                  />
                )}
              </div>
              <span className="hidden sm:block text-[11px] font-semibold text-revox-dark text-center leading-tight">
                {color.name}
              </span>
              <span className="hidden sm:block text-[9.5px] font-mono text-revox-neutral-dark text-center leading-none">
                {color.code}
              </span>
            </button>
          );
        })}
      </div>

      {/* Trigger Button for 200 OEM Mixed Colors Popup */}
      <button
        type="button"
        onClick={() => setIsMixedModalOpen(true)}
        className="w-full px-3 py-2 sm:px-3.5 sm:py-2.5 rounded-xl bg-white hover:bg-revox-red-light/40 border border-dashed border-revox-red/45 hover:border-revox-red flex items-center justify-between gap-2 transition-all group cursor-pointer"
      >
        <div className="flex items-center gap-2 sm:gap-2.5 min-w-0">
          <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-lg bg-revox-red-light text-revox-red flex items-center justify-center shrink-0">
            <Palette className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </div>
          <div className="text-left min-w-0">
            <div className="text-[12px] sm:text-[13px] font-bold text-revox-dark group-hover:text-revox-red transition-colors truncate">
              Xem bảng 200 màu pha chuẩn OEM
            </div>
            <div className="hidden sm:block text-[11px] text-revox-neutral-dark truncate">
              Tra cứu nhanh theo mã màu RV-22001P – RV-22200P hoặc theo dòng xe BMW, Mercedes, Lexus, Audi...
            </div>
          </div>
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          <div className="hidden sm:flex items-center -space-x-1">
            {['#DDD6CE', '#CBA27E', '#A66F45', '#B32433', '#233658'].map((hex) => (
              <span
                key={hex}
                className="w-3.5 h-3.5 rounded-full border border-white shadow-sm"
                style={{ backgroundColor: hex }}
              />
            ))}
          </div>
          <span className="inline-flex items-center gap-0.5 text-[11px] sm:text-xs font-bold text-revox-red">
            <span>Mở bảng</span>
            <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </span>
        </div>
      </button>

      {/* 200 OEM Mixed Colors Popup Modal */}
      <MixedColorsModal
        isOpen={isMixedModalOpen}
        onClose={() => setIsMixedModalOpen(false)}
        selectedCode={activeCode}
        onSelectColor={handleSelect}
      />
    </div>
  );
};
