import React from 'react';
import { Link } from 'react-router-dom';
import { Reveal } from '../../../components/common/Reveal';

const FALLBACK_IMAGES = {
  '412D': '/images/products/home/revox-403d-lam-sach-nhe-800.webp',
  '1230D': '/images/products/home/revox-1230d-ba-sua-da-800.webp',
  '1608D': '/images/products/catalogue-20261103/03-1.webp',
  '1307K': '/images/products/catalogue-20261103/03-0.webp',
  '1209D': '/images/products/catalogue-20261103/12-1.webp',
  '1208D': '/images/products/catalogue-20261103/12-1.webp',
  '2009D A+B': '/images/products/catalogue-20261103/12-5.webp'
};

const LEATHER_PROCESSES = [
  {
    id: 'leather-recolor',
    title: 'Quy trình phục hồi màu da',
    subtitle: 'Dành cho nền da trơn phù hợp; chọn công thức riêng của mã màu.',
    steps: [
      {
        num: '01',
        title: 'LÀM SẠCH & ĐÁNH GIÁ',
        lines: [
          'Vệ sinh bằng cleaner phù hợp. Kiểm tra lớp phủ cũ, màu dây trên khăn và tình trạng nền.'
        ],
        products: ['412D']
      },
      {
        num: '02',
        title: 'SỬA NỀN / TĂNG BÁM',
        lines: [
          'Bả vùng khuyết khi cần, để khô và xử lý lại bề mặt. Dùng lớp tăng bám khi hệ yêu cầu.'
        ],
        products: ['1230D', '1608D']
      },
      {
        num: '03',
        title: 'LÊN MÀU',
        lines: [
          'Khuấy, pha và phun theo hướng dẫn riêng 1307K. Không áp công thức 130xA hoặc thêm phụ gia tùy ý.'
        ],
        products: ['1307K']
      },
      {
        num: '04',
        title: 'CỐ ĐỊNH & ĐÁNH GIÁ',
        lines: [
          'Chọn lớp cố định tương thích. Kiểm tra độ bóng, cảm giác và màu rời sau khi đạt điều kiện sử dụng.'
        ],
        products: ['1209D']
      }
    ]
  },
  {
    id: 'leather-repair-grain',
    title: 'Quy trình sửa khuyết và phục hồi vân',
    subtitle: 'Tách rõ sửa kết cấu, bả bề mặt và chế khuôn lấy vân.',
    steps: [
      {
        num: '01',
        title: 'KIỂM TRA VÙNG HƯ',
        lines: [
          'Xác định trầy bề mặt, khuyết hay rách. Nền rách chịu lực cần phương án gia cường riêng trước bả.'
        ],
        products: []
      },
      {
        num: '02',
        title: 'BẢ & TẠO MẶT NỀN',
        lines: [
          'Trát 1230D vào vùng khuyết phù hợp. Chờ khô hoàn toàn rồi nhám phẳng. Không dùng bả thay keo dán rách.'
        ],
        products: ['1230D']
      },
      {
        num: '03',
        title: 'CHẾ KHUÔN / PHỤC HỒI VÂN',
        lines: [
          '2009D A+B dùng chế khuôn lấy vân. Chỉ ép vân trên vùng sửa và vật liệu cho phép.'
        ],
        products: ['2009D A+B']
      },
      {
        num: '04',
        title: 'MÀU & HOÀN THIỆN',
        lines: [
          'Lên màu tương thích, hoàn thiện theo mẫu. Kiểm tra vùng chuyển tiếp, vân và cảm giác bề mặt.'
        ],
        products: ['1307K', '1208D']
      }
    ]
  }
];

export const LeatherProcessGuides = ({ products = [] }) => {
  const findProductByCode = (code) => {
    const normalized = code.toUpperCase().replace(/\s+/g, '');
    return products.find((p) => {
      const pCode = String(p.code || '').trim().toUpperCase().replace(/\s+/g, '');
      return pCode === normalized || pCode.startsWith(normalized.split('A+B')[0]);
    });
  };

  return (
    <div className="mb-12 sm:mb-16 pt-8 sm:pt-10 border-t border-revox-neutral-border/70">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10">
        {LEATHER_PROCESSES.map((process, pIdx) => (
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

                      {/* Right: Product Mini Thumbnails */}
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
                                <span className="text-[10.5px] font-bold text-revox-neutral-dark group-hover:text-revox-red mt-1 leading-none transition-colors whitespace-nowrap">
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
