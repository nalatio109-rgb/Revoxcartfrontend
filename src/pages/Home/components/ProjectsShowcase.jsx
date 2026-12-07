import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight, Sparkles, Eye } from 'lucide-react';
import { homeShowcaseProjects } from '../../../data/projectsData';
import { BeforeAfterSlider } from '../../../components/common/BeforeAfterSlider';
import { Badge } from '../../../components/common/Badge';
import { Reveal, StaggerContainer } from '../../../components/common/Reveal';
import { DarkParticleNetwork } from '../../../components/common/DarkParticleNetwork';

export const ProjectsShowcase = () => {
  const [filter, setFilter] = useState('all');

  const filteredItems = filter === 'all'
    ? homeShowcaseProjects
    : homeShowcaseProjects.filter(p => p.category === filter);

  return (
    <section id="projects" className="py-10 sm:py-20 lg:py-28 bg-[#09090B] text-white relative overflow-hidden">
      {/* Background tech grids, constellation particles & glows */}
      <div className="absolute inset-0 bg-tech-grid-dark opacity-50 pointer-events-none" />
      <DarkParticleNetwork density="normal" maxDistance={150} opacity={0.85} />
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-revox-red/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header matching reference */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 mb-6 sm:mb-12">
          <Reveal variant="fade-right" className="max-w-2xl">
            <Badge variant="darkRed" className="mb-2 sm:mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-revox-red animate-pulse" />
              THƯ VIỆN REVOX
            </Badge>
            <h2 className="text-[21px] sm:text-4xl font-extrabold text-white tracking-tight leading-snug sm:leading-tight [text-wrap:normal]">
              Dự án &amp; hình ảnh hoàn thiện.
            </h2>
            <p className="hidden sm:block mt-3 text-base text-revox-neutral leading-relaxed">
              Chín góc nhìn được chọn từ thư viện hình ảnh REVOX. Xem đầy đủ dự án và ảnh liên quan trên trang Dự án.
            </p>
          </Reveal>

          <Reveal variant="fade-left" className="hidden sm:block">
            <Link
              to="/du-an"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-bold text-white bg-revox-red hover:bg-revox-red-hover transition-all duration-300 shadow-red-glow shrink-0 self-start md:self-auto group hover:-translate-y-0.5"
            >
              <span>Xem tất cả dự án</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
            </Link>
          </Reveal>
        </div>

        {/* Hero Interactive Case Study with Slider */}
        <Reveal variant="zoom-in" delay={150}>
          <div className="mb-10 sm:mb-14 bg-transparent sm:bg-revox-dark-surface rounded-none sm:rounded-3xl p-0 sm:p-8 border-0 sm:border sm:border-white/10 shadow-none sm:shadow-dark-glow">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 items-center">
              
              {/* Interactive Before/After Slider (7 cols) */}
              <div className="lg:col-span-7">
                <BeforeAfterSlider
                  beforeImage="/images/projects/bmw-before-red.jpg"
                  afterImage="/images/projects/bmw-after-beige.jpg"
                  beforeLabel="Trước khi làm (Nội thất Đỏ cũ)"
                  afterLabel="Sau đổi màu & phục hồi (Đen & Kem REVOX)"
                  aspectRatio="aspect-[4/3] sm:aspect-[2/1]"
                />
              </div>

              {/* Project Details (5 cols) */}
              <div className="lg:col-span-5 space-y-2.5 sm:space-y-4">
                <div className="inline-flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1 rounded-full bg-white/10 text-[11px] sm:text-xs font-semibold text-white/90 border border-white/15">
                  <Sparkles className="w-3.5 h-3.5 text-revox-red" />
                  <span>Khoang lái tương phản Đen &amp; Kem</span>
                </div>

                <h3 className="text-[17px] sm:text-2xl font-bold text-white leading-snug">
                  Đổi màu và phục hồi chi tiết taplo, tapi cửa &amp; ghế da
                </h3>

                <p className="text-[12.5px] sm:text-sm text-revox-neutral leading-relaxed">
                  Bảo toàn 100% vân hạt da bò và đường may zin, khắc phục triệt để hiện tượng nứt rạn mép ghế và bạc màu vô lăng.
                </p>

                <div className="pt-1 sm:pt-2">
                  <Link
                    to="/du-an"
                    className="inline-flex items-center gap-2 text-[12px] sm:text-xs font-bold text-white bg-revox-red hover:bg-revox-red-hover px-4 sm:px-5 py-2 sm:py-2.5 rounded-xl transition-all duration-300 shadow-sm hover:shadow-red-glow hover:-translate-y-0.5"
                  >
                    <span>Khám phá thư viện dự án</span>
                    <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </Link>
                </div>
              </div>

            </div>
          </div>
        </Reveal>

        {/* Mobile-Only 2-Column Masonry Gallery (< 640px) — near edge-to-edge */}
        <div className="sm:hidden -mx-3">
          <div className="grid grid-cols-2 gap-2 items-start">
            {/* Left Masonry Column: Tall, Medium, Tall, Medium */}
            <div className="space-y-2">
              {[0, 2, 4, 6].map((idx, pos) => {
                const item = homeShowcaseProjects[idx];
                if (!item) return null;
                const isTall = pos % 2 === 0;
                return (
                  <Reveal key={item.id} variant="fade-up" delay={pos * 60}>
                    <Link
                      to="/du-an"
                      className="block bg-revox-dark-surface rounded-2xl overflow-hidden border border-white/10 shadow-lg active:scale-[0.98] transition-transform"
                    >
                      <div className={`w-full overflow-hidden bg-black/40 ${isTall ? 'aspect-[3/4]' : 'aspect-[4/3.5]'}`}>
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-full h-full object-cover"
                          loading="lazy"
                          onError={(e) => {
                            e.target.onerror = null;
                            e.target.src = '/images/gia-cong/before-after-01.jpg';
                          }}
                        />
                      </div>
                      <div className="p-3">
                        <h3 className="font-sans font-semibold text-[13.5px] text-white leading-snug line-clamp-2">
                          {item.title}
                        </h3>
                        <span className="mt-1.5 inline-flex items-center gap-1 text-[12px] font-medium text-[#E51D24]">
                          <span>Xem dự án</span>
                          <ArrowRight className="w-3 h-3" />
                        </span>
                      </div>
                    </Link>
                  </Reveal>
                );
              })}
            </div>

            {/* Right Masonry Column: Medium, Tall, Medium, Tall */}
            <div className="space-y-2">
              {[1, 3, 5, 7].map((idx, pos) => {
                const item = homeShowcaseProjects[idx];
                if (!item) return null;
                const isTall = pos % 2 === 1;
                return (
                  <Reveal key={item.id} variant="fade-up" delay={pos * 60 + 40}>
                    <Link
                      to="/du-an"
                      className="block bg-revox-dark-surface rounded-2xl overflow-hidden border border-white/10 shadow-lg active:scale-[0.98] transition-transform"
                    >
                      <div className={`w-full overflow-hidden bg-black/40 ${isTall ? 'aspect-[3/4]' : 'aspect-[4/3.5]'}`}>
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-full h-full object-cover"
                          loading="lazy"
                          onError={(e) => {
                            e.target.onerror = null;
                            e.target.src = '/images/gia-cong/before-after-01.jpg';
                          }}
                        />
                      </div>
                      <div className="p-3">
                        <h3 className="font-sans font-semibold text-[13.5px] text-white leading-snug line-clamp-2">
                          {item.title}
                        </h3>
                        <span className="mt-1.5 inline-flex items-center gap-1 text-[12px] font-medium text-[#E51D24]">
                          <span>Xem dự án</span>
                          <ArrowRight className="w-3 h-3" />
                        </span>
                      </div>
                    </Link>
                  </Reveal>
                );
              })}
            </div>
          </div>

          {/* 9th Card Full-Width Finale so Masonry Ends Evenly */}
          {homeShowcaseProjects[8] && (
            <Reveal variant="fade-up" delay={120} className="mt-2">
              <Link
                to="/du-an"
                className="block bg-revox-dark-surface rounded-2xl overflow-hidden border border-white/10 shadow-lg active:scale-[0.98] transition-transform"
              >
                <div className="w-full aspect-[16/9] overflow-hidden bg-black/40">
                  <img
                    src={homeShowcaseProjects[8].image}
                    alt={homeShowcaseProjects[8].title}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="p-3.5 flex items-center justify-between gap-3">
                  <h3 className="font-sans font-semibold text-[14px] text-white leading-snug">
                    {homeShowcaseProjects[8].title}
                  </h3>
                  <span className="inline-flex items-center gap-1 text-[12px] font-medium text-[#E51D24] shrink-0">
                    <span>Xem dự án</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            </Reveal>
          )}
        </div>

        {/* Desktop 9 Projects Grid (>= 640px) — 100% preserved */}
        <StaggerContainer
          staggerDelay={80}
          className="hidden sm:grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {homeShowcaseProjects.map((item) => (
            <article
              key={item.id}
              className="bg-revox-dark-surface rounded-2xl overflow-hidden border border-white/10 group hover:border-revox-red/50 transition-all duration-300 flex flex-col hover:-translate-y-1.5"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-black/40">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = '/images/gia-cong/before-after-01.jpg';
                  }}
                />
                <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/60 backdrop-blur-md text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Eye className="w-4 h-4" />
                </div>
                <div className="absolute bottom-3 left-3">
                  <span className="text-[11px] font-semibold bg-revox-red/90 text-white px-2.5 py-0.5 rounded-md backdrop-blur-sm">
                    {item.categoryName}
                  </span>
                </div>
              </div>

              <div className="p-5 flex flex-col flex-1">
                <h3 className="font-bold text-base text-white group-hover:text-revox-red transition-colors mb-1.5">
                  {item.title}
                </h3>
                <p className="text-xs text-revox-neutral line-clamp-2 leading-relaxed flex-1">
                  {item.desc}
                </p>
                <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs font-semibold text-revox-red group-hover:text-white transition-colors">
                  <Link to="/du-an" className="inline-flex items-center gap-1">
                    <span>Xem dự án</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </StaggerContainer>

      </div>
    </section>
  );
};
