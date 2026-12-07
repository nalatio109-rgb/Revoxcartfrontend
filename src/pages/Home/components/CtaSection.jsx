import React from 'react';
import { Link } from 'react-router-dom';
import { PhoneCall, ArrowRight, ShieldCheck, Sparkles, MessageCircle, Mail, MapPin } from 'lucide-react';
import { companyInfo } from '../../../data/companyInfo';
import { Reveal } from '../../../components/common/Reveal';

export const CtaSection = ({ onOpenConsultation }) => {
  return (
    <section className="py-20 lg:py-24 bg-revox-dark text-white relative overflow-hidden">
      {/* Background radial glows & automotive grid */}
      <div className="absolute inset-0 bg-tech-grid-dark opacity-50 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-revox-red/15 rounded-full blur-3xl pointer-events-none animate-pulse-subtle" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <Reveal variant="zoom-in" duration={800}>
          <div className="bg-gradient-to-r from-revox-dark-surface via-revox-dark-card to-revox-dark-surface p-8 sm:p-12 lg:p-16 rounded-3xl border border-white/10 shadow-dark-glow relative overflow-hidden">
            
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              
              {/* Text & CTAs (8 cols) */}
              <div className="lg:col-span-8 space-y-6 text-center lg:text-left">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 text-xs font-semibold text-white/90 border border-white/15">
                  <Sparkles className="w-3.5 h-3.5 text-revox-red" />
                  <span>BẮT ĐẦU CÙNG REVOX</span>
                </div>

                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
                  <span className="block">Bạn cần tư vấn sản phẩm</span>
                  <span className="block text-revox-red mt-1.5 sm:mt-2.5">hay thi công?</span>
                </h2>

                <p className="text-sm sm:text-base text-revox-neutral max-w-2xl leading-relaxed">
                  Trao đổi cùng đội ngũ REVOX về tình trạng bề mặt và giải pháp phù hợp: từ chọn đúng loại sơn da, sơn nhựa đến tư vấn khóa đào tạo nghề 3 tháng và gia công cho garage.
                </p>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
                  <button
                    type="button"
                    onClick={onOpenConsultation}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-bold text-sm text-white bg-revox-red hover:bg-revox-red-hover transition-all duration-300 shadow-red-glow hover:shadow-2xl active:scale-95 group hover:-translate-y-0.5"
                  >
                    <PhoneCall className="w-4 h-4" />
                    <span>Nhận tư vấn ngay</span>
                  </button>

                  <Link
                    to="/lien-he"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-bold text-sm text-white bg-white/10 hover:bg-white/20 transition-all duration-300 border border-white/20 active:scale-95 hover:-translate-y-0.5"
                  >
                    <MessageCircle className="w-4 h-4 text-revox-red" />
                    <span>Gửi yêu cầu liên hệ</span>
                  </Link>
                </div>

                {/* Guarantees */}
                <div className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-xs text-revox-neutral">
                  <div className="flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-green-400" />
                    <span>Tư vấn đúng chủng loại vật liệu</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-green-400" />
                    <span>Hỗ trợ kỹ thuật 24/7 qua Zalo</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-green-400" />
                    <span>Giao hàng nhanh từ Hà Nội &amp; Đà Nẵng</span>
                  </div>
                </div>
              </div>

              {/* Quick Contact Box on Right (4 cols) */}
              <div className="lg:col-span-4 bg-white/5 backdrop-blur-md p-6 rounded-2xl border border-white/10 text-center space-y-4">
                <span className="text-xs uppercase tracking-wider text-revox-neutral block">
                  Hotline tư vấn trực tiếp
                </span>
                <div className="space-y-3 text-left">
                  {companyInfo.branches.map((branch, idx) => (
                    <div key={branch.id} className={idx > 0 ? 'pt-2.5 border-t border-white/10 space-y-1' : 'space-y-1'}>
                      <a
                        href={`tel:${branch.hotlineTel}`}
                        className="text-lg sm:text-xl font-black text-revox-red hover:text-white transition-colors block tracking-tight font-mono leading-tight"
                      >
                        {branch.hotline}
                      </a>
                      <p className="flex items-start gap-1.5 text-[11px] text-revox-neutral leading-snug">
                        <MapPin className="w-3.5 h-3.5 text-revox-red shrink-0 mt-0.5" />
                        <span>{branch.address}</span>
                      </p>
                    </div>
                  ))}
                  <p className="flex items-center gap-1.5 text-xs text-revox-neutral pt-2 border-t border-white/10">
                    <Mail className="w-3.5 h-3.5 text-revox-red shrink-0" />
                    <span>{companyInfo.email}</span>
                  </p>
                </div>
                <div className="pt-2">
                  <Link
                    to="/san-pham"
                    className="inline-flex items-center justify-center gap-1.5 w-full py-2.5 rounded-xl text-xs font-bold text-revox-dark bg-white hover:bg-revox-light transition-colors"
                  >
                    <span>Xem danh mục 36 sản phẩm</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>

            </div>

          </div>
        </Reveal>
      </div>
    </section>
  );
};
