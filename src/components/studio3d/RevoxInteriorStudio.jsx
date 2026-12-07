import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Droplets,
  Check,
  X,
  SlidersHorizontal,
  ChevronRight,
  PhoneCall,
  Maximize2,
  Minimize2,
  RotateCcw,
  Layers,
  Wrench,
  CheckCircle2,
  Clock,
  ArrowLeft
} from 'lucide-react';
import { RevoxLogo } from '../common/RevoxLogo';
import { ConsultationModal } from '../../layouts/ConsultationModal';

// 6 OEM Luxury Leather Color Swatches
export const LEATHER_PALETTE = [
  {
    id: 'cognac-brown',
    name: 'Cognac Brown',
    hex: '#9B603D',
    filterHue: 'sepia(0.6) saturate(1.8) hue-rotate(-15deg)',
    desc: 'Tone nâu da bò sang trọng, ấm cúng nguyên bản OEM'
  },
  {
    id: 'burgundy-red',
    name: 'Burgundy Red',
    hex: '#692F3B',
    filterHue: 'sepia(0.5) saturate(2.0) hue-rotate(310deg)',
    desc: 'Đỏ rượu vang quý tộc, nổi bật đẳng cấp xe thể thao'
  },
  {
    id: 'obsidian-black',
    name: 'Obsidian Black',
    hex: '#171717',
    filterHue: 'brightness(0.65) contrast(1.2) saturate(0.2)',
    desc: 'Đen nhung sâu thẳm, chống bám bụi và chống bóng dầu'
  },
  {
    id: 'graphite-grey',
    name: 'Graphite Grey',
    hex: '#55565A',
    filterHue: 'saturate(0.15) brightness(0.85)',
    desc: 'Xám than chì hiện đại, tối giản công nghệ cao'
  },
  {
    id: 'ivory-cream',
    name: 'Ivory Cream',
    hex: '#E7DDCA',
    filterHue: 'sepia(0.4) brightness(1.25) saturate(0.8)',
    desc: 'Kem ngà thanh lịch, sáng thoáng khoang lái siêu sang'
  },
  {
    id: 'saddle-tan',
    name: 'Saddle Tan',
    hex: '#B58A60',
    filterHue: 'sepia(0.7) saturate(1.5) hue-rotate(0deg)',
    desc: 'Nâu yên ngựa cổ điển, ấm áp tự nhiên phong cách Anh Quốc'
  }
];

