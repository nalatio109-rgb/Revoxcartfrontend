import React, { useState, useEffect, useRef } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  CheckCircle2,
  ZoomIn,
  X,
  Maximize2
} from 'lucide-react';
import './rims-hero.css';

const SLIDES = [
  {
    id: 1,
    layout: 'text-left', // text on left, prominent enlarged cockpit on right
    eyebrow: 'REVOX · LUXURY AUTOMOTIVE INTERIOR STUDIO',
    titleLine1: 'Give Your Car',
    titleLine2: 'Wings.',
    brushTarget: 'Wings.',
    subtitle: 'We have over',
    highlightCount: '4 Million',
    subtitleEnd: 'shades and bespoke formulas.',
    subtitleVn: 'Chuyên gia sơn đổi màu & phục hồi nội thất da Nappa, táp-lô xe sang chuẩn OEM Châu Âu.',
    buttonText: 'Discover Studio',
    buttonVn: 'Khám Phá Dịch Vụ',
    image: '/images/hero/interior-transparent.png',
    fullImage: '/images/hero/interior-cockpit.jpg',
    imageAlt: 'Khoang lái xe Range Rover sang trọng da Nappa màu Cognac REVOX (Đã tách nền & phóng to)',
    badge: 'RANGE ROVER · COGNAC LEATHER',
  },
  {
    id: 2,
    layout: 'text-right', // prominent enlarged cockpit on left, text on right
    eyebrow: 'REVOX · DASHBOARD & PLASTICS RESTORATION',
    titleLine1: 'Wheeling and',
    titleLine2: 'Dealing.',
    brushTarget: 'Dealing.',
    subtitle: 'Rock And Roll',
    highlightCount: 'Dreams',
    subtitleEnd: 'Come True.',
    subtitleVn: 'Đặc trị dính nhớt táp-lô xe Đức, tái tạo vân da sần tự nhiên và kháng tia cực tím 85°C.',
    buttonText: 'Discover Studio',
    buttonVn: 'Khám Phá Dịch Vụ',
    image: '/images/hero/interior-transparent.png',
    fullImage: '/images/hero/interior-cockpit.jpg',
    imageAlt: 'Nội thất khoang lái xe sang chuẩn REVOX (Đã tách nền & phóng to)',
    badge: 'OEM LEATHER & DASHBOARD CRAFT',
  },
];

const VALUE_PROPS = [
  {
    num: '1',
    eyebrow: 'Find Your',
    title: 'Perfect Match',
    desc: 'Hơn 60+ công thức màu da OEM, pha màu vi tính chính xác 100% theo mã code xe của bạn.',
    icon: ShieldCheck,
  },
  {
    num: '2',
    eyebrow: 'Fast & Pure',
    title: 'Water-based Tech',
    desc: 'Hệ sơn gốc nước 100% không mùi hóa chất độc hại, thân thiện sức khỏe và bảo vệ môi trường.',
    icon: Sparkles,
  },
  {
    num: '3',
    eyebrow: 'Professional',
    title: '3-Year Warranty',
    desc: 'Bảo hành 03 năm không bong tróc, phai màu; bảo toàn 100% độ mềm mại và đàn hồi tự nhiên.',
    icon: CheckCircle2,
  },
];

