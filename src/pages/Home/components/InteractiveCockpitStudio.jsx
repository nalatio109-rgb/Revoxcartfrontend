import React, { useState } from 'react';
import {
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Check,
  X,
  Sliders,
  Maximize2,
  ChevronRight,
  Droplets,
  Layers,
  Wrench,
  RotateCcw
} from 'lucide-react';

export const LEATHER_SWATCHES = [
  {
    id: 'cognac-brown',
    name: 'Cognac Brown',
    hex: '#9B603D',
    code: 'OEM-DL1-08',
    desc: 'Tone nâu da bò sang trọng nguyên bản OEM',
    bgImg: '/images/home/finish1-640.webp'
  },
  {
    id: 'burgundy-red',
    name: 'Burgundy Red',
    hex: '#692F3B',
    code: 'OEM-DL1-14',
    desc: 'Đỏ rượu vang thể thao quý tộc, tôn dáng ghế bucket',
    bgImg: '/images/home/finish2-1200.webp'
  },
  {
    id: 'obsidian-black',
    name: 'Obsidian Black',
    hex: '#171717',
    code: 'OEM-DL1-01',
    desc: 'Đen nhung sâu thẳm, chống bám bụi và bóng dầu',
    bgImg: '/images/home/finish3-640.webp'
  },
  {
    id: 'graphite-grey',
    name: 'Graphite Grey',
    hex: '#55565A',
    code: 'OEM-DL1-04',
    desc: 'Xám than chì hiện đại, tối giản công nghệ cao',
    bgImg: '/images/home/finish1-640.webp'
  },
  {
    id: 'ivory-cream',
    name: 'Ivory Cream',
    hex: '#E7DDCA',
    code: 'OEM-DL1-22',
    desc: 'Kem ngà thanh lịch, sáng thoáng khoang lái siêu sang',
    bgImg: '/images/home/finish2-1200.webp'
  },
  {
    id: 'saddle-tan',
    name: 'Saddle Tan',
    hex: '#B58A60',
    code: 'OEM-DL1-11',
    desc: 'Nâu yên ngựa cổ điển, ấm áp tự nhiên phong cách Anh Quốc',
    bgImg: '/images/home/finish1-640.webp'
  }
];

export const HOTSPOTS = [
  {
    id: 'seats',
    name: 'Ghế da Nappa',
    tag: 'SƠN ĐỔI MÀU GHẾ DA',
    x: 32,
    y: 62,
    shortDesc: 'Xóa nứt sờn & giữ nguyên vân da tự nhiên',
    detailTitle: 'Phục Hồi & Đổi Màu Ghế Da Nappa Chuẩn OEM',
    detailDesc: 'Xử lý triệt để các vết nứt chân chim, sờn rách mép ghế lái do ma sát lên xuống. Khôi phục độ mềm mại tự nhiên và chuyển đổi màu sắc theo sở thích hoặc phong thủy.',
    imageBeforeAfter: '/images/gia-cong/before-after-01.jpg',
    specs: [
      { label: 'Hệ sơn sử dụng', value: 'Sơn da gốc nước REVOX DL-1' },
      { label: 'Độ dày lớp phủ', value: '0.02 - 0.035 mm siêu mỏng' },
      { label: 'Cảm giác chạm', value: 'Mềm mại, thoáng khí, không bí lưng' },
      { label: 'Thời gian bảo hành', value: '03 năm bong tróc phai màu' }
    ]
  },
  {
    id: 'steering',
    name: 'Vô lăng & Cần số',
    tag: 'PHỤC HỒI CHI TIẾT TAY CẦM',
    x: 23,
    y: 47,
    shortDesc: 'Sơn da nhám chống mồ hôi & ốp Carbon',
    detailTitle: 'Phục Hồi Vô Lăng & Cần Số Kháng Mồ Hôi Tay',
    detailDesc: 'Vô lăng là chi tiết tiếp xúc ma sát nhiều nhất. REVOX phục hồi lớp da nhám thể thao nguyên bản, phủ topcoat bảo vệ kháng mồ hôi tay, chống bóng dầu và kháng tia UV.',
    imageBeforeAfter: '/images/gia-cong/before-after-02.jpg',
    specs: [
      { label: 'Hệ sơn sử dụng', value: 'Sơn da chuyên dụng béc siêu mịn 0.8mm' },
      { label: 'Tính năng nổi bật', value: 'Kháng mồ hôi tay & cồn nhẹ' },
      { label: 'Độ bám xúc giác', value: 'Đầm tay, không trơn trượt thể thao' },
      { label: 'Độ bền thử nghiệm', value: '50.000 chu kỳ xoay cọ sát' }
    ]
  },
  {
    id: 'dashboard',
    name: 'Táp-lô & Táp-li',
    tag: 'SƠN NHỰA NHÁM VPL',
    x: 48,
    y: 40,
    shortDesc: 'Khử chảy nhựa dính nhớt & kháng UV',
    detailTitle: 'Sơn Nhựa Nhám Táp-lô Đặc Trị Chảy Dính Nhớt',
    detailDesc: 'Đặc trị hiện tượng chảy nhựa, dính nhớt và bám bẩn trên các dòng xe sang (BMW, Mercedes, Lexus). Phun sơn nhựa nhám VPL tái tạo bề mặt mờ xuất xưởng vĩnh viễn.',
    imageBeforeAfter: '/images/gia-cong/before-after-03.jpg',
    specs: [
      { label: 'Hệ sơn sử dụng', value: 'Sơn nhựa nhám REVOX VPL' },
      { label: 'Khả năng chịu nhiệt', value: 'Chịu nhiệt độ táp-lô lên tới 85°C' },
      { label: 'Kháng tia tử ngoại', value: 'Chống giòn gãy & bạc màu nắng' },
      { label: 'Hiệu quả cam kết', value: 'Khử dính nhớt vĩnh viễn 100%' }
    ]
  },
  {
    id: 'palette',
    name: 'Bảng màu sơn nội thất',
    tag: 'COLOR LAB OEM',
    x: 72,
    y: 50,
    shortDesc: 'Chạm để mở bảng mã màu da cao cấp',
    isColorPaletteTrigger: true
  }
];