// 4 Interactive Interior Hotspots
export const INTERIOR_HOTSPOTS = [
  {
    id: 'seats',
    title: 'Ghế da Nappa',
    subtitle: 'Sơn đổi màu & Phục hồi nứt sờn',
    category: 'LEATHER CRAFT',
    tag: 'DL-1 Water-based',
    x: 32, // Percent x
    y: 62, // Percent y
    shortDesc: 'Xóa triệt để nứt chân chim, khử ố bẩn và bảo toàn 100% độ mềm mại tự nhiên.',
    details: {
      headline: 'Phục Hồi & Sơn Đổi Màu Ghế Da Nappa Cao Cấp',
      intro: 'Ghế ngồi là vị trí chịu ma sát và tải trọng lớn nhất trong xe. Giải pháp sơn da gốc nước REVOX DL-1 thẩm thấu sâu vào thớ sợi, liên kết phân tử dẻo dai giúp ghế đàn hồi êm ái mà không bị khô cứng hay bong vảy.',
      steps: [
        {
          num: '01',
          name: 'Vệ sinh & Tẩy dầu sâu',
          desc: 'Dùng dung dịch 403D loại bỏ cặn bẩn, mồ hôi và silicon tích tụ lâu năm trong lỗ chân lông da.'
        },
        {
          num: '02',
          name: 'Điền đầy vết nứt (Leather Filler)',
          desc: 'Bả vá vi sợi 1230D vá liền các vết rạn nứt chân chim, giữ nguyên cấu trúc vân da nguyên bản.'
        },
        {
          num: '03',
          name: 'Phun sơn màu gốc nước DL-1',
          desc: 'Sử dụng súng phun béc siêu mịn 0.8mm trải đều lớp màu nano bám dính siêu bền chuẩn OEM.'
        },
        {
          num: '04',
          name: 'Phủ bóng mờ Topcoat bảo vệ',
          desc: 'Khóa màu chống tia UV, kháng mồ hôi tay, chống cọ xát cơ học với bảo hành 03 năm.'
        }
      ],
      specs: [
        { label: 'Hệ sơn', value: 'Gốc nước 100% Water-based PU' },
        { label: 'Thời gian thi công', value: '6 - 8 giờ hoàn thiện' },
        { label: 'Độ bền bám dính', value: 'Tiêu chuẩn OEM Automotive' },
        { label: 'Chính sách bảo hành', value: '03 năm bong tróc & phai màu' }
      ]
    }
  },
  {
    id: 'steering',
    title: 'Vô lăng & Cần số',
    subtitle: 'Sơn phục hồi & Kháng mồ hôi tay',
    category: 'TOUCH POINT',
    tag: 'Satin Topcoat',
    x: 23,
    y: 45,
    shortDesc: 'Xử lý bóng nhờn, sờn da vô lăng, phủ lớp satin mờ chống trơn trượt mồ hôi tay.',
    details: {
      headline: 'Phục Hồi Vô Lăng & Cần Số — Chống Trơn Trượt Mồ Hôi Tay',
      intro: 'Vô lăng là điểm tiếp xúc trực tiếp mỗi ngày của người lái. Công nghệ REVOX tạo ra bề mặt satin mờ mịn màng, chống bám mồ hôi axit, ngăn chặn tình trạng bóng nhẫy và bong tróc lớp da bề mặt.',
      steps: [
        {
          num: '01',
          name: 'Khử khuẩn & Tẩy nhờn axit',
          desc: 'Làm sạch sâu các vết mồ hôi tay ăn mòn lâu ngày trên vành vô lăng bằng hóa chất 201G.'
        },
        {
          num: '02',
          name: 'Xử lý nhám & Tái tạo cốt da',
          desc: 'Chà nhám bề mặt hạt mịn P800, tạo độ nhám mịn lý tưởng cho liên kết sơn.'
        },
        {
          num: '03',
          name: 'Sơn phủ vi hạt dẻo dai',
          desc: 'Phun lớp sơn đặc dụng chịu nhiệt và chống xoay miết lòng bàn tay liên tục.'
        },
        {
          num: '04',
          name: 'Phủ lớp hoàn thiện Matte/Satin',
          desc: 'Khôi phục độ bám cầm lái chắc tay, chống tia cực tím từ kính lái chiếu vào.'
        }
      ],
      specs: [
        { label: 'Hệ sơn', value: 'Công nghệ da dẻo Polymer' },
        { label: 'Độ bám xúc giác', value: 'Satin Grip chống trượt' },
        { label: 'Kháng mồ hôi axit', value: 'Đạt chuẩn kiểm định ISO' },
        { label: 'Bảo hành', value: '03 năm không bóng nhẫy' }
      ]
    }
  },
  {
    id: 'dashboard',
    title: 'Bảng Táp-lô & Táp-li',
    subtitle: 'Sơn nhựa nhám VPL khử dính nhớt',
    category: 'PLASTIC RESTORE',
    tag: 'VPL Anti-Stick',
    x: 52,
    y: 36,
    shortDesc: 'Đặc trị triệt để tình trạng nhựa bị chảy keo dính nhớt trên xe châu Âu, khôi phục sần zin.',
    details: {
      headline: 'Sơn Nhựa Nhám VPL — Đặc Trị Triệt Để Táp-lô Chảy Dính',
      intro: 'Khí hậu nóng ẩm Việt Nam khiến lớp cao su non trên táp-lô và táp-li xe châu Âu (BMW, Mercedes, Audi, Porsche...) bị phân rã dính nhớt. Sơn nhựa chuyên dụng REVOX VPL xử lý tận gốc, trả lại bề mặt khô ráo, sần mịn vĩnh viễn.',
      steps: [
        {
          num: '01',
          name: 'Tẩy bỏ lớp cao su non thoái hóa',
          desc: 'Dùng dung môi chuyên biệt bóc tách hoàn toàn lớp nhựa chảy dính xuống tới phôi nhựa nguyên bản.'
        },
        {
          num: '02',
          name: 'Phủ lót tăng bám chuyên dụng LPP',
          desc: 'Tạo liên kết hóa học bám dính siêu chắc trên các loại nhựa khó tính như PP, POM, ABS.'
        },
        {
          num: '03',
          name: 'Phun sơn nhựa nhám REVOX VPL',
          desc: 'Tạo lại hạt sần sần tự nhiên của bề mặt táp-lô xe sang theo đúng thông số nhà máy.'
        },
        {
          num: '04',
          name: 'Sấy nhiệt đóng rắn',
          desc: 'Tăng cường độ cứng bề mặt, kháng trầy xước móng tay và chịu nhiệt độ cabin lên đến 85°C.'
        }
      ],
      specs: [
        { label: 'Dòng sơn', value: 'REVOX VPL Nhựa nhám cao cấp' },
        { label: 'Khả năng chịu nhiệt', value: 'Lên đến 85°C chống nắng kính' },
        { label: 'Hiện tượng dính keo', value: 'Khử triệt để 100% vĩnh viễn' },
        { label: 'Bảo hành', value: '03 năm không chảy nhớt' }
      ]
    }
  },
  {
    id: 'color-palette',
    title: 'Bảng màu sơn nội thất',
    subtitle: '6 Gam màu da OEM thượng lưu',
    category: 'COLOR COLLECTION',
    tag: 'OEM Formula',
    x: 74,
    y: 54,
    shortDesc: 'Bấm để mở khay chọn màu da nội thất và trải nghiệm thay đổi sắc thái khoang lái.',
    isPaletteToggle: true
  }
];

