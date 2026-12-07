import React from 'react';
import { Link, useOutletContext } from 'react-router-dom';
import { Breadcrumb } from '../../components/common/Breadcrumb';
import { Badge } from '../../components/common/Badge';
import { SectionHeading } from '../../components/common/SectionHeading';
import { solutionsData, applicationProcessSteps } from '../../data/solutionsData';
import { faqData } from '../../data/faqData';
import { Reveal, StaggerContainer } from '../../components/common/Reveal';
import { DarkParticleNetwork } from '../../components/common/DarkParticleNetwork';
import { 
  Wrench, 
  Sparkles, 
  CheckCircle2, 
  ArrowRight, 
  PhoneCall, 
  Package, 
  GraduationCap, 
  Palette,
  Layers 
} from 'lucide-react';
import { companyInfo } from '../../data/companyInfo';

export const SolutionsPage = () => {
  const { onOpenConsultation } = useOutletContext();

  const iconMap = {
    'phuc-hoi-da': Sparkles,
    'gia-cong-son': Wrench,
    'phan-phoi-vat-tu': Package,
    'dao-tao': GraduationCap,
    'doi-mau': Palette,
    'phuc-hoi-nhua': Layers
  };

  // Concise full-meaning copy for Mobile Only (< 640px) — Desktop remains 100% unchanged
  const mobileSolutionsCopy = {
    'phuc-hoi-da': {
      jumpTitle: 'Phục hồi da',
      title: 'Phục hồi da nội thất ô tô',
      subtitle: 'Ghế da, vô lăng, táp-lô zin',
      tagline: 'Giữ trọn vân da & đường chỉ zin',
      shortDesc: 'Xử lý bạc màu, trầy xước và nứt rạn da theo chuẩn OEM.',
      benefits: [
        'Xử lý nứt chân chim, trầy xước, bạc màu',
        'Giữ nguyên phom ghế, vân da & chỉ may zin',
        'Sơn gốc nước không mùi, độ mờ satin tự nhiên'
      ]
    },
    'gia-cong-son': {
      jumpTitle: 'Sơn cho Garage',
      title: 'Sơn nội thất cho Garage & Đối tác',
      subtitle: 'Hợp tác thi công & chuyển giao',
      tagline: 'Mở rộng dịch vụ nội thất cho xưởng',
      shortDesc: 'Bổ sung dịch vụ sơn phục hồi nội thất từ vật tư đến chuyển giao quy trình.',
      benefits: [
        'Tăng doanh thu trên mỗi lượt xe vào xưởng',
        'Tận dụng máy nén khí, buồng sơn sẵn có',
        'Hỗ trợ kỹ thuật & công thức pha màu trực tiếp'
      ]
    },
    'phan-phoi-vat-tu': {
      jumpTitle: 'Phân phối vật tư',
      title: 'Phân phối sơn & vật tư',
      subtitle: '36+ mã sơn & vật tư đồng bộ',
      tagline: 'Vật tư chuẩn kỹ thuật, giao toàn quốc',
      shortDesc: 'Cung cấp trọn bộ sơn da, sơn nhựa, phụ gia và vật tư phục hồi chuyên dụng.',
      benefits: [
        'Đủ hóa chất từ làm sạch, bả vá đến phủ mờ',
        'Chất lượng ổn định, đầy đủ tài liệu SDS',
        'Giá sỉ tốt, giao nhanh từ Hà Nội & Đà Nẵng'
      ]
    },
    'dao-tao': {
      jumpTitle: 'Đào tạo 3 tháng',
      title: 'Khóa học thực hành 3 tháng',
      subtitle: 'Đào tạo thực chiến tại xưởng',
      tagline: 'Cầm tay chỉ việc trên xe thật',
      shortDesc: 'Chương trình học nghề sơn & phục hồi nội thất ô tô chuyên sâu trong 3 tháng.',
      benefits: [
        'Thực hành từ panel mẫu đến thi công xe thật',
        'Thành thạo da nappa, nhựa PP/POM/PA6 & nỉ',
        'Chuyên sâu pha màu mắt & hỗ trợ mở xưởng'
      ]
    },
    'doi-mau': {
      jumpTitle: 'Đổi màu nội thất',
      title: 'Đổi màu nội thất ô tô',
      subtitle: 'Cá nhân hóa khoang lái',
      tagline: 'Video thực tế thi công',
      shortDesc: 'Đổi màu đồng bộ taplo, tapi cửa, console, trần nỉ và ghế da chuẩn kỹ thuật.',
      benefits: [
        'Đổi màu liền mạch toàn bộ khoang nội thất',
        'Bảng màu sang: Maybach Beige, Nâu bò, Đỏ đô...',
        'Bám chắc không bong tróc, tháo lắp chuẩn xác'
      ]
    },
    'phuc-hoi-nhua': {
      jumpTitle: 'Phục hồi nhựa',
      title: 'Phục hồi & sơn nhựa nội thất',
      subtitle: 'Nhựa PP, ABS, POM, PA6',
      tagline: 'Bám dính tuyệt đối, không bong tróc',
      shortDesc: 'Tái tạo nhựa taplo, tapi, ốp cột trầy xước hoặc chảy dính về đen mờ nguyên bản.',
      benefits: [
        'Trị dứt điểm bạc màu, trầy xước & chảy dính',
        'Hệ VPL + lót LPP/LPOM bám chặt mọi mã nhựa',
        'Giữ nguyên vân hạt, tiết kiệm 70% chi phí'
      ]
    }
  };

  const mobileProcessCopy = [
    {
      step: '01',
      name: 'Kiểm tra & Chuẩn bị',
      duration: '15 - 30 phút',
      desc: 'Nhận diện chất liệu da/nhựa, chà nhám và vệ sinh sạch sâu.',
      image: '/images/process/step-1.jpg?v=2'
    },
    {
      step: '02',
      name: 'Phủ lót tăng bám',
      duration: '30 - 45 phút',
      desc: 'Dùng đúng lót LPP, LPOM hoặc 1608D tạo chân bám bền chắc.',
      image: '/images/process/step-2.jpg?v=2'
    },
    {
      step: '03',
      name: 'Pha & Phun sơn màu',
      duration: '60 - 90 phút',
      desc: 'Pha màu chuẩn OEM, phun mỏng đều tay giữ nguyên vân bề mặt.',
      image: '/images/process/step-3.jpg?v=2'
    },
    {
      step: '04',
      name: 'Sấy khô & Nghiệm thu',
      duration: '30 - 45 phút',
      desc: 'Sấy chuẩn nhiệt, phủ khóa 1208D-2 chống xước và rọi đèn kiểm tra.',
      image: '/images/process/step-4.jpg?v=2'
    }
  ];

  const mobileFaqCopy = [
    {
      question: 'REVOX cung cấp những giải pháp gì?',
      answer: '6 giải pháp chính: Phục hồi da, Sơn nội thất cho Garage, Phân phối vật tư, Đào tạo 3 tháng, Đổi màu nội thất và Phục hồi nhựa.'
    },
    {
      question: 'Gara mới nên bắt đầu từ đâu?',
      answer: 'Nên kết hợp nhập vật tư đồng bộ cùng khóa chuyển giao quy trình chuẩn REVOX để tận dụng nhân sự sẵn có.'
    },
    {
      question: 'REVOX có hỗ trợ kỹ thuật không?',
      answer: 'Có. Hỗ trợ miễn phí qua Hotline (0867.626.468 – 0795.397.519), video call và nhóm Zalo cho mọi ca khó & pha màu.'
    },
    {
      question: 'Thi công được trên bề mặt nào?',
      answer: 'Chuyên biệt cho nhựa (PP, ABS, PC, POM, PA6), da (nappa, da trơn, da lộn) và nỉ trần, cột xe.'
    }
  ];

  return (
    <div className="animate-fade-in pb-8 sm:pb-20">
      
      {/* 1. Page Hero */}
      <section className="bg-gradient-to-b from-revox-light/70 to-white pt-3 pb-8 sm:py-14 border-b border-revox-neutral-border/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: 'Giải pháp' }]} />

          {/* Mobile-Only Editorial Hero (< 640px) — matching AboutPage mobile layout */}
          <div className="sm:hidden mt-1">
            <Reveal variant="fade-up" duration={650}>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-revox-red-light text-revox-red text-[10.5px] font-bold uppercase tracking-wider mb-2.5">
                GIẢI PHÁP REVOX
              </span>

              <h1 className="text-[25px] font-extrabold text-revox-dark tracking-tight leading-tight mb-2">
                Giải Pháp Toàn Diện{' '}
                <span className="text-revox-red">Cho Nội Thất Ô Tô</span>
              </h1>

              <p className="text-[13.5px] text-revox-neutral-dark leading-[1.6] mb-4">
                Hệ sinh thái sơn, vật tư, gia công và đào tạo phục hồi nội thất ô tô chuẩn OEM cho gara &amp; kỹ thuật viên.
              </p>

              {/* Hero Visual right below Title & Desc */}
              <div className="relative rounded-2xl overflow-hidden shadow-lg border border-revox-neutral-border bg-revox-dark aspect-[16/10] mb-3.5">
                <img
                  src="/images/solutions/garage-service.jpg"
                  alt="Hệ sinh thái giải pháp phục hồi và sơn nội thất ô tô REVOX cho Garage & Studio"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/80 via-black/35 to-transparent pointer-events-none" />
                <div className="absolute bottom-3 left-3 right-3">
                  <div className="bg-black/60 backdrop-blur-md border border-white/15 rounded-xl px-3 py-2 text-white">
                    <span className="block text-[9.5px] font-bold uppercase tracking-wider text-red-400">
                      Hệ sinh thái đồng bộ
                    </span>
                    <span className="block text-[12px] font-bold leading-snug">
                      {solutionsData.length} nhóm giải pháp cho Garage &amp; Studio
                    </span>
                  </div>
                </div>
              </div>

              {/* Compact 2-Column Quick Jump Grid */}
              <div className="grid grid-cols-2 gap-2">
                {solutionsData.map((sol) => {
                  const m = mobileSolutionsCopy[sol.id];
                  return (
                    <a
                      key={`mob-jump-${sol.id}`}
                      href={`#${sol.id}-mobile`}
                      className="flex items-center gap-2 px-2.5 py-2 rounded-xl bg-[#F7F8FA] border border-revox-neutral-border/70 active:scale-[0.98] transition-transform"
                    >
                      <span className="w-5 h-5 rounded-md bg-revox-red-light text-revox-red font-black text-[10.5px] flex items-center justify-center shrink-0">
                        {sol.number}
                      </span>
                      <span className="text-[11.5px] font-bold text-revox-dark leading-tight line-clamp-1">
                        {m?.jumpTitle || sol.title}
                      </span>
                    </a>
                  );
                })}
              </div>
            </Reveal>
          </div>

          {/* Desktop Hero (>= 640px) — 100% Unchanged */}
          <div className="hidden sm:grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center mt-2">
            {/* Left Column: Title, Copy & 6 Quick Solution Jump Pills */}
            <Reveal variant="fade-right" className="lg:col-span-6 space-y-5">
              <div>
                <Badge variant="primary" className="mb-3">
                  GIẢI PHÁP REVOX
                </Badge>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-revox-dark tracking-tight leading-tight">
                  <span className="block">Giải Pháp Toàn Diện</span>
                  <span className="block text-revox-red mt-1.5 sm:mt-2.5">Cho Nội Thất Ô Tô</span>
                </h1>
                <p className="mt-4 text-base sm:text-lg text-revox-neutral-dark leading-relaxed">
                  Từ sản phẩm, gia công, đào tạo đến phân phối vật tư – REVOX mang đến hệ sinh thái giải pháp chuyên nghiệp dành cho gara, detailing studio và kỹ thuật viên.
                </p>
              </div>

              {/* 6 Quick Jump Pills to Solutions */}
              <div className="flex flex-wrap gap-2 pt-1">
                {solutionsData.map((sol) => (
                  <a
                    key={sol.id}
                    href={`#${sol.id}`}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-revox-neutral-border hover:border-revox-red hover:text-revox-red shadow-sm text-xs font-semibold text-revox-dark transition-colors"
                  >
                    <span className="text-revox-red font-black">{sol.number}</span>
                    <span>{sol.title}</span>
                  </a>
                ))}
              </div>
            </Reveal>

            {/* Right Column: Visual Showcase of REVOX Studio & Garage Ecosystem */}
            <Reveal variant="fade-left" delay={120} className="lg:col-span-6">
              <div className="relative rounded-3xl overflow-hidden shadow-xl border border-revox-neutral-border bg-revox-dark aspect-[16/10] group">
                <img
                  src="/images/solutions/garage-service.jpg"
                  alt="Hệ sinh thái giải pháp phục hồi và sơn nội thất ô tô REVOX cho Garage & Studio"
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
                />
                <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/80 via-black/35 to-transparent pointer-events-none" />

                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3">
                  <div className="bg-black/60 backdrop-blur-md border border-white/15 rounded-2xl px-4 py-2.5 text-white">
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-red-400">
                      Hệ sinh thái đồng bộ
                    </span>
                    <span className="block text-xs sm:text-sm font-bold">
                      {solutionsData.length} nhóm giải pháp cho Garage &amp; Studio
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenConsultation && onOpenConsultation()}
                    className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-revox-red hover:bg-revox-red-hover text-white text-xs font-bold shadow-red-glow transition-all shrink-0 cursor-pointer"
                  >
                    <span>Tư vấn giải pháp</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 2. Một hệ sinh thái – Nhiều giải pháp */}
      <section className="py-9 sm:py-16 bg-white overflow-x-clip">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Mobile-Only Editorial Cards Layout (< 640px) */}
          <div className="sm:hidden">
            <Reveal variant="fade-up" duration={650}>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-revox-red-light text-revox-red text-[10.5px] font-bold uppercase tracking-wider mb-2">
                HỆ SINH THÁI REVOX
              </span>
              <h2 className="text-[22px] font-extrabold text-revox-dark tracking-tight leading-snug mb-1.5">
                Một hệ sinh thái – <span className="text-revox-red">Nhiều giải pháp</span>
              </h2>
              <p className="text-[13px] text-revox-neutral-dark leading-relaxed mb-5">
                Giải pháp đồng bộ cho gara, studio và đối tác toàn quốc.
              </p>
            </Reveal>

            <div className="space-y-4">
              {solutionsData.map((sol, index) => {
                const Icon = iconMap[sol.id] || Sparkles;
                const m = mobileSolutionsCopy[sol.id] || sol;
                return (
                  <Reveal
                    key={`mob-${sol.id}`}
                    variant={index % 2 === 0 ? 'fade-right' : 'fade-left'}
                    duration={650}
                  >
                    <article
                      id={`${sol.id}-mobile`}
                      className="rounded-2xl bg-[#F7F8FA] border border-revox-neutral-border/70 overflow-hidden shadow-xs scroll-mt-24"
                    >
                      {/* Media */}
                      <div className="relative aspect-[16/10] w-full overflow-hidden bg-revox-dark">
                        {sol.id === 'doi-mau' ? (
                          <div className="relative w-full h-full">
                            <video
                              src="/videos/doi-mau-noi-that.mp4"
                              poster={sol.image}
                              autoPlay
                              loop
                              muted
                              playsInline
                              className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent pointer-events-none" />
                          </div>
                        ) : (
                          <img
                            src={sol.image}
                            alt={m.title}
                            className="w-full h-full object-cover"
                            loading="lazy"
                            onError={(e) => {
                              e.target.onerror = null;
                              e.target.src = '/images/about/solution-01.jpg';
                            }}
                          />
                        )}
                        <div className="absolute top-3 left-3 w-8 h-8 rounded-lg bg-white/95 backdrop-blur-md text-revox-red flex items-center justify-center font-black text-xs shadow-sm">
                          {sol.number}
                        </div>
                        <div className="absolute bottom-3 left-3 right-3">
                          <span className="inline-block text-[10.5px] font-bold bg-revox-red/90 px-2.5 py-0.5 rounded-md text-white">
                            {m.tagline}
                          </span>
                        </div>
                      </div>

                      {/* Content */}
                      <div className="p-4">
                        <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white border border-revox-neutral-border/80 text-[11px] font-bold text-revox-dark mb-2">
                          <Icon className="w-3 h-3 text-revox-red" />
                          <span>{m.subtitle}</span>
                        </div>

                        <h3 className="text-[17px] font-extrabold text-revox-dark leading-snug tracking-tight">
                          {m.title}
                        </h3>

                        <p className="text-[13px] text-revox-neutral-dark leading-[1.55] mt-1">
                          {m.shortDesc}
                        </p>

                        {/* Benefits */}
                        <div className="space-y-1.5 mt-3 pt-2.5 border-t border-revox-neutral-border/60">
                          {m.benefits.map((b, i) => (
                            <div key={i} className="flex items-start gap-2 text-[12.5px] text-revox-dark leading-snug">
                              <CheckCircle2 className="w-3.5 h-3.5 text-green-600 shrink-0 mt-0.5" />
                              <span>{b}</span>
                            </div>
                          ))}
                        </div>

                        {/* Actions */}
                        <div className="mt-4 flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => onOpenConsultation({ name: sol.title })}
                            className="flex-1 py-2.5 px-3.5 rounded-xl text-[12px] font-bold text-white bg-revox-red active:scale-[0.98] transition-transform flex items-center justify-center gap-1.5 shadow-sm"
                          >
                            <PhoneCall className="w-3.5 h-3.5" />
                            <span>Nhận tư vấn</span>
                          </button>

                          {sol.articleLink && (
                            <Link
                              to={sol.articleLink}
                              className="py-2.5 px-3.5 rounded-xl text-[12px] font-bold text-revox-dark bg-white border border-revox-neutral-border flex items-center justify-center gap-1 shrink-0"
                            >
                              <span>Hướng dẫn</span>
                              <ArrowRight className="w-3.5 h-3.5 text-revox-red" />
                            </Link>
                          )}
                        </div>
                      </div>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </div>

          {/* Desktop Layout (>= 640px) — 100% Unchanged */}
          <div className="hidden sm:block">
            <SectionHeading
              badge="HỆ SINH THÁI REVOX"
              title="Một hệ sinh thái –"
              highlight="Nhiều giải pháp"
              description="REVOX không chỉ cung cấp sản phẩm sơn nội thất ô tô mà còn xây dựng hệ sinh thái giải pháp toàn diện nhằm hỗ trợ gara, detailing studio và đối tác phát triển bền vững tại Hà Nội, Đà Nẵng và toàn quốc."
              align="center"
            />

            <div className="space-y-16">
              {solutionsData.map((sol, index) => {
                const isEven = index % 2 === 0;
                const Icon = iconMap[sol.id] || Sparkles;

                return (
                  <div
                    key={sol.id}
                    id={sol.id}
                    className={`grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center pt-8 border-t border-revox-neutral-border/60 ${index === 0 ? 'border-t-0 pt-0' : ''}`}
                  >
                    {/* Image/Video Column */}
                    <div className={`lg:col-span-6 ${isEven ? 'order-1' : 'order-1 lg:order-2'}`}>
                      <Reveal variant={isEven ? 'fade-right' : 'fade-left'} duration={700}>
                        <div className="relative rounded-3xl overflow-hidden shadow-card border border-revox-neutral-border aspect-[16/10] group bg-revox-dark">
                          {sol.id === 'doi-mau' ? (
                            <div className="relative w-full h-full">
                              <video
                                src="/videos/doi-mau-noi-that.mp4"
                                poster={sol.image}
                                autoPlay
                                loop
                                muted
                                playsInline
                                className="w-full h-full object-cover"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent pointer-events-none" />
                            </div>
                          ) : (
                            <img
                              src={sol.image}
                              alt={sol.title}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                              onError={(e) => {
                                e.target.onerror = null;
                                e.target.src = '/images/about/solution-01.jpg';
                              }}
                            />
                          )}
                          <div className="absolute top-4 left-4 w-10 h-10 rounded-xl bg-white/95 backdrop-blur-md text-revox-red flex items-center justify-center font-black text-sm shadow-md">
                            {sol.number}
                          </div>
                          <div className="absolute bottom-4 left-4 right-4 text-white">
                            <span className="text-[11px] font-semibold bg-revox-red/90 px-2.5 py-0.5 rounded text-white">
                              {sol.id === 'doi-mau' ? 'Video thực tế thi công' : sol.tagline}
                            </span>
                          </div>
                        </div>
                      </Reveal>
                    </div>

                    {/* Content Column */}
                    <div className={`lg:col-span-6 space-y-4 ${isEven ? 'order-2' : 'order-2 lg:order-1'}`}>
                      <Reveal variant={isEven ? 'fade-left' : 'fade-right'} delay={100}>
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-revox-light border border-revox-neutral-border text-xs font-bold text-revox-dark">
                          <Icon className="w-3.5 h-3.5 text-revox-red" />
                          <span>{sol.subtitle}</span>
                        </div>
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-revox-dark mt-2 tracking-tight">
                          {sol.title}
                        </h2>
                        <p className="text-sm text-revox-neutral-dark leading-relaxed mt-2">
                          {sol.shortDesc}
                        </p>
                      </Reveal>

                      {/* Benefits */}
                      <div className="space-y-2 pt-2">
                        {sol.benefits.map((b, i) => (
                          <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-revox-dark">
                            <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0 mt-0.5" />
                            <span>{b}</span>
                          </div>
                        ))}
                      </div>

                      {/* Actions */}
                      <div className="pt-4 flex flex-wrap items-center gap-3">
                        <button
                          type="button"
                          onClick={() => onOpenConsultation({ name: sol.title })}
                          className="px-6 py-2.5 rounded-full text-xs font-bold text-white bg-revox-red hover:bg-revox-red-hover transition-colors shadow-red-glow flex items-center gap-2"
                        >
                          <PhoneCall className="w-3.5 h-3.5" />
                          <span>Nhận tư vấn giải pháp</span>
                        </button>

                        {sol.articleLink && (
                          <Link
                            to={sol.articleLink}
                            className="px-5 py-2.5 rounded-full text-xs font-bold text-revox-dark bg-revox-light hover:bg-revox-neutral-border/60 transition-colors flex items-center gap-1.5"
                          >
                            <span>Xem bài viết hướng dẫn</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </Link>
                        )}
                      </div>

                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </section>

      {/* 3. Quy trình ứng dụng 4 bước */}
      <section className="py-10 sm:py-20 bg-revox-light/40 border-t border-revox-neutral-border/60 overflow-x-clip">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Mobile-Only Compact Vertical Connected Timeline (< 640px) — matching AboutPage/ProcessTimeline */}
          <div className="sm:hidden">
            <Reveal variant="fade-up" duration={650}>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-revox-red-light text-revox-red text-[10.5px] font-bold uppercase tracking-wider mb-2">
                QUY TRÌNH THI CÔNG
              </span>
              <h2 className="text-[22px] font-extrabold text-revox-dark tracking-tight leading-snug mb-1.5">
                Quy trình ứng dụng <span className="text-revox-red">4 bước chuẩn SOP</span>
              </h2>
              <p className="text-[13px] text-revox-neutral-dark leading-relaxed mb-5">
                Chuẩn hóa từ kiểm tra bề mặt đến nghiệm thu nguyên bản.
              </p>
            </Reveal>

            <div className="relative pl-8 space-y-3">
              {/* Vertical Connecting Rail */}
              <div className="absolute left-[11px] top-4 bottom-4 w-[2px] bg-gradient-to-b from-revox-red via-revox-red/40 to-revox-neutral-border pointer-events-none" />

              {mobileProcessCopy.map((step, idx) => (
                <Reveal
                  key={`mob-step-${step.step}`}
                  variant={idx % 2 === 0 ? 'fade-right' : 'fade-left'}
                  delay={idx * 70}
                  duration={650}
                  className="relative"
                >
                  {/* Timeline Number Node */}
                  <div className="absolute -left-8 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-revox-red text-white text-[10.5px] font-black flex items-center justify-center shadow-sm ring-4 ring-white z-10 font-heading">
                    {step.step}
                  </div>

                  {/* Compact Horizontal Step Card */}
                  <div className="flex items-center gap-3 p-2.5 rounded-2xl bg-white border border-revox-neutral-border/70 shadow-xs">
                    <div className="w-[76px] h-[76px] rounded-xl overflow-hidden bg-revox-dark/10 shrink-0">
                      <img
                        src={step.image}
                        alt={step.name}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <span className="text-[10.5px] font-bold uppercase tracking-wide text-revox-red block leading-none mb-1">
                        {step.duration}
                      </span>
                      <h3 className="text-[14px] font-bold text-revox-dark leading-snug">
                        {step.name}
                      </h3>
                      <p className="text-[12px] text-revox-neutral-dark leading-snug mt-0.5 line-clamp-2">
                        {step.desc}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Desktop Layout (>= 640px) — 100% Unchanged */}
          <div className="hidden sm:block">
            <SectionHeading
              badge="QUY TRÌNH THI CÔNG"
              title="Quy trình ứng dụng sản phẩm"
              highlight="4 bước chuẩn SOP"
              align="center"
            />

            <StaggerContainer staggerDelay={100} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {applicationProcessSteps.map((step) => (
                <div
                  key={step.step}
                  className="group bg-white p-5 rounded-3xl border border-revox-neutral-border shadow-card hover:shadow-card-hover hover:border-revox-red/50 flex flex-col justify-between hover:-translate-y-1.5 transition-all duration-300"
                >
                  <div>
                    {/* Step Process Photo */}
                    <div className="relative aspect-[16/11] w-full rounded-2xl overflow-hidden mb-4 bg-revox-dark">
                      <img
                        src={step.image || `/images/process/step-${parseInt(step.step, 10)}.jpg?v=2`}
                        alt={step.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                      <div className="absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-black/45 to-transparent pointer-events-none" />
                      <div className="absolute top-3 left-3 w-9 h-9 rounded-xl bg-revox-red text-white flex items-center justify-center font-black text-sm shadow-red-glow">
                        {step.step}
                      </div>
                    </div>

                    <span className="text-[10px] font-bold tracking-wider uppercase text-revox-neutral-dark block mb-1">
                      Thời lượng: {step.duration}
                    </span>
                    <h4 className="text-base font-bold text-revox-dark mb-2 group-hover:text-revox-red transition-colors">
                      {step.name}
                    </h4>
                    <p className="text-xs text-revox-neutral-dark leading-relaxed mb-4">
                      {step.desc}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-revox-neutral-border/60 space-y-1.5 text-[11px] text-revox-dark font-medium">
                    {step.keyActions.map((a, i) => (
                      <div key={i} className="flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-revox-red shrink-0" />
                        <span className="line-clamp-1">{a}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </StaggerContainer>
          </div>
        </div>
      </section>

      {/* 5. Câu hỏi thường gặp */}
      <section className="py-10 sm:py-20 bg-white sm:bg-revox-light/40 border-t border-revox-neutral-border/60">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Mobile-Only Compact FAQ (< 640px) */}
          <div className="sm:hidden">
            <Reveal variant="fade-up" duration={650}>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-revox-red-light text-revox-red text-[10.5px] font-bold uppercase tracking-wider mb-2">
                GIẢI ĐÁP
              </span>
              <h2 className="text-[22px] font-extrabold text-revox-dark tracking-tight leading-snug mb-4">
                Câu hỏi <span className="text-revox-red">thường gặp</span>
              </h2>
            </Reveal>

            <div className="space-y-2.5">
              {mobileFaqCopy.map((faq, index) => (
                <details
                  key={`mob-faq-${index}`}
                  className="group bg-[#F7F8FA] p-3.5 rounded-2xl border border-revox-neutral-border/70 [&_summary::-webkit-details-marker]:hidden"
                >
                  <summary className="flex items-center justify-between gap-3 cursor-pointer font-bold text-revox-dark text-[13.5px] leading-snug group-open:text-revox-red transition-colors">
                    <span>{faq.question}</span>
                    <span className="w-6 h-6 rounded-full bg-white border border-revox-neutral-border/80 flex items-center justify-center text-[11px] font-bold shrink-0 group-open:rotate-180 transition-transform">
                      ↓
                    </span>
                  </summary>
                  <p className="mt-2.5 text-[12.5px] text-revox-neutral-dark leading-[1.6] border-t border-revox-neutral-border/60 pt-2.5">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>

          {/* Desktop FAQ (>= 640px) — 100% Unchanged */}
          <div className="hidden sm:block">
            <SectionHeading
              badge="GIẢI ĐÁP"
              title="Câu hỏi"
              highlight="thường gặp"
              align="center"
            />

            <div className="space-y-4">
              {faqData.slice(0, 4).map((faq, index) => (
                <details
                  key={index}
                  className="group bg-white p-6 rounded-2xl border border-revox-neutral-border [&_summary::-webkit-details-marker]:hidden shadow-sm"
                >
                  <summary className="flex items-center justify-between cursor-pointer font-bold text-revox-dark text-base group-open:text-revox-red transition-colors">
                    <span>{faq.question}</span>
                    <span className="ml-4 w-6 h-6 rounded-full bg-revox-light flex items-center justify-center text-xs font-bold group-open:rotate-180 transition-transform">
                      ↓
                    </span>
                  </summary>
                  <p className="mt-4 text-xs sm:text-sm text-revox-neutral-dark leading-relaxed border-t border-revox-neutral-border/60 pt-4">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. CTA cuối */}
      <section className="relative overflow-hidden py-10 sm:py-16 bg-[#09090B] text-white rounded-t-[28px] sm:rounded-none">
        <div className="absolute inset-0 bg-tech-grid-dark opacity-50 pointer-events-none" />
        <DarkParticleNetwork density="normal" maxDistance={140} opacity={0.9} />
        <Reveal variant="fade-up" className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 text-center space-y-4 sm:space-y-6">
          <Badge variant="darkRed">TƯ VẤN TRỰC TIẾP</Badge>
          <h2 className="text-[22px] sm:text-4xl font-extrabold max-w-2xl mx-auto leading-tight">
            Bạn đang tìm giải pháp phù hợp?
          </h2>
          <p className="text-[13px] sm:text-sm text-revox-neutral max-w-xl mx-auto leading-relaxed">
            Liên hệ với REVOX để được tư vấn giải pháp tối ưu theo nhu cầu thực tế.
          </p>
          <div className="pt-1 sm:pt-2 flex flex-col sm:flex-row items-center justify-center gap-2.5 sm:gap-4">
            <a
              href={`tel:${companyInfo.hotlineTel}`}
              className="w-full sm:w-auto justify-center px-6 sm:px-8 py-3 sm:py-3.5 rounded-full text-[13px] sm:text-sm font-bold text-white bg-revox-red hover:bg-revox-red-hover transition-colors shadow-red-glow flex items-center gap-2 font-mono"
            >
              <PhoneCall className="w-4 h-4" />
              <span>Gọi hotline: {companyInfo.hotline}</span>
            </a>
            <Link
              to="/lien-he"
              className="w-full sm:w-auto text-center px-6 sm:px-8 py-3 sm:py-3.5 rounded-full text-[13px] sm:text-sm font-bold text-revox-dark bg-white hover:bg-revox-light transition-colors"
            >
              Gửi yêu cầu tư vấn
            </Link>
          </div>
        </Reveal>
      </section>

    </div>
  );
};
