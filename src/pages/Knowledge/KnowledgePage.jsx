import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Breadcrumb } from '../../components/common/Breadcrumb';
import { useArticles } from '../../hooks/useArticles';
import { apiService } from '../../services/apiService';
import { Reveal, StaggerContainer } from '../../components/common/Reveal';
import { Calendar, ArrowRight, BookOpen, Pencil } from 'lucide-react';

export const KnowledgePage = () => {
  const { articles } = useArticles();
  const [isAdmin, setIsAdmin] = useState(() => Boolean(apiService.getCurrentUser()));

  useEffect(() => {
    const syncAuth = () => setIsAdmin(Boolean(apiService.getCurrentUser()));
    window.addEventListener('revox:auth-changed', syncAuth);
    window.addEventListener('storage', syncAuth);
    return () => {
      window.removeEventListener('revox:auth-changed', syncAuth);
      window.removeEventListener('storage', syncAuth);
    };
  }, []);

  return (
    <div className="animate-fade-in pb-20">

      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-3 pb-1">
        <Breadcrumb items={[{ label: 'Kiến thức & Tài liệu' }]} className="mb-0" />
      </div>

      {/* Main Content Section */}
      <section className="pt-4 sm:pt-6 pb-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* 1. Bài viết theo nhu cầu (Articles) */}
          <div>
            <Reveal variant="fade-up" duration={700}>
              <header className="relative pb-6 sm:pb-8 mb-8 sm:mb-10 border-b border-revox-neutral-border">
                {/* Architectural red accent line on bottom-left */}
                <div className="absolute left-0 -bottom-[1px] w-20 sm:w-28 h-[2.5px] bg-revox-red rounded-full" />

                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 sm:gap-6">
                  <div className="min-w-0">
                    {/* Eyebrow */}
                    <div className="inline-flex items-center gap-2.5 mb-3">
                      <span className="w-7 h-[2px] bg-revox-red rounded-full" />
                      <span className="text-[11px] sm:text-xs font-extrabold uppercase tracking-[0.18em] text-revox-red">
                        Kiến thức chuyên sâu
                      </span>
                    </div>

                    {/* Title - stays cleanly on 1 line on desktop */}
                    <h1 className="text-[26px] sm:text-4xl lg:text-[42px] font-black text-revox-dark tracking-tight leading-[1.15]">
                      Kinh Nghiệm &amp;{' '}
                      <span className="text-revox-red">Kỹ Thuật Thi Công</span>
                    </h1>

                    {/* Description */}
                    <p className="text-[13.5px] sm:text-base text-revox-neutral-dark mt-3 max-w-2xl leading-relaxed">
                      Hướng dẫn thực tế về phục hồi da, sơn nhựa nội thất, đổi màu khoang lái và tối ưu vận hành cho garage.
                    </p>
                  </div>

                  {/* Right metadata */}
                  <div className="flex flex-wrap items-center gap-3 sm:gap-4 shrink-0">
                    <div className="inline-flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-revox-light border border-revox-neutral-border/80">
                      <BookOpen className="w-4 h-4 text-revox-red shrink-0" />
                      <div className="flex items-center gap-2 text-xs sm:text-[13px]">
                        <span className="font-extrabold text-revox-dark">
                          {articles.length} bài viết
                        </span>
                        <span className="text-revox-neutral-dark/40">•</span>
                        <span className="text-revox-neutral-dark font-medium">
                          Chuẩn REVOX SOP
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </header>
            </Reveal>

            {/* Mobile Only: Horizontal Editorial List (matching Image 2) */}
            <div className="md:hidden divide-y divide-revox-neutral-border/70">
              {articles.map((article, idx) => (
                <article
                  key={`mobile-${article.id}`}
                  className="group py-4 first:pt-0 last:pb-0 flex items-start gap-3.5"
                >
                  <Link
                    to={`/kien-thuc/${article.id}`}
                    className="block relative w-[108px] h-[108px] rounded-2xl overflow-hidden bg-revox-light shrink-0 border border-revox-neutral-border/60"
                  >
                    <img
                      src={article.image}
                      alt={article.title}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = '/images/blog/blog-04.jpg';
                      }}
                    />
                  </Link>

                  <div className="flex-1 min-w-0">
                    <div className="text-[11px] font-extrabold uppercase tracking-[0.06em] text-revox-red mb-1">
                      {String(idx + 1).padStart(2, '0')}
                      {article.publishedAt ? ` / ${article.publishedAt}` : ''}
                    </div>

                    <Link to={`/kien-thuc/${article.id}`}>
                      <h3 className="font-extrabold text-[15px] text-revox-dark group-hover:text-revox-red transition-colors line-clamp-2 leading-snug">
                        {article.title}
                      </h3>
                    </Link>

                    <p className="text-[12.5px] text-revox-neutral-dark mt-1 line-clamp-2 leading-relaxed">
                      {article.summary}
                    </p>

                    <div className="mt-2 flex items-center gap-3">
                      <Link
                        to={`/kien-thuc/${article.id}`}
                        className="inline-flex items-center gap-1 text-[12.5px] font-bold text-revox-red hover:underline"
                      >
                        <span>Xem bài viết</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                      {isAdmin && (
                        <Link
                          to={`/admin?tab=articles&edit=${encodeURIComponent(article.id)}`}
                          className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-500 hover:text-revox-red transition"
                        >
                          <Pencil className="w-3 h-3" />
                          <span>Sửa</span>
                        </Link>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Desktop / Tablet Only: Original 3-Column Articles Grid (unchanged) */}
            <StaggerContainer
              staggerDelay={80}
              className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {articles.map((article) => (
                <article
                  key={article.id}
                  className="group bg-white rounded-3xl border border-revox-neutral-border overflow-hidden shadow-card hover:shadow-card-hover hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <Link to={`/kien-thuc/${article.id}`} className="block relative aspect-[16/10] overflow-hidden bg-revox-light">
                      <img
                        src={article.image}
                        alt={article.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = '/images/blog/blog-04.jpg';
                        }}
                      />
                    </Link>

                    <div className="p-6">
                      {article.publishedAt && (
                        <div className="flex items-center gap-2 text-[11px] sm:text-[12.5px] text-revox-neutral-dark mb-2.5 sm:mb-3">
                          <span className="flex items-center gap-1.5">
                            <Calendar className="w-3.5 h-3.5 text-revox-red" />
                            {article.publishedAt}
                          </span>
                        </div>
                      )}

                      <Link to={`/kien-thuc/${article.id}`}>
                        <h3 className="font-bold text-base sm:text-[18px] text-revox-dark group-hover:text-revox-red transition-colors line-clamp-2 leading-snug sm:leading-[1.4]">
                          {article.title}
                        </h3>
                      </Link>

                      <p className="text-xs sm:text-[14.5px] text-revox-neutral-dark mt-2.5 sm:mt-3 line-clamp-3 leading-relaxed sm:leading-[1.65]">
                        {article.summary}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-2 sm:pt-3 border-t border-revox-neutral-border/60 flex items-center justify-between text-xs sm:text-[13.5px]">
                    <div className="flex items-center gap-3 ml-auto">
                      {isAdmin && (
                        <Link
                          to={`/admin?tab=articles&edit=${encodeURIComponent(article.id)}`}
                          className="inline-flex items-center gap-1 text-[11px] sm:text-xs font-bold text-slate-500 hover:text-revox-red transition"
                          title="Chỉnh sửa bài viết này trong Admin"
                        >
                          <Pencil className="w-3 h-3" />
                          <span>Sửa</span>
                        </Link>
                      )}
                      <Link
                        to={`/kien-thuc/${article.id}`}
                        className="font-bold text-revox-red hover:underline flex items-center gap-1"
                      >
                        <span>Xem bài viết</span>
                        <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </StaggerContainer>
          </div>

        </div>
      </section>

    </div>
  );
};
