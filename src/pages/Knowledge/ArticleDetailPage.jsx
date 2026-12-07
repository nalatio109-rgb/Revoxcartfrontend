import React, { useState, useEffect } from 'react';
import { useParams, Link, useOutletContext } from 'react-router-dom';
import { useArticles } from '../../hooks/useArticles';
import { Breadcrumb } from '../../components/common/Breadcrumb';
import {
  Calendar,
  ArrowRight,
  List
} from 'lucide-react';

export const ArticleDetailPage = () => {
  const { id } = useParams();
  const { onOpenConsultation } = useOutletContext();
  const { articles } = useArticles();

  const article = articles.find((a) => a.id === id || a.slug === id) || articles[0];
  const relatedArticles = articles.filter((a) => a.id !== article?.id).slice(0, 3);
  const hasToc = Boolean(article?.toc && article.toc.length > 0);
  const [activeTocId, setActiveTocId] = useState(() => article?.toc?.[0]?.id || '');

  useEffect(() => {
    if (!hasToc) return undefined;
    setActiveTocId(article.toc[0]?.id || '');

    const handleScroll = () => {
      const scrollY = window.scrollY + 145;
      let currentId = article.toc[0]?.id || '';
      for (const item of article.toc) {
        const el = document.getElementById(item.id);
        if (el) {
          const top = el.getBoundingClientRect().top + window.scrollY;
          if (top <= scrollY) {
            currentId = item.id;
          }
        }
      }
      setActiveTocId(currentId);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [article?.id, hasToc]);

  if (!article) return null;

  return (
    <div className="animate-fade-in pb-20">
      
      {/* Breadcrumb Header */}
      <section className="bg-gradient-to-b from-revox-light/70 to-white py-8 sm:py-10 border-b border-revox-neutral-border/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div>
            <div>
              <Breadcrumb
                items={[
                  { label: 'Kiến thức kỹ thuật', href: '/kien-thuc' },
                  { label: article.title }
                ]}
              />

              <div className="space-y-3.5">
                <h1 className="text-2xl sm:text-[30px] lg:text-[34px] font-black sm:font-extrabold text-revox-dark leading-tight sm:leading-[1.25] sm:tracking-[-0.02em] [text-wrap:normal]">
                  {article.title}
                </h1>

                {/* Metadata Bar — Ngày đăng */}
                {article.publishedAt && (
                  <div className="flex flex-wrap items-center gap-2 text-xs sm:text-[13.5px] text-revox-neutral-dark pt-3 border-t border-revox-neutral-border/60">
                    <span className="flex items-center gap-1.5 font-medium">
                      <Calendar className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-revox-red" />
                      <span>Ngày đăng: {article.publishedAt}</span>
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <section className="py-10 sm:py-12 bg-white">
        <div className={hasToc ? 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8' : 'max-w-3xl mx-auto px-4 sm:px-6 lg:px-8'}>
          <div className={hasToc ? 'lg:grid lg:grid-cols-12 lg:gap-10 items-start' : ''}>

            {/* Desktop Left Sticky Table of Contents (Mục lục bên trái) */}
            {hasToc && (
              <aside className="hidden lg:block lg:col-span-3 lg:sticky lg:top-28">
                <div className="bg-revox-light/85 p-5 rounded-2xl border border-revox-neutral-border/80 shadow-xs">
                  <div className="flex items-center gap-2 font-bold text-sm text-revox-dark mb-3 pb-2.5 border-b border-revox-neutral-border/70">
                    <List className="w-4 h-4 text-revox-red shrink-0" />
                    <span>Mục Lục Bài Viết</span>
                  </div>
                  <ul className="space-y-1">
                    {article.toc.map((item) => {
                      const isActive = activeTocId === item.id;
                      return (
                        <li key={item.id}>
                          <a
                            href={`#${item.id}`}
                            onClick={() => setActiveTocId(item.id)}
                            className={`block py-1.5 pl-3 text-[13.5px] leading-snug border-l-2 transition-colors ${
                              isActive
                                ? 'border-revox-red text-revox-red font-bold bg-white/70 rounded-r-lg'
                                : 'border-transparent text-revox-neutral-dark hover:text-revox-dark hover:border-revox-neutral-border'
                            }`}
                          >
                            {item.title}
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </aside>
            )}

            {/* Main Article Column */}
            <div className={hasToc ? 'lg:col-span-9' : ''}>
              {/* Featured Image */}
              <div className="rounded-3xl overflow-hidden shadow-card border border-revox-neutral-border mb-10 aspect-[16/9]">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Mobile / Tablet Inline Table of Contents (< 1024px) */}
              {hasToc && (
                <div className="lg:hidden bg-revox-light p-5 sm:p-6 rounded-2xl sm:rounded-3xl border border-revox-neutral-border mb-8">
                  <div className="flex items-center gap-2 font-bold text-sm text-revox-dark mb-3">
                    <List className="w-4 h-4 text-revox-red" />
                    <span>Mục Lục Nội Dung Bài Viết:</span>
                  </div>
                  <ul className="space-y-1.5 text-xs sm:text-sm">
                    {article.toc.map((item) => (
                      <li key={item.id}>
                        <a
                          href={`#${item.id}`}
                          className="text-revox-neutral-dark hover:text-revox-red hover:underline transition-colors block py-0.5"
                        >
                          {item.title}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Rich Content Article HTML */}
              <div
                className="revox-article max-w-none text-revox-dark/90 leading-relaxed"
                dangerouslySetInnerHTML={{ __html: article.contentHtml }}
              />

              {/* Fast Consultation Trigger */}
              <div className="mt-12 p-6 sm:p-8 rounded-3xl bg-revox-dark text-white text-center space-y-4">
                <h3 className="text-xl sm:text-2xl font-bold">Bạn Gặp Thắc Mắc Kỹ Thuật Khi Đọc Bài Viết Này?</h3>
                <p className="text-xs sm:text-[15px] sm:leading-relaxed text-revox-neutral max-w-md sm:max-w-lg mx-auto">
                  Đội ngũ kỹ sư REVOX sẵn sàng giải đáp và hướng dẫn chi tiết quy trình xử lý thực tế cho trường hợp cụ thể của xưởng bạn.
                </p>
                <button
                  type="button"
                  onClick={() => onOpenConsultation({ name: `Tư vấn về bài viết: ${article.title}` })}
                  className="px-6 sm:px-7 py-3 sm:py-3.5 rounded-full text-xs sm:text-sm font-bold text-white bg-revox-red hover:bg-revox-red-hover transition-colors shadow-red-glow"
                >
                  Đặt câu hỏi cho kỹ sư REVOX
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Related Articles */}
      {relatedArticles.length > 0 && (
        <section className="py-16 bg-revox-light/40 border-t border-revox-neutral-border/60">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h3 className="text-2xl sm:text-[28px] font-bold text-revox-dark mb-8">
              Bài Viết Kỹ Thuật Cùng Chủ Đề
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {relatedArticles.map((rel) => (
                <div key={rel.id} className="bg-white p-6 rounded-3xl border border-revox-neutral-border shadow-card flex flex-col justify-between">
                  <div>
                    <div className="aspect-[16/10] rounded-2xl overflow-hidden mb-4 bg-revox-light">
                      <img src={rel.image} alt={rel.title} className="w-full h-full object-cover" />
                    </div>
                    <span className="text-[11px] sm:text-[12.5px] text-revox-neutral-dark">{rel.publishedAt}</span>
                    <h4 className="text-sm sm:text-[17px] font-bold text-revox-dark mt-1 line-clamp-2 leading-snug">{rel.title}</h4>
                    <p className="text-xs sm:text-[14px] sm:leading-relaxed text-revox-neutral-dark mt-2 line-clamp-2">{rel.summary}</p>
                  </div>
                  <div className="pt-4 mt-4 border-t border-revox-neutral-border/60">
                    <Link
                      to={`/kien-thuc/${rel.id}`}
                      className="text-xs sm:text-[13.5px] font-bold text-revox-red hover:underline flex items-center gap-1"
                    >
                      <span>Đọc bài viết</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

    </div>
  );
};

