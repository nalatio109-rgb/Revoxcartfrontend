import React, { useState, useMemo, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X, Search, Check, Copy, Palette, RotateCcw } from 'lucide-react';
import { mixedColorsData, MIXED_COLOR_GROUPS } from '../../data/mixedColorsData';

const normalizeText = (str = '') =>
  str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .trim();

export const MixedColorsModal = ({ isOpen, onClose, selectedCode, onSelectColor }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeGroup, setActiveGroup] = useState('all');
  const [copiedCode, setCopiedCode] = useState('');
  const [previewColor, setPreviewColor] = useState(() => {
    return mixedColorsData.find((c) => c.code === selectedCode) || mixedColorsData[0];
  });

  useEffect(() => {
    if (!isOpen) return;
    const matched = mixedColorsData.find((c) => c.code === selectedCode);
    if (matched) setPreviewColor(matched);

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, selectedCode, onClose]);

  const groupCounts = useMemo(() => {
    const counts = { all: mixedColorsData.length, oem: 0 };
    for (const color of mixedColorsData) {
      if (color.isOem) counts.oem += 1;
      counts[color.group] = (counts[color.group] || 0) + 1;
    }
    return counts;
  }, []);

  const filteredColors = useMemo(() => {
    const q = normalizeText(searchTerm);
    return mixedColorsData.filter((color) => {
      if (activeGroup === 'oem' && !color.isOem) return false;
      if (activeGroup !== 'all' && activeGroup !== 'oem' && color.group !== activeGroup) return false;

      if (!q) return true;
      const haystack = normalizeText(`${color.code} ${color.name}`);
      return haystack.includes(q);
    });
  }, [searchTerm, activeGroup]);

  const handleCopyCode = async (code) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(code);
      setTimeout(() => setCopiedCode(''), 1800);
    } catch {
      // Fallback ignored if clipboard is restricted
    }
  };

  const handleConfirmSelect = (color) => {
    if (onSelectColor) onSelectColor(color);
    onClose();
  };

  if (!isOpen) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[100] bg-revox-dark/70 backdrop-blur-sm flex items-center justify-center p-2 sm:p-5 animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Bảng 200 màu pha chuẩn OEM REVOX"
    >
      <div
        className="bg-white w-full max-w-5xl max-h-[92vh] rounded-2xl shadow-2xl border border-revox-neutral-border flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="px-4 py-3.5 sm:px-6 sm:py-4 bg-revox-dark text-white flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-revox-red/20 border border-revox-red/40 flex items-center justify-center shrink-0">
              <Palette className="w-4 h-4 sm:w-5 sm:h-5 text-revox-red" />
            </div>
            <div className="min-w-0">
              <h3 className="text-[14px] sm:text-lg font-extrabold tracking-tight truncate">
                Bảng 200 Màu Pha Chuẩn OEM REVOX
              </h3>
              <p className="text-[11px] sm:text-xs text-white/70 truncate">
                Pha chuẩn từ 11 màu gốc REVOX • Mã màu từ RV-22001P đến RV-22200P
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng bảng màu"
            className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        </div>

        {/* Search & Group Filter Bar */}
        <div className="px-4 py-3 sm:px-6 sm:py-3.5 bg-revox-light border-b border-revox-neutral-border space-y-2.5 shrink-0">
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-revox-neutral-dark absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Tìm mã (RV-22019P), tên màu hoặc hãng xe (BMW, Lexus, Audi, Mercedes...)"
                className="w-full pl-10 pr-9 py-2 sm:py-2.5 bg-white border border-revox-neutral-border rounded-xl text-[13px] sm:text-sm text-revox-dark placeholder:text-revox-neutral-dark/60 focus:outline-none focus:border-revox-red focus:ring-2 focus:ring-revox-red/15 transition-all"
              />
              {searchTerm && (
                <button
                  type="button"
                  onClick={() => setSearchTerm('')}
                  aria-label="Xóa từ khóa tìm kiếm"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full hover:bg-revox-light flex items-center justify-center text-revox-neutral-dark cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
            <div className="flex items-center justify-between sm:justify-end gap-2 text-[11.5px] sm:text-xs text-revox-neutral-dark shrink-0">
              <span>
                Hiển thị <strong className="text-revox-dark">{filteredColors.length}</strong> / {mixedColorsData.length} màu
              </span>
              {(searchTerm || activeGroup !== 'all') && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchTerm('');
                    setActiveGroup('all');
                  }}
                  className="inline-flex items-center gap-1 text-revox-red font-semibold hover:underline cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" />
                  Đặt lại
                </button>
              )}
            </div>
          </div>

          {/* Tonal Group Filter Chips */}
          <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto pb-0.5 no-scrollbar">
            {MIXED_COLOR_GROUPS.map((group) => {
              const isActive = activeGroup === group.id;
              return (
                <button
                  key={group.id}
                  type="button"
                  onClick={() => setActiveGroup(group.id)}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-full text-[11.5px] sm:text-xs font-semibold whitespace-nowrap border transition-all shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-revox-dark text-white border-revox-dark shadow-sm'
                      : 'bg-white text-revox-dark border-revox-neutral-border hover:border-revox-dark/40'
                  }`}
                >
                  <span
                    className="w-2.5 h-2.5 rounded-full border border-black/15 shrink-0"
                    style={{ backgroundColor: group.dot }}
                  />
                  <span>{group.name}</span>
                  <span className={`text-[10px] font-mono ${isActive ? 'text-white/75' : 'text-revox-neutral-dark'}`}>
                    {groupCounts[group.id] || 0}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Swatch Catalogue Grid */}
        <div className="flex-1 overflow-y-auto p-3.5 sm:p-6 bg-white">
          {filteredColors.length === 0 ? (
            <div className="py-14 text-center">
              <p className="text-sm sm:text-base font-bold text-revox-dark mb-1">
                Không tìm thấy màu phù hợp với "{searchTerm}"
              </p>
              <p className="text-xs sm:text-sm text-revox-neutral-dark mb-4">
                Thử tìm theo mã màu (VD: RV-22019P), tên màu (VD: Nâu, Kem, Đỏ) hoặc hãng xe (VD: BMW, Audi, Lexus).
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchTerm('');
                  setActiveGroup('all');
                }}
                className="px-4 py-2 rounded-xl bg-revox-dark text-white text-xs sm:text-sm font-semibold hover:bg-revox-red transition-colors cursor-pointer"
              >
                Xem toàn bộ 200 màu
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2.5 sm:gap-3.5">
              {filteredColors.map((color) => {
                const isHighlighted = previewColor?.code === color.code;
                const isApplied = selectedCode === color.code;

                return (
                  <button
                    key={color.code}
                    type="button"
                    onClick={() => setPreviewColor(color)}
                    onDoubleClick={() => handleConfirmSelect(color)}
                    className={`group text-left rounded-xl p-1.5 sm:p-2 border transition-all cursor-pointer ${
                      isHighlighted
                        ? 'border-revox-red bg-revox-red-light/30 ring-2 ring-revox-red/20 shadow-sm'
                        : 'border-revox-neutral-border/80 bg-white hover:border-revox-dark/30 hover:shadow-sm'
                    }`}
                  >
                    {/* Catalogue Swatch Block */}
                    <div
                      className="w-full h-14 sm:h-16 rounded-lg border border-black/10 relative overflow-hidden transition-transform group-hover:scale-[1.01]"
                      style={{ backgroundColor: color.hex }}
                    >
                      {/* Top-right white code badge matching REVOX catalogue */}
                      <span className="absolute top-1.5 right-1.5 bg-white/95 text-revox-dark font-mono text-[9.5px] sm:text-[10.5px] font-bold px-1.5 py-0.5 rounded shadow-sm leading-none">
                        {color.code}
                      </span>

                      {/* Active indicator */}
                      {(isHighlighted || isApplied) && (
                        <span className="absolute top-1.5 left-1.5 w-5 h-5 rounded-full bg-revox-red text-white flex items-center justify-center shadow-sm">
                          <Check className="w-3 h-3 stroke-[3]" />
                        </span>
                      )}
                    </div>

                    {/* Swatch Name */}
                    <div className="mt-1.5 px-0.5 flex items-center justify-between gap-1">
                      <span className="text-[11.5px] sm:text-[12.5px] font-bold text-revox-dark leading-tight truncate">
                        {color.name}
                      </span>
                      {color.isOem && (
                        <span className="text-[9px] font-extrabold uppercase tracking-wider px-1 py-0.5 rounded bg-revox-dark/8 text-revox-dark shrink-0">
                          OEM
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Sticky Bottom Preview & Confirm Bar */}
        {previewColor && (
          <div className="px-4 py-3 sm:px-6 sm:py-3.5 bg-revox-light border-t border-revox-neutral-border flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-4 shrink-0">
            <div className="flex items-center gap-3 min-w-0">
              <div
                className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl border border-black/15 shadow-sm shrink-0"
                style={{ backgroundColor: previewColor.hex }}
              />
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-[13.5px] sm:text-base font-extrabold text-revox-dark truncate">
                    {previewColor.name}
                  </span>
                  {previewColor.isOem && (
                    <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-revox-dark text-white shrink-0">
                      Màu hãng xe
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-2 text-[11.5px] sm:text-xs text-revox-neutral-dark">
                  <span>
                    Mã màu: <code className="font-mono font-bold text-revox-red">{previewColor.code}</code>
                  </span>
                  <span className="hidden sm:inline text-revox-neutral-dark/40">•</span>
                  <span className="hidden sm:inline">Pha trực tiếp từ 11 màu gốc REVOX</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => handleCopyCode(previewColor.code)}
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-3.5 py-2 sm:py-2.5 rounded-xl border border-revox-neutral-border bg-white hover:bg-revox-light text-revox-dark text-[12px] sm:text-xs font-bold transition-colors cursor-pointer"
              >
                {copiedCode === previewColor.code ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    <span className="text-emerald-700">Đã sao chép</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Sao chép mã</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => handleConfirmSelect(previewColor)}
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-4 sm:px-5 py-2 sm:py-2.5 rounded-xl bg-revox-red hover:bg-revox-red-dark text-white text-[12px] sm:text-xs font-bold shadow-sm transition-colors cursor-pointer"
              >
                <Check className="w-4 h-4" />
                <span>Chọn màu này</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>,
    document.body
  );
};