export const REFINISHING_STEPS = [
  { step: '01', title: 'Làm sạch & Khử dầu sâu', desc: 'Tẩy sạch bụi bẩn và dầu thừa ẩn sâu trong lỗ chân lông da bằng dung dịch chuyên dụng 403D.' },
  { step: '02', title: 'Điền đầy nứt sờn (Filler)', desc: 'Xử lý nứt chân chim bằng keo da dẻo 1230D, phục hồi liên kết sợi da mà không làm mất vân.' },
  { step: '03', title: 'Phun màu gốc nước (DL-1)', desc: 'Béc phun siêu mịn 0.8mm tạo màng sơn đều màu, bám dính phân tử cực cao và khô nhanh.' },
  { step: '04', title: 'Phủ bóng mờ Topcoat', desc: 'Khóa màu, chống ma sát, kháng tia UV và ngăn ngừa mồ hôi tay với lớp phủ 1203 mờ OEM.' }
];

export const InteractiveCockpitStudio = ({ onOpenConsultation }) => {
  // Active states
  const [activeSwatch, setActiveSwatch] = useState(LEATHER_SWATCHES[0]);
  const [isColorDockOpen, setIsColorDockOpen] = useState(false);
  const [activeDetailHotspot, setActiveDetailHotspot] = useState(null);
  const [beforeAfterMode, setBeforeAfterMode] = useState('split'); // 'split' | 'after' | 'before'
  const [splitPos, setSplitPos] = useState(50); // percentage 0..100
  const [isDraggingSplit, setIsDraggingSplit] = useState(false);

  // Handle clicking a hotspot
  const handleHotspotClick = (spot) => {
    if (spot.isColorPaletteTrigger) {
      setIsColorDockOpen(!isColorDockOpen);
      setActiveDetailHotspot(null);
    } else {
      setActiveDetailHotspot(spot);
      setIsColorDockOpen(false);
    }
  };

  // Dragging before/after slider
  const handleSplitMouseMove = (e) => {
    if (!isDraggingSplit) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.max(10, Math.min(90, ((e.clientX - rect.left) / rect.width) * 100));
    setSplitPos(x);
  };

  const handleSplitTouchMove = (e) => {
    if (!e.touches[0]) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.max(10, Math.min(90, ((e.touches[0].clientX - rect.left) / rect.width) * 100));
    setSplitPos(x);
  };

  return (
    <div className="relative w-full select-none">
      
      {/* 1. Main Framed 16:9 Interactive Cockpit Canvas */}
      <div
        className="relative w-full aspect-[16/10] sm:aspect-[16/9] rounded-2xl sm:rounded-3xl overflow-hidden border-2 border-white/20 shadow-[0_25px_70px_rgba(0,0,0,0.45)] bg-[#0B0D10] group"
        onMouseMove={handleSplitMouseMove}
        onTouchMove={handleSplitTouchMove}
        onMouseUp={() => setIsDraggingSplit(false)}
        onTouchEnd={() => setIsDraggingSplit(false)}
      >
        
        {/* Layer A: Clean Refinished Cockpit Image (Underneath) */}
        <div className="absolute inset-0">
          <img
            src={activeSwatch.bgImg}
            alt="Khoang lái nội thất ô tô REVOX sau khi sơn phục hồi"
            className="w-full h-full object-cover object-center transition-all duration-700 filter brightness-105"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = '/images/home/finish1-640.webp';
            }}
          />
          {/* Subtle color grading tint matching active swatch */}
          <div
            className="absolute inset-0 mix-blend-color opacity-25 transition-colors duration-500 pointer-events-none"
            style={{ backgroundColor: activeSwatch.hex }}
          />
        </div>

        {/* Layer B: Original Worn / Faded State (Clipped for Before & After Split) */}
        {beforeAfterMode === 'split' && (
          <div
            className="absolute inset-y-0 left-0 overflow-hidden pointer-events-none"
            style={{ width: `${splitPos}%` }}
          >
            <div className="relative w-full h-full">
              <img
                src="/images/gia-cong/before-after-01.jpg"
                alt="Nội thất cũ trước khi phục hồi"
                className="absolute inset-0 w-full h-full object-cover object-center filter grayscale-[35%] brightness-90 contrast-95"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = '/images/home/finish1-640.webp';
                }}
              />
              {/* Dark subtle vignette over worn side */}
              <div className="absolute inset-0 bg-black/25" />
            </div>
          </div>
        )}

        {/* Layer C: All Before mode */}
        {beforeAfterMode === 'before' && (
          <div className="absolute inset-0 pointer-events-none">
            <img
              src="/images/gia-cong/before-after-01.jpg"
              alt="Nội thất cũ trước khi phục hồi"
              className="w-full h-full object-cover object-center filter grayscale-[35%] brightness-90 contrast-95"
            />
            <div className="absolute inset-0 bg-black/25" />
          </div>
        )}

        {/* Interactive Before & After Divider Line */}
        {beforeAfterMode === 'split' && (
          <div
            className="absolute top-0 bottom-0 z-20 cursor-ew-resize flex items-center justify-center pointer-events-auto"
            style={{ left: `${splitPos}%`, transform: 'translateX(-50%)' }}
            onMouseDown={() => setIsDraggingSplit(true)}
            onTouchStart={() => setIsDraggingSplit(true)}
          >
            {/* Glowing vertical laser line */}
            <div className="w-[3px] h-full bg-gradient-to-b from-[#C58A52] via-white to-[#C58A52] shadow-[0_0_12px_rgba(255,255,255,0.8)]" />
            
            {/* Handle button */}
            <div className="absolute w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-revox-dark/90 backdrop-blur-md border-2 border-white text-white shadow-xl flex items-center justify-center hover:scale-110 active:scale-95 transition-transform">
              <Sliders className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#E6C49B]" />
            </div>
          </div>
        )}

        {/* Studio Lighting Vignette */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30 pointer-events-none" />

        {/* Top-Left Transformation Badge */}
        <div className="absolute top-3 sm:top-4 left-3 sm:left-4 z-20 flex items-center gap-1.5 p-1 rounded-full bg-black/60 backdrop-blur-md border border-white/15 text-[10px] font-bold">
          <button
            type="button"
            onClick={() => setBeforeAfterMode('split')}
            className={`px-3 py-1 rounded-full uppercase tracking-wider transition-all ${
              beforeAfterMode === 'split'
                ? 'bg-revox-red text-white shadow-md font-black'
                : 'text-white/70 hover:text-white'
            }`}
          >
            So sánh Trước / Sau
          </button>
          <button
            type="button"
            onClick={() => setBeforeAfterMode('after')}
            className={`px-3 py-1 rounded-full uppercase tracking-wider transition-all ${
              beforeAfterMode === 'after'
                ? 'bg-[#C58A52] text-black shadow-md font-black'
                : 'text-white/70 hover:text-white'
            }`}
          >
            Đã phục hồi
          </button>
          <button
            type="button"
            onClick={() => setBeforeAfterMode('before')}
            className={`px-3 py-1 rounded-full uppercase tracking-wider transition-all ${
              beforeAfterMode === 'before'
                ? 'bg-white/20 text-white shadow-sm font-black'
                : 'text-white/50 hover:text-white'
            }`}
          >
            Da cũ
          </button>
        </div>

        {/* Top-Right Active Color Indicator */}
        <div className="absolute top-3 sm:top-4 right-3 sm:right-4 z-20 hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/60 backdrop-blur-md border border-white/15 text-xs text-white">
          <span
            className="w-3 h-3 rounded-full border border-white/40 shadow-sm"
            style={{ backgroundColor: activeSwatch.hex }}
          />
          <span className="font-bold text-white text-[11px]">{activeSwatch.name}</span>
          <span className="text-[10px] text-white/50 font-mono">({activeSwatch.code})</span>
        </div>

        {/* 4 Interactive Hotspot Discs */}
        {!activeDetailHotspot && HOTSPOTS.map((spot) => {
          const isColorPalette = spot.isColorPaletteTrigger;

          return (
            <div
              key={spot.id}
              className="absolute z-20 -translate-x-1/2 -translate-y-1/2 group/spot"
              style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
            >
              <button
                type="button"
                onClick={() => handleHotspotClick(spot)}
                className={`relative w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center transition-transform duration-300 hover:scale-125 focus:outline-none focus:ring-2 focus:ring-offset-2 ${
                  isColorPalette
                    ? 'bg-[#C58A52] text-[#0B0D10] shadow-[0_0_20px_rgba(197,138,82,0.8)]'
                    : 'bg-[#EDFF39] text-[#10190C] shadow-[0_0_20px_rgba(237,255,57,0.7)]'
                }`}
              >
                {/* Outer pulsing ring */}
                <span
                  className={`absolute inset-0 rounded-full animate-ping opacity-60 ${
                    isColorPalette ? 'bg-[#C58A52]' : 'bg-[#EDFF39]'
                  }`}
                />
                
                {/* Center icon */}
                {isColorPalette ? (
                  <Sparkles className="w-5 h-5 stroke-[2.5]" />
                ) : (
                  <span className="font-black text-lg leading-none">+</span>
                )}
              </button>

              {/* Hover Tooltip Card */}
              <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-3 pointer-events-none opacity-0 group-hover/spot:opacity-100 transition-all duration-200 transform translate-y-1 group-hover/spot:translate-y-0 z-30">
                <div className="p-3 rounded-xl bg-[rgba(17,19,21,0.92)] backdrop-blur-md border border-white/20 shadow-2xl text-left whitespace-nowrap min-w-[200px]">
                  <div className="flex items-center gap-1.5 text-[9px] font-black uppercase tracking-wider text-revox-red">
                    <span className="w-1.5 h-1.5 rounded-full bg-revox-red" />
                    <span>{spot.tag}</span>
                  </div>
                  <div className="text-xs font-bold text-white mt-0.5">
                    {spot.name}
                  </div>
                  <div className="text-[10px] text-white/70 mt-0.5">
                    {spot.shortDesc}
                  </div>
                </div>
              </div>
            </div>
          );
        })}

        {/* 2. Technical Component Detail View (Overlay inside the frame) */}
        {activeDetailHotspot && (
          <div className="absolute inset-0 z-30 bg-[#0B0D10]/95 backdrop-blur-xl p-4 sm:p-8 flex flex-col justify-between animate-fade-in text-white overflow-y-auto">
            
            {/* Detail View Header */}
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 rounded-md text-[10px] font-black tracking-wider uppercase bg-revox-red text-white">
                  {activeDetailHotspot.tag}
                </span>
                <span className="text-xs text-white/50">Chi tiết phục hồi kỹ thuật</span>
              </div>

              {/* Close / Return Button */}
              <button
                type="button"
                onClick={() => setActiveDetailHotspot(null)}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition-all border border-white/20"
              >
                <span>Quay lại</span>
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Detail View Body: 2 Columns */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 my-auto py-4 items-center">
              
              {/* Left Column: Visual Before & After Proof */}
              <div className="md:col-span-6 relative rounded-2xl overflow-hidden border border-white/15 shadow-xl bg-black">
                <img
                  src={activeDetailHotspot.imageBeforeAfter}
                  alt={activeDetailHotspot.detailTitle}
                  className="w-full h-[220px] sm:h-[280px] object-cover"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = '/images/home/finish1-640.webp';
                  }}
                />
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between px-3 py-2 rounded-xl bg-black/75 backdrop-blur-md text-[11px] font-bold">
                  <span className="text-red-400">TRƯỚC: Nứt sờn & ố màu</span>
                  <span className="text-green-400">SAU: REVOX bóng mờ OEM</span>
                </div>
              </div>

              {/* Right Column: Technical Explanations & Specs */}
              <div className="md:col-span-6 space-y-4 text-left">
                <div>
                  <h3 className="text-lg sm:text-2xl font-black text-white leading-tight">
                    {activeDetailHotspot.detailTitle}
                  </h3>
                  <p className="text-xs sm:text-sm text-white/70 mt-2 leading-relaxed">
                    {activeDetailHotspot.detailDesc}
                  </p>
                </div>

                {/* Specs List */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                  {activeDetailHotspot.specs?.map((item, idx) => (
                    <div key={idx} className="p-2.5 rounded-xl bg-white/[0.04] border border-white/[0.08]">
                      <div className="text-[10px] text-white/50 uppercase font-semibold">
                        {item.label}
                      </div>
                      <div className="text-xs font-bold text-[#E6C49B] mt-0.5">
                        {item.value}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Action CTA */}
                <div className="pt-2 flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setActiveDetailHotspot(null);
                      if (onOpenConsultation) onOpenConsultation(activeDetailHotspot.name);
                    }}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider text-white bg-revox-red hover:bg-revox-red-hover transition-colors shadow-red-glow"
                  >
                    <span>Nhận tư vấn báo giá hạng mục này</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

              </div>

            </div>

            {/* Detail View Footer: 4-Step Process Preview */}
            <div className="pt-3 border-t border-white/10 hidden sm:grid grid-cols-4 gap-3 text-left">
              {REFINISHING_STEPS.map((st) => (
                <div key={st.step} className="space-y-0.5">
                  <div className="text-[10px] font-black text-revox-red tracking-wider">
                    BƯỚC {st.step}
                  </div>
                  <div className="text-[11px] font-bold text-white truncate">
                    {st.title}
                  </div>
                </div>
              ))}
            </div>

          </div>
        )}

      </div>

      {/* 3. Floating Leather Color Swatch Dock (Appearance Panel) */}
      <div
        className={`transition-all duration-300 mt-4 ${
          isColorDockOpen ? 'opacity-100 translate-y-0' : 'opacity-95'
        }`}
      >
        <div className="p-3.5 sm:p-4 rounded-2xl bg-[#111315]/95 backdrop-blur-xl border border-white/15 shadow-2xl text-white">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#C58A52] animate-pulse" />
              <span className="text-xs font-black uppercase tracking-wider text-[#E6C49B]">
                BẢNG MÀU DA NỘI THẤT CAO CẤP OEM
              </span>
              <span className="text-[10px] text-white/50 hidden sm:inline">
                · Chạm vào mã màu để xem khoang lái biến đổi trực tiếp
              </span>
            </div>

            <div className="text-[11px] text-white/80 font-semibold">
              Đang chọn: <span className="text-[#C58A52] font-black">{activeSwatch.name}</span> ({activeSwatch.desc})
            </div>
          </div>

          {/* 6 Swatches Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
            {LEATHER_SWATCHES.map((swatch) => {
              const isSelected = activeSwatch.id === swatch.id;

              return (
                <button
                  key={swatch.id}
                  type="button"
                  onClick={() => setActiveSwatch(swatch)}
                  className={`group flex items-center gap-2.5 p-2 rounded-xl transition-all border text-left ${
                    isSelected
                      ? 'border-[#C58A52] bg-white/10 shadow-[0_0_15px_rgba(197,138,82,0.35)] scale-[1.02]'
                      : 'border-white/10 bg-white/[0.03] hover:border-white/30 hover:bg-white/[0.06]'
                  }`}
                >
                  {/* Swatch Color Circle */}
                  <div
                    className={`w-8 h-8 rounded-full relative shadow-md flex-shrink-0 flex items-center justify-center transition-all ${
                      isSelected ? 'ring-2 ring-[#C58A52]' : 'border border-white/20'
                    }`}
                    style={{
                      backgroundColor: swatch.hex,
                      backgroundImage: 'radial-gradient(circle at 35% 35%, rgba(255,255,255,0.25) 0%, rgba(0,0,0,0.5) 100%)'
                    }}
                  >
                    {isSelected && (
                      <Check className={`w-3.5 h-3.5 stroke-[3] ${swatch.id === 'ivory-cream' ? 'text-black' : 'text-white'}`} />
                    )}
                  </div>

                  {/* Swatch Info */}
                  <div className="overflow-hidden">
                    <div className="text-xs font-bold text-white truncate">
                      {swatch.name}
                    </div>
                    <div className="text-[10px] text-white/50 font-mono">
                      {swatch.code}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

    </div>
  );
};

