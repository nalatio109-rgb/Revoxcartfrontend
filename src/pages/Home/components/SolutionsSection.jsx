import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Sparkles, Wrench, Package, GraduationCap, Palette, Layers } from 'lucide-react';
import { SectionHeading } from '../../../components/common/SectionHeading';
import { solutionsData } from '../../../data/solutionsData';
import { Reveal, StaggerContainer } from '../../../components/common/Reveal';
import { DarkParticleNetwork } from '../../../components/common/DarkParticleNetwork';

const mobileSolutionCopy = {
  'phuc-hoi-da': {
    tag: 'PHỤC HỒI',
    title: 'Phục hồi da nội thất ô\u00A0tô',
    desc: 'Xử lý bạc màu, trầy xước và phục hồi bề mặt da.',
  },
  'gia-cong-son': {
    tag: 'THI CÔNG',
    title: 'Dịch vụ sơn cho Garage',
    desc: 'Giải pháp kỹ thuật và quy trình sơn chuyên dụng.',
  },
  'phan-phoi-vat-tu': {
    tag: 'PHÂN PHỐI',
    title: 'Sơn và vật tư nội thất',
    desc: 'Cung ứng vật tư và sản phẩm chuyên dụng.',
  },
  'dao-tao': {
    tag: 'ĐÀO TẠO',
    title: 'Khóa học thực hành 3 tháng',
    desc: 'Đào tạo thực chiến quy trình sơn & phục hồi tại xưởng.',
  },
  'doi-mau': {
    tag: 'ĐỔI MÀU',
    title: 'Đổi màu nội thất ô\u00A0tô',
    desc: 'Cá nhân hóa màu sắc khoang lái đồng bộ chuẩn OEM.',
  },
  'phuc-hoi-nhua': {
    tag: 'SƠN NHỰA',
    title: 'Phục hồi & sơn nhựa nội thất',
    desc: 'Xử lý nhựa bạc màu, trầy xước và chảy dính cao su.',
  },
};

