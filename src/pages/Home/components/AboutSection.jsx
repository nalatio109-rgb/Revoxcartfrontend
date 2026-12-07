import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, ShieldCheck, Layers, Sparkles } from 'lucide-react';
import { Badge } from '../../../components/common/Badge';
import { Reveal } from '../../../components/common/Reveal';

export const AboutSection = () => {
  const solutionTabs = [
    {
      id: 'solution',
      label: 'Giải pháp REVOX',
      badge: 'ABOUT REVOX',
      headingLine1: 'Không chỉ là sơn.',
      headingLine2: 'Đó là một giải pháp phục hồi.',
      description:
        'REVOX phát triển hệ sinh thái giải pháp đồng bộ: từ vật tư sơn nhựa & sơn da chuẩn OEM đến quy trình phục hồi và đổi màu nội thất chuyên sâu cho garage và detailing studio.',
      image: '/images/about/revox-solution-hero.jpg',
      alt: 'Kỹ thuật viên REVOX thi công phục hồi chi tiết nội thất ô tô chuẩn OEM cùng hệ vật tư và bảng màu đồng bộ tại studio',
      highlights: [
        {
          icon: Sparkles,
          title: 'Phục hồi chuẩn nguyên bản OEM',
          desc: 'Tái tạo bề mặt da & nhựa đúng kỹ thuật, giữ trọn cấu trúc vân hạt và độ mờ satin tự nhiên như xe xuất xưởng.'
        },
        {
          icon: ShieldCheck,
          title: 'Bảo vệ bề mặt & bám dính vượt trội',
          desc: 'Lớp phủ chuyên dụng chống tia UV, kháng mài mòn, bám chắc trên taplo, tapi cửa, console và ốp cột.'
        },
        {
          icon: Layers,
          title: 'Hệ sinh thái đồng bộ cho Garage & Studio',
          desc: 'Trọn bộ từ dung dịch xử lý nền, sơn lót tăng bám, sơn màu chuẩn OEM đến chuyển giao quy trình thi công thực chiến.'
        }
      ]
    },
    {
      id: 'partner',
      label: 'Chuyển giao Garage',
      badge: 'ĐỒNG HÀNH CÙNG GARAGE',
      headingLine1: 'Chuyển giao kỹ thuật thực chiến.',
      headingLine2: 'Đồng hành cùng xưởng dịch vụ.',
      description:
        'Không chỉ cung ứng vật tư, đội ngũ kỹ thuật REVOX trực tiếp tư vấn chọn mã sơn, hướng dẫn quy trình chuẩn SOP và đồng hành xử lý các ca phục hồi thực tế tại xưởng.',
      image: '/images/fanpage/hop_tac_1.jpg',
      alt: 'Đội ngũ REVOX tư vấn giải pháp và chuyển giao kỹ thuật cho đối tác Auto Garage',
      highlights: [
        {
          icon: Layers,
          title: 'Tư vấn đồng bộ theo mô hình xưởng',
          desc: 'Đề xuất đúng danh mục vật tư sơn nhựa, sơn da và dung dịch phụ trợ phù hợp từng quy mô garage & detailing studio.'
        },
        {
          icon: ShieldCheck,
          title: 'Chuyển giao quy trình & đào tạo bài bản',
          desc: 'Hướng dẫn nhận diện vật liệu, chọn sơn lót tăng bám LPP/LPOM, pha màu và kỹ thuật phun chuẩn bề mặt.'
        },
        {
          icon: CheckCircle2,
          title: 'Hỗ trợ kỹ thuật liên tục toàn quốc',
          desc: 'Đồng hành xử lý kỹ thuật qua hotline, Zalo và tài liệu chuyên sâu cho đa dạng dòng xe từ phổ thông đến xe sang.'
        }
      ]
    },
    {
      id: 'before_after',
      label: 'Trước & Sau thực tế',
      badge: 'HIỆU QUẢ PHỤC HỒI',
      headingLine1: 'Nhựa nội thất bạc màu?',
      headingLine2: 'Phục hồi sắc nét như mới.',
      description:
        'Thay vì tốn kém thời gian và chi phí tìm kiếm phụ tùng thay thế hiếm có, giải pháp sơn phục hồi REVOX tái tạo các chi tiết nhựa cũ bạc màu về trạng thái nguyên bản.',
      image: '/images/fanpage/nhua_bac_mau_22.jpg',
      alt: 'So sánh trước và sau phục hồi nhựa nội thất ô tô bạc màu bằng sơn REVOX',
      highlights: [
        {
          icon: CheckCircle2,
          title: 'Tối ưu chi phí thay mới phụ tùng',
          desc: 'Giải pháp kinh tế cho các dòng xe khó tìm linh kiện nội thất hoặc phụ tùng hãng có giá thành cao.'
        },
        {
          icon: Sparkles,
          title: 'Khôi phục sắc đen mờ chuẩn OEM',
          desc: 'Tái tạo bề mặt nhựa bạc màu thành tông màu sâu, mịn đều, không bóng loáng giả tạo.'
        },
        {
          icon: Layers,
          title: 'Đồng bộ trọn bộ chi tiết nội thất',
          desc: 'Áp dụng hiệu quả cho ốp cột, ốp cửa, hộc chứa đồ, yên ngựa và các cụm nhựa trong khoang xe.'
        }
      ]
    },
    {
      id: 'luxury',
      label: 'Bảng màu xe sang',
      badge: 'BẢNG MÀU & HOÀN THIỆN',
      headingLine1: 'Nâng tầm khoang lái.',
      headingLine2: 'Hoàn thiện chuẩn nội thất xe sang.',
      description:
        'Bảng màu REVOX đa dạng từ Đen nguyên bản đến Be, Nâu da bò, Đỏ rượu vang — đáp ứng trọn vẹn nhu cầu phục hồi zin lẫn cá nhân hóa đổi màu nội thất cao cấp.',
      image: '/images/fanpage/bang_mau_6.jpg',
      alt: 'Khoang nội thất xe sang hoàn thiện màu Be với sơn REVOX',
      highlights: [
        {
          icon: ShieldCheck,
          title: 'Lớp phủ bền bỉ & chống tia UV',
          desc: 'Bảo vệ bề mặt lâu dài trước nắng nóng, giữ màu sắc ổn định và hạn chế lão hóa nội thất.'
        },
        {
          icon: Sparkles,
          title: 'Bám dính chắc chắn, giữ trọn vân hạt',
          desc: 'Liên kết chặt chẽ trên da và nhựa nội thất mà không làm bít vân hay gây cảm giác chai cứng.'
        },
        {
          icon: CheckCircle2,
          title: 'Bảng màu đa dạng, dễ dàng thi công',
          desc: 'Dễ dàng đồng bộ màu sắc cho taplo, vô lăng, ghế da, tapi cửa và bệ tỳ tay trung tâm.'
        }
      ]
    }
  ];

  const [activeTab, setActiveTab] = useState(0);
  const currentTab = solutionTabs[activeTab];

  const mobileEditorialPoints = [
    {
      num: '01',
      title: 'Phục hồi chuẩn OEM',
      desc: 'Tái tạo bề mặt da và nhựa nội thất.',
    },
    {
      num: '02',
      title: 'Bảo vệ bề mặt',
      desc: 'Tăng độ bền và khả năng bám dính.',
    },
    {
      num: '03',
      title: 'Giải pháp đồng bộ',
      desc: 'Vật tư và quy trình thi công chuyên nghiệp.',
    },
  ];

  return (
    <section className="py-10 sm:py-20 lg:py-28 bg-white relative overflow-hidden">
      {/* Mobile-Only Clean White Editorial Layout (< 640px) */}
      <div className="sm:hidden">
        <div className="px-5 pb-4">
          <Reveal variant="fade-left" duration={700}>
            <h2 className="font-heading text-[20px] font-extrabold text-revox-dark tracking-tight leading-[1.3]">
              Không chỉ là sơn. Đó là nghệ thuật phục hồi.
            </h2>
            <p className="mt-2 text-[12.5px] text-revox-neutral-dark leading-relaxed font-normal">
              Giải pháp chuyên sâu cho từng bề mặt nội thất ô&nbsp;tô.
            </p>
          </Reveal>
        </div>

        {/* Soft Framed Studio Visual */}
        <Reveal variant="fade-left" delay={120} duration={750}>
          <div className="px-5 pb-2">
            <div className="relative w-full aspect-[4/3] rounded-[22px] bg-revox-dark overflow-hidden shadow-[0_14px_32px_rgba(15,23,42,0.14)] ring-1 ring-black/5">
              <img
                src={currentTab.image}
                alt={currentTab.alt}
                className="w-full h-full object-cover object-[50%_20%]"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = '/images/about/revox-solution-hero.jpg';
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-black/5"
              />
            </div>
          </div>
        </Reveal>

        {/* 3 Numbered Editorial Rows */}
        <div className="px-5 pt-1 divide-y divide-revox-neutral-border/70">
          {mobileEditorialPoints.map((item, idx) => (
            <Reveal key={item.num} variant="fade-left" delay={160 + idx * 70} duration={700}>
              <div className="py-4 flex items-start gap-3.5">
                <span className="font-heading text-[20px] font-bold text-revox-red leading-none w-8 shrink-0 pt-0.5">
                  {item.num}
                </span>
                <div className="min-w-0 flex-1">
                  <h4 className="font-heading text-[14px] font-bold text-revox-dark leading-snug">
                    {item.title}
                  </h4>
                  <p className="text-[12.5px] text-revox-neutral-dark mt-0.5 leading-relaxed font-normal">
                    {item.desc}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Desktop Layout (>= 640px) — 100% preserved */}
      <div className="hidden sm:block max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">

          {/* Left Column: Clean Full-Frame Visual + 4 Tabs */}
          <div className="lg:col-span-6 relative">
            <Reveal variant="fade-right" duration={800}>
              <div className="max-w-[540px] mx-auto">
                {/* Main Square Image - No cropped poster text, no colliding overlay badges */}
                <div className="rounded-3xl overflow-hidden shadow-2xl border border-revox-neutral-border aspect-square bg-revox-dark relative group">
                  <img
                    key={currentTab.image}
                    src={currentTab.image}
                    alt={currentTab.alt}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = '/images/about/revox-solution-hero.jpg';
                    }}
                  />
                </div>

                {/* 4 Quick-Switch Tab Buttons */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-3.5">
                  {solutionTabs.map((tab, idx) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(idx)}
                      className={`text-center p-2.5 rounded-xl border text-xs transition-all duration-200 cursor-pointer ${
                        activeTab === idx
                          ? 'bg-revox-red text-white border-revox-red shadow-md font-bold'
                          : 'bg-white hover:bg-revox-light text-revox-neutral-dark border-revox-neutral-border font-medium'
                      }`}
                    >
                      <span className="block truncate">{tab.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Column: Content Synced 100% with Active Image */}
          <div className="lg:col-span-6 space-y-5">
            <div key={currentTab.id} className="space-y-5 animate-fade-in">
              <div>
                <Badge variant="primary" className="mb-3">
                  {currentTab.badge}
                </Badge>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-revox-dark tracking-tight leading-tight">
                  <span className="block">{currentTab.headingLine1}</span>
                  <span className="block mt-1 sm:mt-1.5">{currentTab.headingLine2}</span>
                </h2>
              </div>

              <p className="text-base sm:text-[17px] text-revox-neutral-dark leading-relaxed font-normal">
                {currentTab.description}
              </p>

              {/* 3 Synced Highlight Points */}
              <div className="space-y-3 pt-1">
                {currentTab.highlights.map((item) => {
                  const ItemIcon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="flex items-start gap-3 p-3.5 rounded-2xl bg-revox-light/60 border border-revox-neutral-border/50 hover:bg-white hover:shadow-card transition-all"
                    >
                      <div className="w-8 h-8 rounded-xl bg-revox-red-light text-revox-red flex items-center justify-center shrink-0 mt-0.5">
                        <ItemIcon className="w-4 h-4" />
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-revox-dark">
                          {item.title}
                        </h4>
                        <p className="text-xs text-revox-neutral-dark mt-0.5 leading-relaxed font-normal">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* CTA button */}
              <div className="pt-2">
                <Link
                  to="/gioi-thieu"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-bold text-white bg-revox-dark hover:bg-revox-red transition-all duration-300 shadow-md group hover:-translate-y-0.5"
                >
                  <span>Khám phá thương hiệu</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
                </Link>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
