import React from 'react';
import { Link } from 'react-router-dom';
import { Reveal } from '../../../components/common/Reveal';

const FALLBACK_IMAGES = {
  LPP: '/images/products/home/revox-lpp-800.webp',
  LPOM: '/images/products/home/revox-lpom-800.webp',
  VPL: '/images/products/home/revox-vpl-4kg-800.webp',
  TPL: '/images/products/catalogue-20261103/plastic-tpl.webp'
};

const PLASTIC_PROCESSES = [
  {
    id: 'vpl',
    title: 'Quy trình sơn nhựa VPL',
    subtitle: 'Chọn lót theo vật liệu; dùng công thức của đúng dòng sơn.',
    steps: [
      {
        num: '01',
        title: 'CHUẨN BỊ NỀN',
        lines: [
          'Nhận biết loại nhựa; làm sạch, tẩy dầu và xử lý lớp phủ cũ theo tình trạng chi tiết.'
        ],
        products: []
      },
      {
        num: '02',
        title: 'LÓT THEO VẬT LIỆU',
        lines: [
          'Nhựa PP dùng sơn lót LPP.',
          'Nhựa POM/PA6 dùng lót LPOM.',
          'Nhựa ABS cần đánh giá nền phù hợp trước khi sơn.'
        ],
        products: ['LPP', 'LPOM']
      },
      {
        num: '03',
        title: 'PHA & PHUN MÀU',
        lines: [
          'Khuấy đều, pha theo hướng dẫn VPL. Lọc sơn khi cần và phun các lớp mỏng, đều.'
        ],
        products: ['VPL']
      },
      {
        num: '04',
        title: 'LÀM KHÔ & KIỂM TRA',
        lines: [
          'Làm khô theo hệ sơn và khả năng chịu nhiệt của chi tiết. Kiểm tra màu, độ mờ và nền trước lắp lại.'
        ],
        products: []
      }
    ]
  },
  {
    id: 'tpl',
    title: 'Quy trình sơn nhựa TPL',
    subtitle: 'Chọn lót theo vật liệu; dùng công thức của đúng dòng sơn.',
    steps: [
      {
        num: '01',
        title: 'CHUẨN BỊ NỀN',
        lines: [
          'Nhận biết loại nhựa; làm sạch, tẩy dầu và xử lý lớp phủ cũ theo tình trạng chi tiết.'
        ],
        products: []
      },
      {
        num: '02',
        title: 'LÓT THEO VẬT LIỆU',
        lines: [
          'Nhựa PP dùng sơn lót LPP.',
          'Nhựa POM/PA6 dùng lót LPOM.',
          'Nhựa ABS cần đánh giá nền phù hợp trước khi sơn.'
        ],
        products: ['LPP', 'LPOM']
      },
      {
        num: '03',
        title: 'PHA & PHUN MÀU',
        lines: [
          'Khuấy đều, pha theo hướng dẫn TPL. Lọc sơn khi cần và phun các lớp mỏng, đều.'
        ],
        products: ['TPL']
      },
      {
        num: '04',
        title: 'LÀM KHÔ & KIỂM TRA',
        lines: [
          'Làm khô theo hệ sơn và khả năng chịu nhiệt của chi tiết. Kiểm tra màu, độ mờ và nền trước lắp lại.'
        ],
        products: []
      }
    ]
  }
];

export const PlasticProcessGuides = ({ products = [] }) => {
  const findProductByCode = (code) =>
    products.find((p) => String(p.code || '').trim().toUpperCase() === code.toUpperCase());

  return (
    <div className="mb-12 sm:mb-16 pt-8 sm:pt-10 border-t border-revox-neutral-border/70">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10">
        {PLASTIC_PROCESSES.map((process, pIdx) => (
          <Reveal
            key={process.id}
            variant="fade-up"
            delay={pIdx * 100}
            duration={700}
          >
            <div>
              <h2 className="text-[22px] sm:text-3xl font-extrabold text-revox-dark tracking-tight leading-snug">
                {process.title}
              </h2>
              <p className="text-[13px] sm:text-sm text-revox-neutral-dark mt-1.5 mb-5 sm:mb-6 leading-relaxed">
                {process.subtitle}
              </p>

              <div className="flex flex-col">
                {process.steps.map((step, sIdx) => (
                  <React.Fragment key={step.num}>
                    <div className="bg-[#F5F6F8] rounded-2xl p-4 sm:p-5 border border-revox-neutral-border/50 flex flex-col sm:flex-row sm:items-center justify-between gap-3.5 sm:gap-4">
                      {/* Left: Number + Text */}
                      <div className="flex items-start gap-3 sm:gap-4 flex-1 min-w-0">
                        <span className="text-[18px] sm:text-xl font-extrabold text-revox-red font-heading leading-snug w-7 sm:w-8 shrink-0">
                          {step.num}
                        </span>
                        <div className="min-w-0 flex-1">
                          <h3 className="text-[13px] sm:text-sm font-extrabold text-revox-dark uppercase tracking-wide mb-1.5">
                            {step.title}
                          </h3>
                          <div className="space-y-1 text-[12.5px] sm:text-[13.5px] text-revox-dark/80 leading-relaxed">
                            {step.lines.map((line, lIdx) => (
                              <p key={lIdx}>{line}</p>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Right: Product Mini Thumbnails (Steps 02 & 03) */}
                      {step.products.length > 0 && (
                        <div className="flex items-start gap-2.5 pl-10 sm:pl-0 shrink-0">
                          {step.products.map((code) => {
                            const matched = findProductByCode(code);
                            const imgSrc =
                              matched?.imageUrl ||
                              matched?.image ||
                              FALLBACK_IMAGES[code];

                            const content = (
                              <div className="w-[62px] sm:w-[68px] flex flex-col items-start group">
                                <div className="w-full h-[68px] sm:h-[74px] rounded-xl bg-white border border-revox-neutral-border/70 p-1 flex items-center justify-center overflow-hidden shadow-xs group-hover:border-revox-red transition-colors">
                                  <img
                                    src={imgSrc}
                                    alt={`REVOX ${code}`}
                                    className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                                    loading="lazy"
                                    onError={(e) => {
                                      e.target.onerror = null;
                                      e.target.src = FALLBACK_IMAGES[code];
                                    }}
                                  />
                                </div>
                                <span className="text-[10.5px] font-bold text-revox-neutral-dark group-hover:text-revox-red mt-1 leading-none transition-colors">
                                  {code}
                                </span>
                              </div>
                            );

                            return matched ? (
                              <Link
                                key={code}
                                to={`/san-pham/${matched.id}`}
                                title={`Xem chi tiết ${matched.name} (${code})`}
                              >
                                {content}
                              </Link>
                            ) : (
                              <div key={code}>{content}</div>
                            );
                          })}
                        </div>
                      )}
                    </div>

                    {/* Vertical Red Connector Tick between steps */}
                    {sIdx < process.steps.length - 1 && (
                      <div className="w-[1.5px] h-3.5 bg-revox-red/40 ml-7 sm:ml-8 my-0.5" />
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
};
