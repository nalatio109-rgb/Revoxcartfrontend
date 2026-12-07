import React from 'react';
import { Link } from 'react-router-dom';
import { Reveal } from '../../../components/common/Reveal';

const FALLBACK_IMAGES = {
  '406D': '/images/products/catalogue-20261103/08-1.webp',
  '101D-110D': '/images/products/revox-packaging/revox-101d-110d-mau-da-lon.png',
  '201D / 202D / 203D': '/images/products/revox-packaging/revox-506d-nhua-phoi-da-lon.png',
  '506D / 506A': '/images/products/revox-packaging/revox-506d-co-dinh-da-lon.png'
};

const FELT_STEPS = [
  {
    num: '01',
    title: 'VỆ SINH',
    lines: [
      'Dùng 406D với khăn trắng sạch theo tình trạng bẩn. Để nền đạt điều kiện trước bước màu.'
    ],
    products: [{ code: '406D', matchKey: '406D' }]
  },
  {
    num: '02',
    title: 'CHẢI LÔNG & CHỌN NHÁNH',
    lines: [
      'Chải nhẹ theo bề mặt. Chọn làm tươi sắc độ hoặc phục hồi/đổi màu; không bắt buộc dùng cả hai.'
    ],
    products: []
  },
  {
    num: '03',
    title: 'PHỤC HỒI MÀU',
    lines: [
      'Dùng màu 101D-110D khi cần lên màu; 201D/202D/203D cho nhánh làm tươi phù hợp.'
    ],
    products: [
      { code: '101D-110D', matchKey: '101D' },
      { code: '201D / 202D / 203D', matchKey: '201D' }
    ]
  },
  {
    num: '04',
    title: 'CỐ ĐỊNH & KIỂM TRA',
    lines: [
      'Dùng 506D/506A theo đúng hệ khi cần. Phun trực tiếp, kiểm tra màu rời, sắc độ và lông sau khô.'
    ],
    products: [{ code: '506D / 506A', matchKey: '506D' }]
  }
];

export const FeltProcessGuide = ({ products = [] }) => {
  const findProductByKey = (matchKey) => {
    const key = matchKey.toUpperCase();
    return products.find((p) =>
      String(p.code || '').trim().toUpperCase().includes(key)
    );
  };

  return (
    <div className="mb-12 sm:mb-16 pt-8 sm:pt-10 border-t border-revox-neutral-border/70">
      <Reveal variant="fade-up" duration={700}>
        <div className="max-w-3xl">
          <h2 className="text-[22px] sm:text-3xl font-extrabold text-revox-dark tracking-tight leading-snug">
            Quy trình phục hồi nỉ
          </h2>
          <p className="text-[13px] sm:text-sm text-revox-neutral-dark mt-1.5 mb-5 sm:mb-6 leading-relaxed">
            Áp dụng trong phạm vi da lộn/nubuck phù hợp; thử nền thực tế trước.
          </p>

          <div className="flex flex-col">
            {FELT_STEPS.map((step, sIdx) => (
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

                  {/* Right: Product Mini Thumbnails */}
                  {step.products.length > 0 && (
                    <div className="flex items-start gap-2.5 pl-10 sm:pl-0 shrink-0">
                      {step.products.map(({ code, matchKey }) => {
                        const matched = findProductByKey(matchKey);
                        const imgSrc =
                          matched?.imageUrl ||
                          matched?.image ||
                          FALLBACK_IMAGES[code];

                        const content = (
                          <div className="w-[74px] sm:w-[82px] flex flex-col items-start group">
                            <div className="w-full h-[72px] sm:h-[78px] rounded-xl bg-white border border-revox-neutral-border/70 p-1 flex items-center justify-center overflow-hidden shadow-xs group-hover:border-revox-red transition-colors">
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
                            <span className="text-[10px] font-bold text-revox-neutral-dark group-hover:text-revox-red mt-1 leading-tight transition-colors">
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
                {sIdx < FELT_STEPS.length - 1 && (
                  <div className="w-[1.5px] h-3.5 bg-revox-red/40 ml-7 sm:ml-8 my-0.5" />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </Reveal>
    </div>
  );
};