export const RimsHeroSlider = ({ onOpenConsultation }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isZoomOpen, setIsZoomOpen] = useState(false);
  const timerRef = useRef(null);

  // Auto-slide every 6 seconds unless hovered or zoom modal open
  useEffect(() => {
    if (isHovered || isZoomOpen) return;
    timerRef.current = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
    }, 6000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isHovered, isZoomOpen]);

  // Escape key handler for zoom modal
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isZoomOpen) {
        setIsZoomOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isZoomOpen]);

  const goToPrev = () => {
    setCurrentSlide((prev) => (prev === 0 ? SLIDES.length - 1 : prev - 1));
  };

  const goToNext = () => {
    setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
  };

  const slide = SLIDES[currentSlide];

  return (
    <div
      className="rims-hero-root relative w-full overflow-hidden select-none bg-[#121315]"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* ======================================================== */}
      {/* 1. CINEMATIC HERO SLIDER SECTION                         */}
      {/* ======================================================== */}
      <section className="relative min-h-[660px] sm:min-h-[750px] lg:min-h-[820px] flex items-center justify-center overflow-hidden py-12 lg:py-16">
        {/* Authentic Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center transition-all duration-1000 scale-105"
          style={{
            backgroundImage: "url('/images/hero-rims/slider-bg.jpg')",
          }}
        />

        {/* Ambient Dark Gradient Overlays for Readability & Contrast */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/92 via-black/65 to-black/92" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#121315] via-transparent to-black/60" />

        {/* REVOX Signature Red Ambient Radial Glow */}
        <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[800px] h-[600px] bg-[#C91F2C]/18 rounded-full blur-[180px] pointer-events-none" />

        {/* Main Content Container (Wide layout to allow massive image) */}
        <div className="relative z-10 w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12">
          <div
            key={slide.id}
            className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-center ${
              slide.layout === 'text-right' ? 'lg:flex-row-reverse' : ''
            }`}
          >
            {/* TEXT COLUMN (Dedicated 5-6 columns) */}
            <div
              className={`lg:col-span-5 xl:col-span-5 space-y-6 text-left ${
                slide.layout === 'text-right'
                  ? 'lg:order-2 lg:pl-8 slide-enter-right'
                  : 'lg:order-1 slide-enter-left'
              }`}
            >
              {/* Eyebrow Pill in REVOX Red */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#C91F2C]/10 border border-[#C91F2C]/35 text-[#FF4D5E] text-xs font-bold tracking-widest uppercase">
                <span className="w-2 h-2 rounded-full bg-[#C91F2C] animate-pulse shadow-[0_0_8px_#C91F2C]" />
                <span>{slide.eyebrow}</span>
              </div>

              {/* Main Headline (Exact Typography with REVOX Red Brush) */}
              <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-[72px] xl:text-[80px] font-black uppercase tracking-tight text-white leading-[1.04]">
                {slide.titleLine1}{' '}
                <br className="hidden sm:inline" />
                <span className="relative inline-block mt-1 sm:mt-2">
                  <span className="relative z-10 font-black text-white">
                    {slide.titleLine2}
                  </span>
                  {/* REVOX Red Brush Stroke Underline Accent Image */}
                  <img
                    src="/images/hero-rims/brush-red.png"
                    alt=""
                    className="absolute left-1/2 -translate-x-1/2 -bottom-2 sm:-bottom-4 w-[115%] max-w-none pointer-events-none select-none z-0 opacity-95 filter drop-shadow-[0_2px_12px_rgba(201,31,44,0.65)]"
                  />
                </span>
              </h1>

              {/* Subtitle */}
              <div className="space-y-2 pt-1">
                <p className="text-lg sm:text-2xl md:text-3xl font-light text-white/80 leading-snug">
                  {slide.subtitle}{' '}
                  <strong className="font-extrabold text-[#FF4D5E] underline decoration-[#C91F2C]/60 decoration-2 underline-offset-4">
                    {slide.highlightCount}
                  </strong>{' '}
                  {slide.subtitleEnd}
                </p>
                <p className="text-sm sm:text-base text-white/60 font-normal max-w-lg leading-relaxed">
                  {slide.subtitleVn}
                </p>
              </div>

              {/* CTA Action Buttons in REVOX Red */}
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() =>
                    onOpenConsultation &&
                    onOpenConsultation({ name: `Tư vấn nội thất: ${slide.badge}` })
                  }
                  className="rims-btn-primary px-8 sm:px-10 py-4 rounded-none text-base sm:text-lg uppercase tracking-wider flex items-center gap-3 shadow-xl cursor-pointer"
                >
                  <span>{slide.buttonText}</span>
                  <ArrowRight className="w-5 h-5 stroke-[2.5]" />
                </button>

                <button
                  type="button"
                  onClick={() => setIsZoomOpen(true)}
                  className="px-5 py-4 rounded-none border border-white/20 hover:border-[#C91F2C] text-white/80 hover:text-white hover:bg-white/5 text-sm sm:text-base font-semibold uppercase tracking-wider transition-all flex items-center gap-2 cursor-pointer"
                  title="Phóng to ảnh toàn màn hình"
                >
                  <Maximize2 className="w-4 h-4 text-[#FF4D5E]" />
                  <span>Phóng To Chi Tiết</span>
                </button>
              </div>
            </div>

            {/* PROMINENT ENLARGED FLOATING COCKPIT COLUMN (EXPANDED TO 7 COLS) */}
            <div
              className={`lg:col-span-7 xl:col-span-7 flex flex-col items-center justify-center relative ${
                slide.layout === 'text-right'
                  ? 'lg:order-1 slide-enter-left'
                  : 'lg:order-2 slide-enter-right'
              }`}
            >
              {/* Massive Container with Scaled Car Cabin */}
              <div className="relative w-full max-w-[650px] sm:max-w-[780px] md:max-w-[880px] lg:max-w-[950px] xl:max-w-[1080px] flex items-center justify-center py-6 sm:py-10">
                
                {/* Clickable Image Wrapper to Zoom In */}
                <div
                  onClick={() => setIsZoomOpen(true)}
                  className="relative w-full cursor-zoom-in group"
                  title="Bấm để phóng to chi tiết khoang lái"
                >
                  {/* Floating Transparent Car Cockpit Image - Significantly Enlarged */}
                  <img
                    src={slide.image}
                    alt={slide.imageAlt}
                    className="rim-floating w-full h-auto max-h-[520px] sm:max-h-[620px] lg:max-h-[700px] object-contain scale-110 sm:scale-120 md:scale-125 lg:scale-130 xl:scale-135 2xl:scale-140 filter drop-shadow-[0_30px_70px_rgba(0,0,0,0.98)] select-none pointer-events-none transition-transform duration-700"
                    draggable={false}
                  />

                  {/* Zoom Hint Icon Pill (Fades in on hover) */}
                  <div className="absolute bottom-2 right-4 sm:bottom-4 sm:right-10 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 px-3 py-1.5 rounded-full bg-black/85 backdrop-blur-md border border-white/20 text-white text-xs font-bold flex items-center gap-1.5 shadow-2xl">
                    <ZoomIn className="w-3.5 h-3.5 text-[#FF4D5E]" />
                    <span>Bấm để phóng to</span>
                  </div>
                </div>

                {/* Extended Ground Shadow Beneath Massive Car */}
                <div className="rim-shadow absolute -bottom-8 sm:-bottom-12 w-[95%] h-10 sm:h-16 bg-black/85 rounded-full blur-2xl pointer-events-none" />

                {/* Floating Spec Badge in REVOX Red */}
                <div className="absolute top-0 right-2 sm:top-2 sm:right-6 lg:-top-4 lg:right-10 z-10 px-4 py-2 rounded-full bg-black/90 backdrop-blur-md border border-[#C91F2C]/70 text-xs sm:text-sm font-bold text-[#FF4D5E] tracking-wider uppercase shadow-2xl flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#C91F2C] animate-pulse shadow-[0_0_8px_#C91F2C]" />
                  <span>{slide.badge}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* PREVIOUS & NEXT NAVIGATION BUTTONS */}
        <button
          type="button"
          onClick={goToPrev}
          aria-label="Previous Slide"
          className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 sm:w-13 sm:h-13 rounded-full bg-black/50 hover:bg-[#C91F2C] text-white border border-white/15 hover:border-[#C91F2C] flex items-center justify-center backdrop-blur-md transition-all shadow-xl active:scale-95 cursor-pointer"
        >
          <ChevronLeft className="w-6 h-6 stroke-[2.5]" />
        </button>

        <button
          type="button"
          onClick={goToNext}
          aria-label="Next Slide"
          className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 sm:w-13 sm:h-13 rounded-full bg-black/50 hover:bg-[#C91F2C] text-white border border-white/15 hover:border-[#C91F2C] flex items-center justify-center backdrop-blur-md transition-all shadow-xl active:scale-95 cursor-pointer"
        >
          <ChevronRight className="w-6 h-6 stroke-[2.5]" />
        </button>

        {/* PAGINATION BULLET DOTS */}
        <div className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 z-20 flex items-center gap-3">
          {SLIDES.map((s, index) => {
            const isActive = currentSlide === index;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => setCurrentSlide(index)}
                aria-label={`Go to slide ${index + 1}`}
                className={`transition-all duration-300 rounded-full cursor-pointer ${
                  isActive
                    ? 'w-10 h-3 bg-[#C91F2C] shadow-[0_0_14px_rgba(201,31,44,0.9)]'
                    : 'w-3 h-3 bg-white/30 hover:bg-white/60'
                }`}
              />
            );
          })}
        </div>
      </section>

      {/* ======================================================== */}
      {/* 2. FULLSCREEN HIGH-RES LIGHTBOX / ZOOM MODAL             */}
      {/* ======================================================== */}
      {isZoomOpen && (
        <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-2xl flex items-center justify-center p-4 sm:p-8 animate-fade-in">
          {/* Close Button */}
          <button
            type="button"
            onClick={() => setIsZoomOpen(false)}
            className="absolute top-6 right-6 z-50 p-3 rounded-full bg-white/10 hover:bg-[#C91F2C] text-white hover:text-white border border-white/20 transition-all cursor-pointer shadow-2xl"
            title="Đóng (Esc)"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Fullscreen Content Card */}
          <div className="relative max-w-6xl w-full flex flex-col items-center">
            <div className="relative w-full max-h-[85vh] rounded-2xl sm:rounded-3xl overflow-hidden border-2 border-white/20 shadow-[0_30px_90px_rgba(0,0,0,0.95)] bg-black">
              <img
                src={slide.fullImage || slide.image}
                alt={slide.imageAlt}
                className="w-full h-auto max-h-[82vh] object-contain mx-auto select-none"
              />
              <div className="absolute bottom-0 inset-x-0 p-4 sm:p-6 bg-gradient-to-t from-black/90 via-black/50 to-transparent flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-left">
                <div>
                  <div className="text-base sm:text-lg font-black text-white flex items-center gap-2">
                    <span>Khoang Lái Range Rover Cao Cấp</span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-[#C91F2C] text-white">
                      OEM NAPPA
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-white/70 mt-1">
                    Độ hoàn thiện bề mặt da Nappa bò Cognac, táp-lô vân gỗ và từng đường kim mũi chỉ chuẩn OEM.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setIsZoomOpen(false);
                    if (onOpenConsultation) {
                      onOpenConsultation({ name: 'Tư vấn đổi màu khoang lái Range Rover' });
                    }
                  }}
                  className="px-6 py-2.5 rounded-none bg-[#C91F2C] hover:bg-white hover:text-[#C91F2C] text-white text-xs sm:text-sm font-bold uppercase tracking-wider transition-all cursor-pointer shadow-xl shrink-0"
                >
                  Báo Giá Chi Tiết
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* 3. THREE-COLUMN VALUE PROPS STRIP (REVOX RED ACCENT)     */}
      {/* ======================================================== */}
      <section className="relative z-10 bg-[#161719] border-t border-b border-white/[0.08] py-8 sm:py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {VALUE_PROPS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.num}
                className="relative overflow-hidden p-6 sm:p-8 rounded-2xl bg-[#1b1d20] border border-white/[0.07] hover:border-[#C91F2C]/60 transition-all duration-300 group hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(0,0,0,0.6)] text-left"
              >
                {/* Giant Watermark Number */}
                <span className="absolute -top-6 -right-2 text-[120px] sm:text-[140px] font-black text-white/[0.03] group-hover:text-[#C91F2C]/[0.10] transition-colors select-none pointer-events-none leading-none">
                  {item.num}
                </span>

                {/* Top Badge Number in REVOX Red */}
                <div className="flex items-center justify-between mb-4">
                  <div className="w-11 h-11 rounded-xl bg-[#C91F2C] text-white font-black text-xl flex items-center justify-center shadow-lg group-hover:scale-110 shadow-[0_4px_15px_rgba(201,31,44,0.4)] transition-transform">
                    {item.num}
                  </div>
                  <Icon className="w-6 h-6 text-[#C91F2C]/60 group-hover:text-[#FF4D5E] transition-colors" />
                </div>

                {/* Subtitle / Eyebrow */}
                <p className="text-sm uppercase tracking-widest text-white/50 font-light mb-1">
                  {item.eyebrow}
                </p>

                {/* Main Feature Title */}
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white group-hover:text-[#FF4D5E] transition-colors mb-3">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="text-xs sm:text-sm text-white/60 leading-relaxed relative z-10">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};

export default RimsHeroSlider;
