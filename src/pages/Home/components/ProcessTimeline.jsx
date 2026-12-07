import React from 'react';
import { Search, Wrench, Paintbrush, CheckCircle, ArrowRight } from 'lucide-react';
import { SectionHeading } from '../../../components/common/SectionHeading';
import { applicationProcessSteps } from '../../../data/solutionsData';
import { Reveal, StaggerContainer } from '../../../components/common/Reveal';

export const ProcessTimeline = () => {
  const iconMap = {
    '01': Search,
    '02': Wrench,
    '03': Paintbrush,
    '04': CheckCircle
  };

  const mobileCompactSteps = [
    {
      step: '01',
      name: 'Kiểm tra & Chuẩn bị',
      duration: '15 - 30 phút',
      shortDesc: 'Nhận diện vật liệu da/nhựa, chà nhám và vệ sinh sạch sâu.',
      image: '/images/process/step-1.jpg?v=2'
    },
    {
      step: '02',
      name: 'Phủ lót tăng bám',
      duration: '30 - 45 phút',
      shortDesc: 'Chọn đúng lót LPP, LPOM hoặc Primer tạo chân bám bền chắc.',
      image: '/images/process/step-2.jpg?v=2'
    },
    {
      step: '03',
      name: 'Pha & Phun sơn màu',
      duration: '60 - 90 phút',
      shortDesc: 'Pha màu chuẩn OEM, phun mỏng đều tay giữ nguyên vân bề mặt.',
      image: '/images/process/step-3.jpg?v=2'
    },
    {
      step: '04',
      name: 'Sấy khô & Nghiệm thu',
      duration: '30 - 45 phút',
      shortDesc: 'Sấy chuẩn nhiệt, khóa bảo vệ chống xước UV và rọi đèn kiểm tra.',
      image: '/images/process/step-4.jpg?v=2'
    }
  ];

  return (
    <section className="py-10 sm:py-20 lg:py-28 bg-white relative overflow-x-clip">
      {/* Mobile-Only Compact Vertical Timeline Layout (< 640px) */}
      <div className="sm:hidden px-4">
        <Reveal variant="fade-up" duration={650}>
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-revox-red-light text-revox-red text-[10.5px] font-bold uppercase tracking-wider mb-2">
            REVOX SOP
          </span>
          <h2 className="text-[22px] font-extrabold text-revox-dark tracking-tight leading-snug [text-wrap:normal] mb-1.5">
            Quy trình 4 bước <span className="text-revox-red">chuẩn REVOX</span>
          </h2>
          <p className="text-[13px] text-revox-neutral-dark leading-relaxed mb-5">
            Chuẩn hóa từ kiểm tra bề mặt đến nghiệm thu nguyên bản.
          </p>
        </Reveal>

        <div className="relative pl-8 space-y-3">
          {/* Vertical Connecting Rail */}
          <div className="absolute left-[11px] top-4 bottom-4 w-[2px] bg-gradient-to-b from-revox-red via-revox-red/40 to-revox-neutral-border pointer-events-none" />

          {mobileCompactSteps.map((step, idx) => (
            <Reveal
              key={step.step}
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
              <div className="flex items-center gap-3 p-2.5 rounded-2xl bg-[#F7F8FA] border border-revox-neutral-border/70">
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
                    {step.shortDesc}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Desktop Layout (>= 640px) — 100% Unchanged */}
      <div className="hidden sm:block max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <SectionHeading
          badge="QUY TRÌNH CHUẨN HÓA"
          title="Quy Trình 4 Bước Phục Hồi Nội Thất"
          highlight="Tiêu Chuẩn REVOX SOP"
          description="Được chuẩn hóa nghiêm ngặt từ khâu kiểm định đến nghiệm thu, đảm bảo mỗi chi tiết sau phục hồi đều đạt độ bền và thẩm mỹ nguyên bản."
          align="center"
        />

        {/* 4-Step Horizontal Timeline Grid */}
        <StaggerContainer
          staggerDelay={130}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 relative"
        >
          {applicationProcessSteps.map((step) => {
            const Icon = iconMap[step.step] || CheckCircle;

            return (
              <div
                key={step.step}
                className="relative z-10 flex flex-col bg-white rounded-3xl p-5 border border-revox-neutral-border shadow-card hover:shadow-card-hover hover:border-revox-red/50 transition-all duration-300 group hover:-translate-y-1.5 h-full overflow-hidden"
              >
                {/* Step Image Container with Badges */}
                <div className="relative aspect-[16/11] w-full rounded-2xl overflow-hidden mb-5 bg-revox-dark/5 shadow-inner">
                  <img
                    src={step.image || `/images/process/step-${parseInt(step.step, 10)}.jpg`}
                    alt={step.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                    loading="lazy"
                  />
                  {/* Subtle top gradient shadow for badge contrast */}
                  <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-black/50 via-black/20 to-transparent pointer-events-none" />

                  {/* Step Number Badge */}
                  <div className="absolute top-3 left-3 w-10 h-10 rounded-xl bg-revox-red text-white flex items-center justify-center font-black text-sm shadow-red-glow group-hover:scale-105 transition-transform">
                    {step.step}
                  </div>

                  {/* Icon Badge */}
                  <div className="absolute top-3 right-3 w-8 h-8 rounded-lg bg-black/60 backdrop-blur-md text-white flex items-center justify-center border border-white/20 shadow-sm">
                    <Icon className="w-4 h-4 text-white" />
                  </div>
                </div>

                {/* Duration Badge */}
                <span className="text-[10px] font-bold tracking-wider uppercase text-revox-neutral-dark mb-1.5 block">
                  Thời lượng: {step.duration}
                </span>

                {/* Step Title */}
                <h3 className="text-base font-bold text-revox-dark mb-4 group-hover:text-revox-red transition-colors">
                  {step.name}
                </h3>

                {/* Action Items List */}
                <div className="pt-3 border-t border-revox-neutral-border/60 space-y-2 text-[11px] text-revox-dark flex-1">
                  {step.keyActions.map((action, aIdx) => (
                    <div key={aIdx} className="flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-revox-red flex-shrink-0" />
                      <span className="line-clamp-1">{action}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </StaggerContainer>

      </div>
    </section>
  );
};
