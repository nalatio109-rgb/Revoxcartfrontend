import React, { useState } from 'react';
import { X, Sparkles, Check, ArrowLeftRight } from 'lucide-react';
import { BeforeAfterSlider } from '../common/BeforeAfterSlider';
import { LEATHER_COLORS, MATERIALS } from '../../data/configuratorData';

export const CompareModal = ({ isOpen, onClose, configuration }) => {
  if (!isOpen) return null;

  const currentMat = MATERIALS.find((m) => m.id === configuration.driverSeat.material) || MATERIALS[0];
  const currentCol = LEATHER_COLORS.find((c) => c.hex.toLowerCase() === configuration.driverSeat.color.toLowerCase()) || LEATHER_COLORS[10];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-4xl bg-[#16181C] border border-white/20 rounded-[28px] overflow-hidden shadow-2xl text-white">
        
        {/* Header */}
        <div className="p-5 sm:p-6 border-b border-white/10 flex items-center justify-between bg-white/5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-revox-red flex items-center justify-center text-white">
              <ArrowLeftRight className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-black text-white">
                SO SÁNH NỘI THẤT: NGUYÊN BẢN (OEM) VS PHỤC HỒI REVOX
              </h3>
              <p className="text-xs text-white/60">
                Kéo thanh trượt để cảm nhận sự khác biệt vượt bậc về độ mịn, màu sắc và đẳng cấp
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white/80 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Comparison Area */}
        <div className="p-6 space-y-6">
          <div className="rounded-2xl overflow-hidden border border-white/10 shadow-inner">
            <BeforeAfterSlider
              beforeImage="/images/gia-cong/before-after-01.jpg"
              afterImage="/images/gia-cong/before-after-02.jpg"
              beforeLabel="Nguyên bản cũ (OEM hao mòn)"
              afterLabel={`Cấu hình REVOX: ${currentCol.name} (${currentMat.name})`}
            />
          </div>

          {/* Quick Specifications Comparison Table */}
          <div className="grid grid-cols-2 gap-4 text-xs">
            <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-2">
              <div className="font-bold text-white/50 uppercase tracking-wider">
                Tình trạng ban đầu
              </div>
              <ul className="space-y-1.5 text-white/70">
                <li>• Da nguyên bản cũ bị rạn nứt chân chim, bóng nhờn dầu mồ hôi</li>
                <li>• Táp-lô nhựa xuống màu, bong tróc lớp phủ cao su non</li>
                <li>• Mùi ẩm mốc và giảm giá trị chuyển nhượng xe</li>
              </ul>
            </div>

            <div className="p-4 rounded-xl bg-revox-red/10 border border-revox-red/30 space-y-2">
              <div className="font-bold text-revox-red uppercase tracking-wider flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Nâng cấp chuẩn Car Interior Studio</span>
              </div>
              <ul className="space-y-1.5 text-white/90">
                <li>• Phủ da {currentMat.name} công nghệ sơn gốc nước tự thở collagen</li>
                <li>• Khóa bảo vệ Nano Matte chống trầy và chống bám bẩn 3 năm</li>
                <li>• Tùy phối màu {currentCol.name} đẳng cấp cá nhân hóa</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 sm:p-5 border-t border-white/10 bg-black/40 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-white/10 hover:bg-white/20 transition-all"
          >
            Đóng
          </button>
        </div>

      </div>
    </div>
  );
};

