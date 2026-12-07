import React, { useState, useMemo } from 'react';
import { Link, useOutletContext } from 'react-router-dom';
import { Breadcrumb } from '../../components/common/Breadcrumb';
import { Badge } from '../../components/common/Badge';
import { BeforeAfterSlider } from '../../components/common/BeforeAfterSlider';
import { galleryProjects, projectCategories, projectsData } from '../../data/projectsData';
import { Reveal, StaggerContainer } from '../../components/common/Reveal';
import { DarkParticleNetwork } from '../../components/common/DarkParticleNetwork';
import { ArrowRight, Eye, PhoneCall, CheckCircle2, Clock, X } from 'lucide-react';
import { companyInfo } from '../../data/companyInfo';

export const ProjectsPage = () => {
  const { onOpenConsultation } = useOutletContext();
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [activeModalImage, setActiveModalImage] = useState(null);

  const filteredGallery = useMemo(() => {
    if (selectedFilter === 'all') return galleryProjects;
    return galleryProjects.filter((p) => p.category === selectedFilter);
  }, [selectedFilter]);

  return (
    <div className="animate-fade-in pb-20">
      
      {/* 1. Page Hero */}
      <section className="bg-gradient-to-b from-revox-light/70 to-white py-12 sm:py-16 border-b border-revox-neutral-border/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: 'Dự án thực tế' }]} />

          <Reveal variant="fade-up" className="max-w-3xl">
            <Badge variant="primary" className="mb-3">
              HỒ SƠ HÌNH ẢNH REVOX
            </Badge>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-revox-dark tracking-tight leading-tight">
              Dự án thực tế.
            </h1>
            <p className="mt-4 text-base sm:text-lg text-revox-neutral-dark leading-relaxed">
              Các chi tiết nội thất sau khi phục hồi hoặc đổi màu. Nhấn vào ảnh để xem lớn; thông tin xe và khách hàng không được công bố.
            </p>
          </Reveal>
        </div>
      </section>

      {/* 2. Thư viện hoàn thiện: Filter & Gallery Grid */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="mb-8">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-revox-dark mb-2">
              Thư viện hoàn thiện
            </h2>
            <p className="text-xs sm:text-sm text-revox-neutral-dark">
              Hình ảnh được nhóm theo mục đích xử lý. Màu hiển thị có thể thay đổi theo màn hình và điều kiện ánh sáng.
            </p>
          </div>

          {/* Filter Pills */}
          <Reveal variant="fade-up" delay={100}>
            <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 no-scrollbar">
              {projectCategories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedFilter(cat.id)}
                  className={`px-5 py-2 rounded-full text-xs sm:text-sm font-bold whitespace-nowrap transition-all duration-200 border ${
                    selectedFilter === cat.id
                      ? 'bg-revox-red text-white border-revox-red shadow-red-glow'
                      : 'bg-revox-light text-revox-dark border-revox-neutral-border hover:bg-revox-neutral-border/60'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </Reveal>

          {/* Gallery Grid (10 Items) */}
          <StaggerContainer
            key={selectedFilter}
            staggerDelay={60}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16"
          >
            {filteredGallery.map((item) => (
              <div
                key={item.id}
                onClick={() => setActiveModalImage(item)}
                className="group cursor-pointer bg-white rounded-2xl overflow-hidden border border-revox-neutral-border shadow-card hover:shadow-card-hover hover:-translate-y-1.5 transition-all flex flex-col"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-revox-dark">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="p-3 rounded-full bg-white/90 text-revox-dark shadow-md">
                      <Eye className="w-5 h-5 text-revox-red" />
                    </span>
                  </div>
                  <div className="absolute top-3 left-3">
                    <span className="text-[11px] font-bold bg-revox-dark/85 backdrop-blur-md text-white px-2.5 py-0.5 rounded-md border border-white/10">
                      {item.categoryName}
                    </span>
                  </div>
                </div>

                <div className="p-5 flex flex-col flex-1">
                  <h3 className="font-bold text-base text-revox-dark group-hover:text-revox-red transition-colors mb-1">
                    {item.title}
                  </h3>
                  <p className="text-xs text-revox-neutral-dark mt-1 flex-1">
                    {item.desc}
                  </p>
                  <div className="mt-4 pt-3 border-t border-revox-neutral-border/60 flex items-center justify-between text-xs font-semibold text-revox-red">
                    <span>{item.subtitle}</span>
                    <span className="text-revox-neutral-dark text-[11px]">Xem ảnh lớn →</span>
                  </div>
                </div>
              </div>
            ))}
          </StaggerContainer>

          {/* Interactive Before & After Case Studies */}
          <div className="mt-16 pt-12 border-t border-revox-neutral-border">
            <div className="mb-8">
              <span className="text-xs font-bold uppercase tracking-wider text-revox-red">
                SO SÁNH TRỰC QUAN
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-revox-dark mt-1">
                Chi tiết các ca phục hồi tiêu biểu
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {projectsData.map((project) => (
                <div
                  key={project.id}
                  className="bg-white rounded-3xl border border-revox-neutral-border p-5 shadow-card space-y-4"
                >
                  <BeforeAfterSlider
                    beforeImage={project.beforeImg}
                    afterImage={project.afterImg}
                    beforeLabel="Trước"
                    afterLabel="Sau"
                    aspectRatio="aspect-[16/10]"
                  />
                  <div>
                    <span className="text-[11px] font-bold text-revox-red bg-revox-red-light px-2.5 py-0.5 rounded-full">
                      {project.carModel}
                    </span>
                    <h3 className="font-bold text-base text-revox-dark mt-2 line-clamp-1">
                      {project.title}
                    </h3>
                    <p className="text-xs text-revox-neutral-dark mt-1 line-clamp-2">
                      {project.shortDesc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Section: Gửi ảnh bề mặt hiện tại */}
          <Reveal variant="fade-up" delay={200}>
            <div className="relative overflow-hidden mt-16 p-8 sm:p-12 rounded-3xl bg-[#09090B] text-white text-center shadow-dark-glow border border-white/10">
              <div className="absolute inset-0 bg-tech-grid-dark opacity-50 pointer-events-none" />
              <DarkParticleNetwork density="low" maxDistance={135} opacity={0.9} />
              <div className="relative z-10 space-y-4">
              <span className="text-xs font-bold text-revox-red uppercase tracking-wider">
                TƯ VẤN TRỰC TIẾP
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold">
                Gửi ảnh bề mặt hiện tại.
              </h2>
              <p className="text-xs sm:text-sm text-revox-neutral max-w-xl mx-auto leading-relaxed">
                REVOX sẽ xem tình trạng, trao đổi màu mong muốn và đề xuất phương án xử lý phù hợp cho xe của bạn.
              </p>
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
                <a
                  href={`tel:${companyInfo.hotlineTel}`}
                  className="px-8 py-3.5 rounded-full text-xs font-bold text-white bg-revox-red hover:bg-revox-red-hover transition-colors shadow-red-glow font-mono flex items-center gap-2"
                >
                  <PhoneCall className="w-4 h-4" />
                  <span>Gọi ngay: {companyInfo.hotline}</span>
                </a>
                <button
                  type="button"
                  onClick={() => onOpenConsultation()}
                  className="px-8 py-3.5 rounded-full text-xs font-bold text-revox-dark bg-white hover:bg-revox-light transition-colors"
                >
                  Nhận tư vấn phục hồi
                </button>
              </div>
              </div>
            </div>
          </Reveal>

        </div>
      </section>

      {/* Lightbox Modal */}
      {activeModalImage && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setActiveModalImage(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-revox-dark rounded-3xl overflow-hidden border border-white/20 shadow-2xl p-2"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveModalImage(null)}
              className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-revox-red transition-colors"
              aria-label="Đóng"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={activeModalImage.image}
              alt={activeModalImage.title}
              className="w-full max-h-[70vh] object-contain rounded-2xl"
            />
            <div className="p-4 text-white">
              <span className="text-xs text-revox-red font-bold uppercase">{activeModalImage.categoryName}</span>
              <h3 className="text-lg font-bold mt-0.5">{activeModalImage.title}</h3>
              <p className="text-xs text-revox-neutral mt-1">{activeModalImage.desc}</p>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