export const RevoxInteriorStudio = () => {
  // Active Color
  const [activeColorId, setActiveColorId] = useState('cognac-brown');
  const activeColor = LEATHER_PALETTE.find(c => c.id === activeColorId) || LEATHER_PALETTE[0];

  // Visual View Mode: 'refinished' (100% new) | 'split' (Before/After) | 'worn' (Original worn)
  const [viewMode, setViewMode] = useState('refinished');

  // Split Slider Position (0 to 100 percent)
  const [splitPos, setSplitPos] = useState(50);
  const isDraggingSplitRef = useRef(false);

  // Active Hotspot Hover / Selection
  const [hoveredHotspot, setHoveredHotspot] = useState(null);
  const [activeDetailPoint, setActiveDetailPoint] = useState(null);

  // Appearance Palette Dock Toggle
  const [isPaletteDockOpen, setIsPaletteDockOpen] = useState(false);

  // Consultation Modal
  const [isConsultationOpen, setIsConsultationOpen] = useState(false);
  const [selectedComponentForQuote, setSelectedComponentForQuote] = useState(null);

  // Fullscreen state
  const [isFullscreen, setIsFullscreen] = useState(false);
  const studioContainerRef = useRef(null);

  // Keyboard shortcut for Escape
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (activeDetailPoint) {
          setActiveDetailPoint(null);
        } else if (isPaletteDockOpen) {
          setIsPaletteDockOpen(false);
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeDetailPoint, isPaletteDockOpen]);

  // Handle Hotspot Click
  const handleHotspotClick = (spot) => {
    if (spot.isPaletteToggle) {
      setIsPaletteDockOpen(!isPaletteDockOpen);
      setActiveDetailPoint(null);
    } else {
      setActiveDetailPoint(spot);
      setIsPaletteDockOpen(false);
    }
  };

  // Open Quote Modal
  const handleOpenQuoteForComponent = (compTitle) => {
    setSelectedComponentForQuote(compTitle);
    setIsConsultationOpen(true);
  };

  // Toggle Fullscreen
  const handleToggleFullscreen = () => {
    if (!document.fullscreenElement) {
      studioContainerRef.current?.requestFullscreen().catch(() => {});
      setIsFullscreen(true);
    } else {
      document.exitFullscreen().catch(() => {});
      setIsFullscreen(false);
    }
  };

  return (
    <div
      ref={studioContainerRef}
      className="min-h-screen bg-[#0B0D10] text-[#F5F4F1] font-sans flex flex-col justify-between selection:bg-[#C58A52] selection:text-[#0B0D10] relative overflow-x-hidden"
    >
      {/* Background Studio Gradients */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0B0D10] via-[#14171C] to-[#0B0D10] pointer-events-none" />
      <div
        className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[900px] h-[450px] rounded-full blur-[160px] opacity-20 pointer-events-none transition-colors duration-700"
        style={{ backgroundColor: activeColor.hex }}
      />

      {/* ======================================================== */}
      {/* 1. TOP HEADER & NAVIGATION BAR                            */}
      {/* ======================================================== */}
      <header className="relative z-30 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-5 pb-3">
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          
          {/* Logo & Category Breadcrumb */}
          <div className="flex items-center gap-4">
            <Link to="/" className="flex items-center group">
              <RevoxLogo variant="white" className="h-8 sm:h-9 w-auto" />
            </Link>
            <div className="hidden md:flex items-center gap-2 text-xs text-white/40 pl-4 border-l border-white/10">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C58A52] animate-pulse" />
              <span className="font-bold tracking-widest uppercase text-white/80">
                INTERIOR PAINT LAB
              </span>
              <span>·</span>
              <span className="text-white/60">Bản Trải Nghiệm Tương Tác Chuẩn OEM</span>
            </div>
          </div>

          {/* Top Actions: Back to Home & Consultation */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleToggleFullscreen}
              className="p-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white/70 hover:text-white transition-all hidden sm:flex items-center justify-center"
              title={isFullscreen ? 'Thu nhỏ' : 'Toàn màn hình'}
            >
              {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={() => {
                setSelectedComponentForQuote('Toàn bộ khoang nội thất');
                setIsConsultationOpen(true);
              }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider text-[#101214] bg-gradient-to-r from-[#C58A52] to-[#E6C49B] hover:brightness-110 transition-all shadow-[0_0_20px_rgba(197,138,82,0.4)] active:scale-95"
            >
              <PhoneCall className="w-3.5 h-3.5" />
              <span>Nhận Tư Vấn</span>
            </button>

            <Link
              to="/"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold text-white/70 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 transition-all"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Về Trang Chủ</span>
            </Link>
          </div>

        </div>
      </header>

      {/* ======================================================== */}
      {/* 2. MAIN INTERACTIVE STUDIO CONTENT                       */}
      {/* ======================================================== */}
      <main className="relative z-20 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-4 sm:py-6 flex-1 flex flex-col justify-center">
        
        {/* Title Bar & Mode Switcher Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-4">
          <div className="space-y-1 text-left">
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-white/[0.06] border border-white/[0.1] text-[10px] font-bold text-[#E6C49B] uppercase tracking-wider">
              <span>MÔ HÌNH KHOANG LÁI Ô TÔ TƯƠNG TÁC</span>
            </div>
            <h1 className="text-xl sm:text-2xl lg:text-3xl font-black uppercase tracking-tight text-white">
              SƠN NỘI THẤT Ô TÔ —{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#C58A52] via-[#E6C49B] to-[#C58A52]">
                ĐỔI MÀU & PHỤC HỒI NGUYÊN BẢN
              </span>
            </h1>
            <p className="text-xs sm:text-sm text-white/60 max-w-2xl font-normal leading-relaxed">
              Bấm trực tiếp vào các điểm tròn trên khoang lái để xem quy trình sơn phục hồi chuyên sâu hoặc tùy chọn màu da chuẩn OEM.
            </p>
          </div>

          {/* View Mode Switcher Pills */}
          <div className="flex items-center gap-1.5 p-1 rounded-xl bg-black/60 backdrop-blur-md border border-white/10 self-start md:self-end">
            <button
              type="button"
              onClick={() => setViewMode('refinished')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold tracking-wider uppercase transition-all ${
                viewMode === 'refinished'
                  ? 'bg-gradient-to-r from-[#C58A52] to-[#E6C49B] text-[#111315] shadow-md'
                  : 'text-white/70 hover:text-white'
              }`}
            >
              <span>Sau Phục Hồi</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('split')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold tracking-wider uppercase transition-all ${
                viewMode === 'split'
                  ? 'bg-[#C58A52] text-[#111315] shadow-md'
                  : 'text-white/70 hover:text-white'
              }`}
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Trước & Sau (Split)</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('worn')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold tracking-wider uppercase transition-all ${
                viewMode === 'worn'
                  ? 'bg-white/20 text-white shadow-md'
                  : 'text-white/50 hover:text-white'
              }`}
            >
              <span>Da Cũ Nguyên Bản</span>
            </button>
          </div>
        </div>

        {/* ======================================================== */}
        {/* 3. THE 16:9 FRAMED INTERACTIVE VEHICLE CABIN SCENE       */}
        {/* ======================================================== */}
        <div className="relative w-full aspect-[16/9] sm:aspect-[16/9] rounded-2xl sm:rounded-3xl border-2 sm:border-[3px] border-white/20 shadow-[0_25px_80px_rgba(0,0,0,0.85)] overflow-hidden bg-[#101215] group">
          
          {/* Main Visual Image Layer */}
          <div className="relative w-full h-full overflow-hidden">
            
            {/* Layer A: Base High-Resolution Luxury Car Interior Image */}
            <img
              src="/images/about/hero.jpg"
              alt="Khoang lái nội thất ô tô REVOX"
              className={`w-full h-full object-cover transition-all duration-700 ${
                viewMode === 'worn'
                  ? 'grayscale brightness-75 contrast-90'
                  : ''
              }`}
              style={{
                filter: viewMode === 'refinished' ? activeColor.filterHue : undefined
              }}
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = '/images/gia-cong/hero.jpg';
              }}
            />

            {/* Layer B: Split Mode Visual Comparison (Left Worn vs Right Refinished) */}
            {viewMode === 'split' && (
              <div
                className="absolute inset-0 pointer-events-none overflow-hidden"
                style={{
                  clipPath: `polygon(0% 0%, ${splitPos}% 0%, ${splitPos}% 100%, 0% 100%)`
                }}
              >
                {/* Worn Side Image (Dark charcoal, worn, faded) */}
                <img
                  src="/images/about/hero.jpg"
                  alt="Trước khi phục hồi"
                  className="w-full h-full object-cover grayscale brightness-75 contrast-85"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = '/images/gia-cong/hero.jpg';
                  }}
                />
                <div className="absolute inset-0 bg-black/25" />
                
                {/* Before Label Badge */}
                <div className="absolute top-4 left-4 z-20 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/10 text-[10px] font-bold text-white/80 uppercase tracking-wider flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-red-500/80" />
                  <span>TRƯỚC: Da cũ sờn ố, rạn nứt</span>
                </div>
              </div>
            )}

            {/* After Label Badge in Split Mode */}
            {viewMode === 'split' && (
              <div className="absolute top-4 right-4 z-20 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/10 text-[10px] font-bold text-[#E6C49B] uppercase tracking-wider flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#C58A52] animate-pulse" />
                <span>SAU: REVOX {activeColor.name}</span>
              </div>
            )}

            {/* Glowing Laser Spray Divider Line in Split Mode */}
            {viewMode === 'split' && (
              <div
                className="absolute top-0 bottom-0 z-30 w-1 bg-gradient-to-b from-[#C58A52] via-[#E6C49B] to-[#C58A52] shadow-[0_0_15px_#C58A52] cursor-ew-resize pointer-events-auto"
                style={{ left: `${splitPos}%`, transform: 'translateX(-50%)' }}
                onMouseDown={() => { isDraggingSplitRef.current = true; }}
                onTouchStart={() => { isDraggingSplitRef.current = true; }}
              >
                {/* Drag Handle Knob */}
                <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 left-1/2 w-8 h-8 rounded-full bg-[#C58A52] text-[#101214] border-2 border-white flex items-center justify-center shadow-lg active:scale-95">
                  <SlidersHorizontal className="w-4 h-4" />
                </div>
              </div>
            )}

            {/* Subtle Gradient Vignette around edges */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30 pointer-events-none" />

            {/* ==================================================== */}
            {/* 4 INTERACTIVE HOTSPOTS ON THE COCKPIT IMAGE          */}
            {/* ==================================================== */}
            {INTERIOR_HOTSPOTS.map((spot) => {
              const isHovered = hoveredHotspot?.id === spot.id;
              const isSelected = activeDetailPoint?.id === spot.id || (spot.isPaletteToggle && isPaletteDockOpen);

              return (
                <div
                  key={spot.id}
                  className="absolute z-30 transition-transform duration-300"
                  style={{
                    left: `${spot.x}%`,
                    top: `${spot.y}%`,
                    transform: 'translate(-50%, -50%)'
                  }}
                  onMouseEnter={() => setHoveredHotspot(spot)}
                  onMouseLeave={() => setHoveredHotspot(null)}
                >
                  <div className="relative group">
                    {/* Hotspot Target Button */}
                    <button
                      type="button"
                      onClick={() => handleHotspotClick(spot)}
                      className={`relative w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center transition-all duration-300 ${
                        isSelected
                          ? 'bg-[#C58A52] text-black shadow-[0_0_25px_#C58A52] scale-110'
                          : 'bg-[rgba(16,18,22,0.85)] text-white hover:bg-[#C58A52] hover:text-black border border-white/30 shadow-xl hover:scale-110'
                      }`}
                      aria-label={spot.title}
                    >
                      {/* Animated Ping Ring */}
                      <span className="absolute inset-0 rounded-full border-2 border-[#C58A52]/60 animate-ping pointer-events-none" />
                      
                      {/* Plus Icon or Check */}
                      {isSelected ? (
                        <Check className="w-5 h-5 stroke-[3]" />
                      ) : (
                        <span className="text-sm font-black">+</span>
                      )}
                    </button>

                    {/* Desktop Hover Tooltip Card */}
                    <div
                      className={`absolute left-1/2 -translate-x-1/2 bottom-full mb-3 pointer-events-none transition-all duration-200 w-56 sm:w-64 p-3 rounded-2xl bg-[rgba(15,17,20,0.92)] backdrop-blur-xl border border-white/15 shadow-2xl text-left ${
                        isHovered && !activeDetailPoint
                          ? 'opacity-100 translate-y-0 visible'
                          : 'opacity-0 translate-y-2 invisible'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1 mb-1">
                        <span className="text-[9px] font-black tracking-widest text-[#C58A52] uppercase">
                          {spot.category}
                        </span>
                        <span className="px-1.5 py-0.5 rounded text-[8px] font-mono bg-white/10 text-white/80">
                          {spot.tag}
                        </span>
                      </div>
                      <div className="text-xs font-bold text-white">
                        {spot.title}
                      </div>
                      <div className="text-[10px] text-white/60 mt-0.5 line-clamp-2 leading-relaxed">
                        {spot.shortDesc}
                      </div>
                      <div className="mt-2 text-[9px] font-bold text-[#E6C49B] flex items-center gap-1">
                        <span>Bấm để xem chi tiết</span>
                        <ChevronRight className="w-3 h-3" />
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}

          </div>

          {/* Current Active Color Tag on Bottom Left of Frame */}
          <div className="absolute bottom-3 left-3 sm:bottom-4 sm:left-4 z-20 flex items-center gap-2 px-3 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 text-xs">
            <div
              className="w-3.5 h-3.5 rounded-full border border-white/30 shadow-sm"
              style={{ backgroundColor: activeColor.hex }}
            />
            <span className="text-white/60 text-[11px]">Màu da:</span>
            <span className="font-bold text-white text-[11px]">{activeColor.name}</span>
          </div>

          {/* Hotspot Guide Hint on Bottom Right */}
          <div className="absolute bottom-3 right-3 sm:bottom-4 sm:right-4 z-20 hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-black/60 backdrop-blur-md border border-white/10 text-[10px] text-white/60">
            <Sparkles className="w-3 h-3 text-[#C58A52]" />
            <span>Chạm các điểm (+) để khám phá kỹ thuật sơn</span>
          </div>
        </div>

        {/* ======================================================== */}
        {/* 4. LEATHER COLOR SWATCH DOCK (FLOATING BELOW FRAME)       */}
        {/* ======================================================== */}
        {isPaletteDockOpen && (
          <div className="mt-4 p-4 sm:p-5 rounded-2xl bg-[rgba(16,19,23,0.92)] backdrop-blur-2xl border border-white/15 shadow-2xl animate-fade-in relative z-30">
            <div className="flex items-center justify-between mb-3 border-b border-white/10 pb-2">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#C58A52]" />
                <span className="text-xs font-black tracking-widest text-[#C58A52] uppercase">
                  BẢNG MÀU SƠN DA NỘI THẤT REVOX (OEM SPEC)
                </span>
              </div>
              <button
                type="button"
                onClick={() => setIsPaletteDockOpen(false)}
                className="p-1 rounded-lg hover:bg-white/10 text-white/60 hover:text-white transition-colors"
                title="Đóng bảng màu (Esc)"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* 6 Color Swatches */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
              {LEATHER_PALETTE.map((color) => {
                const isSelected = activeColorId === color.id;
                return (
                  <button
                    key={color.id}
                    type="button"
                    onClick={() => setActiveColorId(color.id)}
                    className={`flex flex-col items-center p-3 rounded-xl border text-center transition-all ${
                      isSelected
                        ? 'border-[#C58A52] bg-white/[0.08] shadow-[0_0_15px_rgba(197,138,82,0.35)] scale-105'
                        : 'border-white/[0.08] bg-white/[0.02] hover:border-white/20 hover:scale-102'
                    }`}
                  >
                    <div
                      className={`w-10 h-10 rounded-full relative flex items-center justify-center transition-all ${
                        isSelected
                          ? 'ring-2 ring-[#C58A52] shadow-[0_0_12px_rgba(197,138,82,0.6)]'
                          : 'border border-white/20'
                      }`}
                      style={{
                        backgroundColor: color.hex,
                        backgroundImage: 'radial-gradient(circle at 35% 35%, rgba(255,255,255,0.25) 0%, rgba(0,0,0,0.45) 100%)'
                      }}
                    >
                      {isSelected && <Check className="w-4 h-4 text-white stroke-[3]" />}
                    </div>
                    <span className="text-xs font-bold text-white mt-2 truncate max-w-[110px]">
                      {color.name}
                    </span>
                    <span className="text-[10px] text-white/50 line-clamp-1 mt-0.5">
                      {color.desc}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* ======================================================== */}
        {/* 5. TECHNICAL DETAIL PANEL (WHEN A COMPONENT IS CLICKED)   */}
        {/* ======================================================== */}
        {activeDetailPoint && activeDetailPoint.details && (
          <div className="mt-4 p-5 sm:p-7 rounded-3xl bg-[rgba(16,19,23,0.96)] backdrop-blur-2xl border border-white/15 shadow-2xl text-left animate-fade-in relative z-30">
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4 mb-5">
              <div>
                <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-[#C58A52]/10 border border-[#C58A52]/30 text-[10px] font-black text-[#E6C49B] uppercase tracking-wider mb-2">
                  <Wrench className="w-3 h-3 text-[#C58A52]" />
                  <span>QUY TRÌNH THI CÔNG REVOX CHUẨN OEM</span>
                </div>
                <h2 className="text-lg sm:text-2xl font-black text-white">
                  {activeDetailPoint.details.headline}
                </h2>
                <p className="text-xs sm:text-sm text-white/70 mt-1.5 max-w-3xl leading-relaxed">
                  {activeDetailPoint.details.intro}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setActiveDetailPoint(null)}
                className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-white/70 hover:text-white border border-white/10 transition-colors shrink-0"
                title="Đóng chi tiết (Esc)"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* 4-Step Paint Process Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
              {activeDetailPoint.details.steps.map((st) => (
                <div
                  key={st.num}
                  className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.08] hover:border-[#C58A52]/40 transition-all space-y-1.5"
                >
                  <div className="flex items-center justify-between text-xs font-mono font-black text-[#C58A52]">
                    <span>BƯỚC {st.num}</span>
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#C58A52]" />
                  </div>
                  <div className="text-xs sm:text-sm font-bold text-white">
                    {st.name}
                  </div>
                  <p className="text-[11px] text-white/60 leading-relaxed">
                    {st.desc}
                  </p>
                </div>
              ))}
            </div>

            {/* Specs & Actions Footer */}
            <div className="pt-4 border-t border-white/10 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
                {activeDetailPoint.details.specs.map((sp, idx) => (
                  <div key={idx} className="space-y-0.5">
                    <span className="text-[10px] text-white/40 uppercase tracking-wider block">
                      {sp.label}
                    </span>
                    <span className="font-bold text-white text-xs">
                      {sp.value}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setActiveDetailPoint(null)}
                  className="px-4 py-2.5 rounded-xl text-xs font-bold text-white/70 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 transition-all"
                >
                  Đóng lại
                </button>
                <button
                  type="button"
                  onClick={() => handleOpenQuoteForComponent(activeDetailPoint.title)}
                  className="px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider text-[#111315] bg-gradient-to-r from-[#C58A52] to-[#E6C49B] hover:brightness-110 transition-all shadow-md flex items-center gap-1.5"
                >
                  <span>Báo Giá {activeDetailPoint.title}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        )}

      </main>

      {/* ======================================================== */}
      {/* 6. FOOTER: 4 ALIGNED TECHNICAL PILLARS                   */}
      {/* ======================================================== */}
      <footer className="relative z-30 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-6 pb-6 border-t border-white/10 mt-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
          
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <Droplets className="w-4 h-4 text-[#C58A52]" />
              <h3 className="text-xs font-bold text-white uppercase tracking-wider">
                Hệ Sơn Gốc Nước An Toàn
              </h3>
            </div>
            <p className="text-[11px] text-white/50 leading-relaxed">
              100% Water-based Polymer đạt chuẩn VOC Châu Âu, không mùi độc hại, an toàn tuyệt đối cho sức khỏe người ngồi trong xe.
            </p>
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#C58A52]" />
              <h3 className="text-xs font-bold text-white uppercase tracking-wider">
                Độ Bền Tiêu Chuẩn OEM
              </h3>
            </div>
            <p className="text-[11px] text-white/50 leading-relaxed">
              Liên kết phân tử cao phân tử chống nứt gãy cốt da, kháng ma sát và nhiệt độ cao, bảo hành 03 năm không phai màu.
            </p>
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <Layers className="w-4 h-4 text-[#C58A52]" />
              <h3 className="text-xs font-bold text-white uppercase tracking-wider">
                Bảo Toàn Vân Da & Độ Mờ
              </h3>
            </div>
            <p className="text-[11px] text-white/50 leading-relaxed">
              Màng sơn siêu mỏng 0.03mm thẩm thấu hoàn hảo, giữ nguyên 100% độ mềm mại, độ co giãn và cảm giác chạm mịn nguyên bản.
            </p>
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <Wrench className="w-4 h-4 text-[#C58A52]" />
              <h3 className="text-xs font-bold text-white uppercase tracking-wider">
                Chuyển Giao & Vật Tư Garage
              </h3>
            </div>
            <p className="text-[11px] text-white/50 leading-relaxed">
              Cung cấp 36+ mã vật tư chuyên dụng DL-1 & VPL, chuyển giao công nghệ đào tạo kỹ thuật viên phục hồi nội thất chuyên nghiệp.
            </p>
          </div>

        </div>

        {/* Baseline Copyright */}
        <div className="mt-6 pt-4 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-white/40">
          <div>
            © {new Date().getFullYear()} REVOX. Luxury Automotive Interior Refinishing Lab.
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a href="tel:0867626468" className="hover:text-white transition-colors">
              Hotline: 0867.626.468
            </a>
            <span>·</span>
            <a href="tel:0795397519" className="hover:text-white transition-colors">
              0795.397.519
            </a>
            <span>·</span>
            <span>Hệ thống chuyển giao công nghệ toàn quốc</span>
          </div>
        </div>
      </footer>

      {/* ======================================================== */}
      {/* 7. GLOBAL CONSULTATION MODAL                              */}
      {/* ======================================================== */}
      <ConsultationModal
        isOpen={isConsultationOpen}
        onClose={() => setIsConsultationOpen(false)}
        defaultProduct={{
          name: selectedComponentForQuote
            ? `Sơn phục hồi: ${selectedComponentForQuote} (Màu ${activeColor.name})`
            : `Sơn nội thất REVOX (Màu ${activeColor.name})`
        }}
      />
    </div>
  );
};

export default RevoxInteriorStudio;

