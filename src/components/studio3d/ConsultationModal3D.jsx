import React, { useState } from 'react';
import { X, CheckCircle2, PhoneCall, Sparkles, Send } from 'lucide-react';
import confetti from 'canvas-confetti';
import { companyInfo } from '../../data/companyInfo';
import { MATERIALS, LEATHER_COLORS, STITCHING_STYLES } from '../../data/configuratorData';

export const ConsultationModal3D = ({
  isOpen,
  onClose,
  configuration,
  estimatedPrice
}) => {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    carModel: 'BMW X5 / Mercedes GLE',
    note: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  if (!isOpen) return null;

  const currentMat = MATERIALS.find((m) => m.id === configuration.driverSeat.material) || MATERIALS[0];
  const currentCol = LEATHER_COLORS.find((c) => c.hex.toLowerCase() === configuration.driverSeat.color.toLowerCase()) || LEATHER_COLORS[10];
  const currentStitch = STITCHING_STYLES.find((s) => s.id === configuration.driverSeat.stitchingStyle) || STITCHING_STYLES[2];

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);

    // Fire celebration confetti
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch (err) {
      // Ignore if unavailable
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-xl bg-[#17191D] border border-white/20 rounded-[28px] overflow-hidden shadow-2xl text-white">
        
        {/* Header */}
        <div className="p-5 sm:p-6 border-b border-white/10 flex items-center justify-between bg-white/5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-revox-red flex items-center justify-center text-white shadow-lg">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-black text-white">
                ĐẶT LỊCH TƯ VẤN CẤU HÌNH 3D REVOX
              </h3>
              <p className="text-xs text-white/60">
                Chuyên gia REVOX sẽ liên hệ trực tiếp trong 15 phút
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

        {/* Content */}
        {isSubmitted ? (
          <div className="p-8 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-green-500/20 text-green-400 flex items-center justify-center mx-auto border border-green-500/40">
              <CheckCircle2 className="w-9 h-9" />
            </div>
            <h4 className="text-xl font-bold text-white">
              ĐÃ GỬI CẤU HÌNH THÀNH CÔNG!
            </h4>
            <p className="text-sm text-white/70 max-w-md mx-auto leading-relaxed">
              Cảm ơn anh/chị <strong>{formData.fullName || 'Quý khách'}</strong>. Bản thiết kế nội thất màu <strong>{currentCol.name}</strong> ({currentMat.name}) đã được chuyển tiếp đến đội ngũ kỹ thuật REVOX.
            </p>
            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 inline-block text-left text-xs space-y-2">
              {companyInfo.branches.map((branch) => (
                <div key={branch.id} className="space-y-0.5">
                  <div>📞 {branch.label}: <strong className="text-revox-red">{branch.hotline}</strong></div>
                  <div>📍 <strong>{branch.address}</strong></div>
                </div>
              ))}
            </div>
            <div>
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-2.5 rounded-xl font-bold text-xs bg-white text-revox-dark hover:bg-revox-light transition-all"
              >
                Hoàn tất & Tiếp tục tùy biến
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-5 sm:p-6 space-y-4">
            {/* Selected Config Card Summary */}
            <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-between text-xs">
              <div className="flex items-center gap-3">
                <div
                  className="w-8 h-8 rounded-xl border border-white/30"
                  style={{ backgroundColor: currentCol.hex }}
                />
                <div>
                  <div className="font-bold text-white">
                    {currentCol.name} · {currentMat.name}
                  </div>
                  <div className="text-[11px] text-white/60">
                    Chỉ thêu: {currentStitch.name} | Ốp: {configuration.dashboard?.finish || 'Carbon Fiber'}
                  </div>
                </div>
              </div>

              <div className="text-right">
                <span className="text-[10px] text-white/50 block">Ước tính:</span>
                <span className="font-black text-amber-400 text-sm">
                  {estimatedPrice ? `${estimatedPrice.toLocaleString('vi-VN')}đ` : '28.000.000đ'}
                </span>
              </div>
            </div>

            {/* Inputs */}
            <div>
              <label className="block text-xs font-semibold text-white/80 mb-1">
                Họ và tên của bạn *
              </label>
              <input
                type="text"
                required
                placeholder="Ví dụ: Nguyễn Văn A"
                value={formData.fullName}
                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-white/10 border border-white/15 text-white placeholder-white/40 text-xs focus:outline-none focus:border-revox-red"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-white/80 mb-1">
                  Số điện thoại / Zalo *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="09xx xxx xxx"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/10 border border-white/15 text-white placeholder-white/40 text-xs focus:outline-none focus:border-revox-red"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-white/80 mb-1">
                  Dòng xe đang sử dụng
                </label>
                <input
                  type="text"
                  placeholder="Ví dụ: Porsche Macan, Mazda CX-5"
                  value={formData.carModel}
                  onChange={(e) => setFormData({ ...formData, carModel: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/10 border border-white/15 text-white placeholder-white/40 text-xs focus:outline-none focus:border-revox-red"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-white/80 mb-1">
                Yêu cầu bổ sung
              </label>
              <textarea
                rows={2}
                placeholder="Ví dụ: Tư vấn thi công tại nhà hoặc lịch tiếp nhận xe tại workshop..."
                value={formData.note}
                onChange={(e) => setFormData({ ...formData, note: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl bg-white/10 border border-white/15 text-white placeholder-white/40 text-xs focus:outline-none focus:border-revox-red resize-none"
              />
            </div>

            <div className="pt-2 flex items-center justify-between gap-3">
              <a
                href={`tel:${companyInfo.hotline.replace(/\s+/g, '')}`}
                className="flex items-center gap-1.5 text-xs text-white/70 hover:text-revox-red font-semibold"
              >
                <PhoneCall className="w-3.5 h-3.5 text-revox-red" />
                <span>Gọi nhanh: {companyInfo.hotline}</span>
              </a>

              <button
                type="submit"
                className="flex items-center gap-2 px-6 py-2.5 rounded-xl font-bold text-xs text-white bg-revox-red hover:bg-revox-red-hover shadow-red-glow transition-all active:scale-95"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Gửi Bản Thiết Kế</span>
              </button>
            </div>
          </form>
        )}

      </div>
    </div>
  );
};