export const SolutionsSection = () => {
  const [activeIdx, setActiveIdx] = useState(0);

  const iconList = [Sparkles, Wrench, Package, GraduationCap, Palette, Layers];

  return (
    <section id="solutions" className="py-12 sm:py-20 lg:py-28 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Mobile-Only Clean Horizontal Editorial List Layout (< 640px) */}
        <div className="sm:hidden">
          <Reveal variant="fade-up">
            <div className="pb-3">
              <div className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-revox-red font-heading">
                GIẢI PHÁP &amp; DỊCH VỤ
              </div>
              <h2 className="mt-1.5 font-heading text-[20px] font-extrabold text-revox-dark tracking-tight leading-snug [text-wrap:normal] whitespace-nowrap">
                REVOX cung cấp những gì?
              </h2>
              <p className="mt-1.5 text-[12.5px] text-revox-neutral-dark leading-relaxed">
                Giải pháp toàn diện cho phục hồi và sơn nội thất ô&nbsp;tô.
              </p>
            </div>
          </Reveal>

          <div className="divide-y divide-revox-neutral-border/70">
            {solutionsData.map((item, idx) => {
              const copy = mobileSolutionCopy[item.id] || {
                tag: 'DỊCH VỤ',
                title: item.title,
                desc: item.shortDesc,
              };

              return (
                <Reveal key={item.id} variant="fade-up" delay={idx * 50}>
                  <Link
                    to="/giai-phap"
                    className="py-5 flex items-center gap-4 group active:opacity-85 transition-opacity"
                  >
                    <div className="w-[112px] h-[112px] rounded-[18px] overflow-hidden shrink-0 bg-revox-dark shadow-sm ring-1 ring-black/5">
                      <img
                        src={item.image}
                        alt={copy.title}
                        className="w-full h-full object-cover"
                        loading="lazy"
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = '/images/about/solution-01.jpg';
                        }}
                      />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-revox-red font-heading">
                        {item.number} / {copy.tag}
                      </div>
                      <h3 className="mt-1 font-sans text-[14.5px] font-medium text-revox-dark leading-snug">
                        {copy.title}
                      </h3>
                      <p className="mt-1 text-[12px] text-revox-neutral-dark leading-relaxed line-clamp-2">
                        {copy.desc}
                      </p>
                      <span className="mt-2 inline-flex items-center gap-1 text-[12.5px] font-semibold text-revox-red">
                        <span>Khám phá</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>

        {/* Desktop Layout (>= 640px) — 100% preserved */}
        <div className="hidden sm:block">
          {/* Section Heading matching reference index.html */}
          <SectionHeading
            badge="GIẢI PHÁP & DỊCH VỤ"
            title="REVOX cung cấp"
            highlight="những gì?"
            description="Sáu hướng hỗ trợ toàn diện dành cho chủ xe, kỹ thuật viên, garage và đối tác — từ phục hồi da, nhựa đến phân phối vật tư và đào tạo."
            align="center"
          />

          {/* 6 Solutions Grid */}
          <StaggerContainer
            staggerDelay={100}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12"
          >
            {solutionsData.map((item, index) => {
              const Icon = iconList[index % iconList.length];

              return (
                <div
                  key={item.id}
                  onMouseEnter={() => setActiveIdx(index)}
                  className={`group bg-white rounded-3xl border overflow-hidden transition-all duration-300 flex flex-col hover:-translate-y-2 h-full ${
                    activeIdx === index
                      ? 'border-revox-red shadow-card-hover'
                      : 'border-revox-neutral-border shadow-card'
                  }`}
                >
                  {/* Image Header with Number Tag */}
                  <div className="relative aspect-[16/10] overflow-hidden bg-revox-dark">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = '/images/about/solution-01.jpg';
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-revox-dark/90 via-revox-dark/30 to-transparent" />
                    
                    {/* Big Number Pill */}
                    <div className="absolute top-4 left-4 w-10 h-10 rounded-xl bg-white/95 backdrop-blur-md text-revox-red flex items-center justify-center font-black text-sm shadow-md">
                      {item.number}
                    </div>

                    {/* Icon top right */}
                    <div className="absolute top-4 right-4 w-10 h-10 rounded-xl bg-revox-dark/80 backdrop-blur-md text-white flex items-center justify-center border border-white/20">
                      <Icon className="w-5 h-5 text-revox-red" />
                    </div>

                    {/* Overlay Title at bottom of image */}
                    <div className="absolute bottom-4 left-4 right-4 text-white">
                      <h3 className="text-lg font-bold text-white group-hover:text-red-300 transition-colors">
                        {item.title}
                      </h3>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-6 flex flex-col flex-1">
                    <p className="text-xs text-revox-neutral-dark leading-relaxed mb-6 flex-1">
                      {item.shortDesc}
                    </p>

                    {/* Benefits */}
                    <div className="space-y-2 mb-6 pt-3 border-t border-revox-neutral-border/60">
                      {item.benefits.slice(0, 2).map((benefit, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-xs text-revox-dark">
                          <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0 mt-0.5" />
                          <span className="line-clamp-2">{benefit}</span>
                        </div>
                      ))}
                    </div>

                    {/* Link CTA */}
                    <Link
                      to="/giai-phap"
                      className="inline-flex items-center justify-between w-full px-4 py-2.5 rounded-xl text-xs font-bold text-revox-dark bg-revox-light group-hover:bg-revox-red group-hover:text-white transition-colors"
                    >
                      <span>Xem chi tiết giải pháp</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </StaggerContainer>
        </div>

        {/* Bottom banner for technology transfer */}
        <Reveal variant="fade-up" delay={200}>
          <div className="relative overflow-hidden mt-4 sm:mt-8 px-4 py-3.5 sm:p-8 rounded-2xl sm:rounded-3xl bg-[#09090B] text-white flex flex-row items-center justify-between gap-3 sm:gap-6 border border-white/10 shadow-dark-glow">
            <div className="absolute inset-0 bg-tech-grid-dark opacity-50 pointer-events-none" />
            <DarkParticleNetwork density="low" maxDistance={130} opacity={0.9} />

            {/* Mobile-Only Compact Copy */}
            <div className="sm:hidden relative z-10 min-w-0 flex-1">
              <h4 className="font-heading text-[14px] font-bold text-white leading-snug">
                Cần tư vấn kỹ thuật?
              </h4>
              <p className="text-[11.5px] text-white/70 mt-0.5 leading-snug">
                Hotline &amp; Zalo: 0867.626.468 – 0795.397.519
              </p>
            </div>
            <Link
              to="/lien-he"
              className="sm:hidden relative z-10 px-4 py-2 rounded-full text-[12px] font-bold text-revox-dark bg-white active:scale-95 transition-transform shrink-0 shadow-sm whitespace-nowrap"
            >
              Liên hệ
            </Link>

            {/* Desktop Copy & CTA (100% preserved) */}
            <div className="hidden sm:block relative z-10 space-y-1 text-left">
              <h4 className="text-xl font-bold">
                Bạn cần tư vấn giải pháp phục hồi hay thi công sơn nội thất?
              </h4>
              <p className="text-sm text-revox-neutral">
                Đội ngũ kỹ thuật viên REVOX luôn sẵn sàng tư vấn trực tiếp qua hotline 079 539 7519 và Zalo.
              </p>
            </div>
            <Link
              to="/lien-he"
              className="hidden sm:inline-flex relative z-10 px-6 py-3 rounded-full text-xs font-bold text-revox-dark bg-white hover:bg-revox-red hover:text-white transition-colors shrink-0 shadow-md"
            >
              Liên hệ trao đổi
            </Link>
          </div>
        </Reveal>

      </div>
    </section>
  );
};
