import React, { useState, useEffect } from 'react';
import { Breadcrumb } from '../../components/common/Breadcrumb';
import { Badge } from '../../components/common/Badge';
import { SectionHeading } from '../../components/common/SectionHeading';
import { companyInfo } from '../../data/companyInfo';
import { faqData } from '../../data/faqData';
import { apiService } from '../../services/apiService';
import { Reveal, StaggerContainer } from '../../components/common/Reveal';
import { DarkParticleNetwork } from '../../components/common/DarkParticleNetwork';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Send, 
  CheckCircle2, 
  Check, 
  HelpCircle,
  Building2,
  Factory,
  Package,
  GraduationCap,
  Palette
} from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';

export const ContactPage = () => {
  const [searchParams] = useSearchParams();
  const productParam = searchParams.get('product') || '';

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    company: '',
    service: productParam ? 'Phân phối vật tư' : '',
    message: productParam ? `Tôi cần báo giá sản phẩm: ${productParam}` : '',
    privacyConsent: true
  });

  useEffect(() => {
    if (productParam) {
      setFormData((prev) => ({
        ...prev,
        service: prev.service || 'Phân phối vật tư',
        message: `Tôi cần báo giá sản phẩm: ${productParam}`
      }));
    }
  }, [productParam]);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setFormData(prev => ({
      ...prev,
      [e.target.name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.phone.trim() || !formData.message.trim()) {
      setErrorMessage('Vui lòng điền họ tên, số điện thoại và nội dung cần tư vấn!');
      return;
    }

    setIsSubmitting(true);
    setErrorMessage('');

    try {
      const res = await apiService.submitConsultation({
        fullName: formData.name.trim(),
        phone: formData.phone.trim(),
        email: formData.email.trim(),
        carModel: formData.company.trim() || 'Liên hệ trực tiếp',
        serviceNeed: formData.service || 'Tư vấn từ trang Liên hệ',
        notes: formData.message.trim(),
        source: 'Trang Liên hệ (/lien-he)'
      });
      if (res.success) {
        setIsSent(true);
      }
    } catch (err) {
      setErrorMessage('Có lỗi xảy ra. Quý khách vui lòng gọi hotline ' + companyInfo.hotline);
    } finally {
      setIsSubmitting(false);
    }
  };

  const servicesList = [
    'Sơn nhựa nội thất ô tô',
    'Sơn da nội thất ô tô',
    'Dịch vụ sơn nội thất cho Garage & Đối tác',
    'Phân phối vật tư',
    'Đào tạo kỹ thuật',
    'Đổi màu nội thất',
    'Hợp tác đối tác / gara'
  ];

  return (
    <div className="animate-fade-in pb-8 sm:pb-20">
      
      {/* 1. Main Contact Section (Form + Info) */}
      <section id="contact-form" className="pt-3 sm:pt-6 pb-10 sm:pb-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: 'Liên hệ' }]} className="mb-3 sm:mb-6" />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-12 lg:gap-16">
            
            {/* Left Column (5 cols): Info & Services List */}
            <div className="lg:col-span-5">

              {/* Mobile-Only Editorial Header & 2-Branch Grid (< 640px) — matching AboutPage */}
              <div className="sm:hidden space-y-4">
                <Reveal variant="fade-up" duration={650}>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-revox-red-light text-revox-red text-[10.5px] font-bold uppercase tracking-wider mb-2">
                    ĐỒNG HÀNH CÙNG ĐỐI TÁC
                  </span>
                  <h1 className="text-[26px] font-extrabold text-revox-dark tracking-normal leading-tight">
                    Kết nối cùng <span className="text-revox-red">REVOX</span>
                  </h1>
                  <p className="text-[13.5px] text-revox-neutral-dark mt-1.5 leading-[1.6]">
                    Đồng hành cùng gara, detailing studio và kỹ thuật viên phục hồi nội thất ô tô.
                  </p>
                </Reveal>

                {/* 2-Column Branch Contact Cards */}
                <div className="grid grid-cols-2 gap-2.5">
                  {companyInfo.branches.map((branch) => (
                    <div
                      key={`mob-${branch.id}`}
                      className="bg-[#F7F8FA] rounded-2xl p-3 border border-revox-neutral-border/70 flex flex-col justify-between gap-2"
                    >
                      <div>
                        <span className="text-[10px] font-extrabold uppercase tracking-wider text-revox-red block mb-1">
                          {branch.label}
                        </span>
                        <a
                          href={`tel:${branch.hotlineTel}`}
                          className="font-mono font-black text-[14.5px] text-revox-dark hover:text-revox-red block leading-tight mb-1.5"
                        >
                          {branch.hotline}
                        </a>
                        <p className="text-[11.5px] text-revox-neutral-dark leading-[1.45]">
                          {branch.address}
                        </p>
                      </div>
                      <a
                        href={`tel:${branch.hotlineTel}`}
                        className="inline-flex items-center justify-center gap-1 py-1.5 px-2.5 rounded-xl bg-white border border-revox-neutral-border text-[11px] font-bold text-revox-red active:scale-[0.98] transition-transform"
                      >
                        <Phone className="w-3 h-3" />
                        <span>Gọi ngay</span>
                      </a>
                    </div>
                  ))}
                </div>

                {/* Compact Email Strip */}
                <a
                  href={`mailto:${companyInfo.email}`}
                  className="flex items-center gap-2 px-3.5 py-2.5 rounded-2xl bg-[#F7F8FA] border border-revox-neutral-border/70 text-[12.5px] font-semibold text-revox-dark"
                >
                  <Mail className="w-3.5 h-3.5 text-revox-red shrink-0" />
                  <span className="truncate">{companyInfo.email}</span>
                </a>
              </div>

              {/* Desktop Left Column (>= 640px) — 100% Unchanged */}
              <div className="hidden sm:block space-y-6">
                <Reveal variant="fade-right">
                  <span className="text-xs font-bold uppercase tracking-wider text-revox-red">
                    ĐỒNG HÀNH CÙNG ĐỐI TÁC
                  </span>
                  <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-black text-revox-dark tracking-normal mt-2 leading-[1.18]">
                    <span className="block">Kết nối cùng</span>
                    <span className="block text-revox-red mt-1">REVOX</span>
                  </h1>
                  <p className="text-sm text-revox-neutral-dark mt-3 leading-relaxed">
                    REVOX đồng hành cùng gara, detailing studio, kỹ thuật viên và đối tác trong lĩnh vực sơn và phục hồi nội thất ô tô.
                  </p>
                </Reveal>

                {/* Checklist */}
                <div className="space-y-2.5 pt-2">
                  {servicesList.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-2.5 text-xs sm:text-sm text-revox-dark">
                      <div className="w-5 h-5 rounded-full bg-revox-red/10 text-revox-red flex items-center justify-center shrink-0">
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      </div>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                {/* Direct Info Card */}
                <Reveal variant="fade-up" delay={200}>
                  <div className="p-6 rounded-3xl bg-revox-light border border-revox-neutral-border space-y-4">
                    {companyInfo.branches.map((branch, idx) => (
                      <div
                        key={branch.id}
                        className={idx > 0 ? 'pt-3.5 border-t border-revox-neutral-border/60 space-y-1.5' : 'space-y-1.5'}
                      >
                        <span className="text-[11px] font-bold uppercase tracking-wider text-revox-red block">
                          {branch.label}
                        </span>
                        <div className="flex items-center gap-2.5">
                          <Phone className="w-4 h-4 text-revox-red shrink-0" />
                          <a
                            href={`tel:${branch.hotlineTel}`}
                            className="font-extrabold text-base sm:text-lg text-revox-dark hover:text-revox-red transition-colors font-mono leading-snug"
                          >
                            {branch.hotline}
                          </a>
                        </div>
                        <div className="flex items-start gap-2.5">
                          <MapPin className="w-4 h-4 text-revox-red shrink-0 mt-0.5" />
                          <p className="font-medium text-xs text-revox-dark/85 leading-relaxed">
                            {branch.address}
                          </p>
                        </div>
                      </div>
                    ))}

                    <div className="flex items-center gap-3 pt-3.5 border-t border-revox-neutral-border/60">
                      <Mail className="w-4 h-4 text-revox-red shrink-0" />
                      <div>
                        <span className="text-xs text-revox-neutral-dark block">Email:</span>
                        <a href={`mailto:${companyInfo.email}`} className="font-bold text-sm text-revox-dark hover:text-revox-red transition-colors">
                          {companyInfo.email}
                        </a>
                      </div>
                    </div>
                  </div>
                </Reveal>

                {/* Fast Call Button */}
                <div className="flex gap-3">
                  <a
                    href={`tel:${companyInfo.hotlineTel}`}
                    className="px-6 py-3 rounded-full text-xs font-bold text-white bg-revox-red hover:bg-revox-red-hover transition-colors shadow-red-glow flex items-center gap-2 font-mono"
                  >
                    <Phone className="w-4 h-4" />
                    <span>Gọi ngay: {companyInfo.hotline}</span>
                  </a>
                </div>
              </div>

            </div>

            {/* Right Column (7 cols): Contact Form */}
            <div className="lg:col-span-7">
              <Reveal variant="fade-left" delay={150}>
                <div className="bg-white rounded-2xl sm:rounded-3xl border border-revox-neutral-border shadow-card p-4 sm:p-10">
                  <h3 className="text-[18px] sm:text-2xl font-bold text-revox-dark mb-1">
                    Gửi yêu cầu tư vấn
                  </h3>
                  <p className="text-[12.5px] sm:text-xs text-revox-neutral-dark mb-4 sm:mb-6">
                    Hãy để lại thông tin và nhu cầu của bạn. REVOX sẽ phản hồi trong thời gian sớm nhất.
                  </p>

                  {isSent ? (
                    <div className="py-12 text-center space-y-4 bg-green-50 rounded-2xl border border-green-200 p-8">
                      <div className="w-16 h-16 rounded-full bg-green-100 text-green-600 flex items-center justify-center mx-auto shadow-inner">
                        <CheckCircle2 className="w-10 h-10" />
                      </div>
                      <h3 className="text-2xl font-bold text-revox-dark">
                        Cảm ơn bạn đã liên hệ!
                      </h3>
                      <p className="text-sm text-revox-neutral-dark max-w-md mx-auto leading-relaxed">
                        Đội ngũ REVOX đã nhận được thông tin và sẽ liên hệ lại qua số điện thoại <strong>{formData.phone}</strong> sớm nhất.
                      </p>
                      <div className="pt-2">
                        <button
                          type="button"
                          onClick={() => setIsSent(false)}
                          className="px-6 py-2.5 rounded-full text-xs font-bold text-white bg-revox-dark hover:bg-revox-red transition-colors"
                        >
                          Gửi thêm yêu cầu khác
                        </button>
                      </div>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-4">
                      {errorMessage && (
                        <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-600 text-xs">
                          {errorMessage}
                        </div>
                      )}

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold text-revox-dark mb-1">
                            Họ và tên <span className="text-revox-red">*</span>
                          </label>
                          <input
                            type="text"
                            name="name"
                            required
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="Nhập họ tên của bạn"
                            className="w-full text-sm border border-revox-neutral-border rounded-xl px-4 py-3 focus:outline-none focus:border-revox-red transition-colors"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-revox-dark mb-1">
                            Số điện thoại <span className="text-revox-red">*</span>
                          </label>
                          <input
                            type="tel"
                            name="phone"
                            required
                            value={formData.phone}
                            onChange={handleChange}
                            placeholder="Nhập số điện thoại"
                            className="w-full text-sm border border-revox-neutral-border rounded-xl px-4 py-3 focus:outline-none focus:border-revox-red transition-colors"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold text-revox-dark mb-1">
                            Email
                          </label>
                          <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="Nhập địa chỉ email"
                            className="w-full text-sm border border-revox-neutral-border rounded-xl px-4 py-3 focus:outline-none focus:border-revox-red transition-colors"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-revox-dark mb-1">
                            Gara / Đơn vị
                          </label>
                          <input
                            type="text"
                            name="company"
                            value={formData.company}
                            onChange={handleChange}
                            placeholder="Tên gara hoặc đơn vị của bạn"
                            className="w-full text-sm border border-revox-neutral-border rounded-xl px-4 py-3 focus:outline-none focus:border-revox-red transition-colors"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-revox-dark mb-1">
                          Bạn quan tâm đến <span className="text-revox-red">*</span>
                        </label>
                        <select
                          name="service"
                          value={formData.service}
                          onChange={handleChange}
                          className="w-full text-sm border border-revox-neutral-border rounded-xl px-4 py-3 focus:outline-none focus:border-revox-red bg-white"
                        >
                          <option value="">— Chọn lĩnh vực quan tâm —</option>
                          <option value="Sơn nhựa ô tô">Sơn nhựa ô tô</option>
                          <option value="Sơn da ô tô">Sơn da ô tô</option>
                          <option value="Dịch vụ sơn nội thất cho Garage & Đối tác">Dịch vụ sơn nội thất cho Garage & Đối tác</option>
                          <option value="Phân phối vật tư">Phân phối vật tư</option>
                          <option value="Đào tạo">Đào tạo 3 tháng</option>
                          <option value="Đổi màu nội thất">Đổi màu nội thất</option>
                          <option value="Hợp tác gara / đối tác">Hợp tác gara / đối tác</option>
                          <option value="Khác">Khác</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-revox-dark mb-1">
                          Nội dung cần tư vấn <span className="text-revox-red">*</span>
                        </label>
                        <textarea
                          name="message"
                          rows={4}
                          required
                          value={formData.message}
                          onChange={handleChange}
                          placeholder="Mô tả nhu cầu của bạn..."
                          className="w-full text-sm border border-revox-neutral-border rounded-xl px-4 py-3 focus:outline-none focus:border-revox-red transition-colors resize-none"
                        />
                      </div>

                      <label className="flex items-start gap-3 text-xs text-revox-neutral-dark pt-1">
                        <input
                          type="checkbox"
                          name="privacyConsent"
                          checked={formData.privacyConsent}
                          onChange={handleChange}
                          className="mt-0.5 rounded text-revox-red focus:ring-revox-red"
                        />
                        <span>
                          Tôi đồng ý để REVOX sử dụng thông tin này nhằm phản hồi yêu cầu tư vấn.
                        </span>
                      </label>

                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full py-4 rounded-xl text-sm font-bold text-white bg-revox-red hover:bg-revox-red-hover transition-colors shadow-red-glow flex items-center justify-center gap-2 disabled:opacity-70"
                      >
                        <Send className="w-4 h-4" />
                        <span>{isSubmitting ? 'Đang gửi...' : 'Gửi yêu cầu tư vấn'}</span>
                      </button>
                    </form>
                  )}

                </div>
              </Reveal>
            </div>

          </div>
        </div>
      </section>

      {/* 3. Bạn đang tìm giải pháp nào? (4 Solution Cards) */}
      <section className="py-10 sm:py-16 bg-revox-light/50 border-t border-b border-revox-neutral-border/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Mobile-Only 2x2 Compact Grid (< 640px) — matching AboutPage Section 4 */}
          <div className="sm:hidden">
            <Reveal variant="fade-up" duration={650}>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-revox-red-light text-revox-red text-[10.5px] font-bold uppercase tracking-wider mb-2">
                DANH MỤC DỊCH VỤ
              </span>
              <h2 className="text-[22px] font-extrabold text-revox-dark tracking-tight leading-snug mb-4">
                Bạn đang tìm <span className="text-revox-red">giải pháp nào?</span>
              </h2>
            </Reveal>

            <div className="grid grid-cols-2 gap-2.5 auto-rows-fr">
              {[
                {
                  to: '/giai-phap#gia-cong-son',
                  Icon: Factory,
                  title: 'Sơn cho Garage',
                  desc: 'Gia công & chuyển giao quy trình.'
                },
                {
                  to: '/giai-phap#phan-phoi-vat-tu',
                  Icon: Package,
                  title: 'Phân phối vật tư',
                  desc: '36+ mã sơn & vật tư REVOX.'
                },
                {
                  to: '/giai-phap#dao-tao',
                  Icon: GraduationCap,
                  title: 'Đào tạo 3 tháng',
                  desc: 'Thực chiến phục hồi nội thất.'
                },
                {
                  to: '/giai-phap#doi-mau',
                  Icon: Palette,
                  title: 'Đổi màu nội thất',
                  desc: 'Cá nhân hóa khoang lái.'
                }
              ].map(({ to, Icon, title, desc }) => (
                <Link
                  key={to}
                  to={to}
                  className="bg-white p-3.5 rounded-2xl border border-revox-neutral-border/80 shadow-xs flex flex-col justify-between active:scale-[0.98] transition-transform"
                >
                  <div>
                    <div className="w-8 h-8 rounded-xl bg-revox-red-light text-revox-red flex items-center justify-center mb-2.5">
                      <Icon className="w-4 h-4" />
                    </div>
                    <h3 className="font-bold text-revox-dark text-[13.5px] leading-snug mb-1">
                      {title}
                    </h3>
                    <p className="text-[11.5px] text-revox-neutral-dark leading-snug">
                      {desc}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Desktop Layout (>= 640px) — 100% Unchanged */}
          <div className="hidden sm:block">
            <SectionHeading
              badge="DANH MỤC DỊCH VỤ"
              title="Bạn đang tìm"
              highlight="giải pháp nào?"
              align="center"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <Link to="/giai-phap#gia-cong-son" className="bg-white p-6 rounded-3xl border border-revox-neutral-border shadow-card hover:-translate-y-1.5 transition-all group">
                <Factory className="w-9 h-9 text-revox-red mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="font-bold text-revox-dark text-base mb-2 group-hover:text-revox-red transition-colors">
                  Dịch vụ sơn nội thất cho Garage &amp; Đối tác
                </h3>
                <p className="text-xs text-revox-neutral-dark leading-relaxed">
                  Sản xuất và gia công các dòng sơn phục vụ nhu cầu chuyên nghiệp.
                </p>
              </Link>

              <Link to="/giai-phap#phan-phoi-vat-tu" className="bg-white p-6 rounded-3xl border border-revox-neutral-border shadow-card hover:-translate-y-1.5 transition-all group">
                <Package className="w-9 h-9 text-revox-red mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="font-bold text-revox-dark text-base mb-2 group-hover:text-revox-red transition-colors">
                  Phân phối vật tư
                </h3>
                <p className="text-xs text-revox-neutral-dark leading-relaxed">
                  Cung cấp vật tư và 36+ mã sản phẩm REVOX cho gara và đối tác.
                </p>
              </Link>

              <Link to="/giai-phap#dao-tao" className="bg-white p-6 rounded-3xl border border-revox-neutral-border shadow-card hover:-translate-y-1.5 transition-all group">
                <GraduationCap className="w-9 h-9 text-revox-red mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="font-bold text-revox-dark text-base mb-2 group-hover:text-revox-red transition-colors">
                  Đào tạo 3 tháng
                </h3>
                <p className="text-xs text-revox-neutral-dark leading-relaxed">
                  Chương trình đào tạo kỹ thuật sơn và phục hồi nội thất ô tô.
                </p>
              </Link>

              <Link to="/giai-phap#doi-mau" className="bg-white p-6 rounded-3xl border border-revox-neutral-border shadow-card hover:-translate-y-1.5 transition-all group">
                <Palette className="w-9 h-9 text-revox-red mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="font-bold text-revox-dark text-base mb-2 group-hover:text-revox-red transition-colors">
                  Đổi màu nội thất
                </h3>
                <p className="text-xs text-revox-neutral-dark leading-relaxed">
                  Giải pháp đổi màu và tái tạo bề mặt nội thất theo yêu cầu.
                </p>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. CTA Cuối Nền Đen */}
      <section className="relative overflow-hidden py-10 sm:py-20 bg-[#09090B] text-white text-center rounded-t-[28px] sm:rounded-none">
        <div className="absolute inset-0 bg-tech-grid-dark opacity-50 pointer-events-none" />
        <DarkParticleNetwork density="normal" maxDistance={145} opacity={0.9} />
        <div className="relative z-10 max-w-3xl mx-auto px-5 sm:px-6 lg:px-8 space-y-4 sm:space-y-6">
          <Badge variant="darkRed">KẾT NỐI HỢP TÁC</Badge>
          <h2 className="text-[22px] sm:text-4xl font-extrabold leading-tight">
            Sẵn sàng nâng cấp giải pháp phục hồi nội thất?
          </h2>
          <p className="text-[13px] sm:text-sm text-revox-neutral max-w-xl mx-auto leading-relaxed">
            Kết nối cùng REVOX để tìm giải pháp phù hợp cho gara và công việc của bạn.
          </p>
          <div className="pt-1 sm:pt-2 flex flex-col sm:flex-row items-center justify-center gap-2.5 sm:gap-4">
            <a
              href={`tel:${companyInfo.hotlineTel}`}
              className="w-full sm:w-auto justify-center px-6 sm:px-8 py-3 sm:py-3.5 rounded-full text-[13px] sm:text-sm font-bold text-white bg-revox-red hover:bg-revox-red-hover transition-colors shadow-red-glow font-mono flex items-center gap-2"
            >
              <Phone className="w-4 h-4" />
              <span>Liên hệ REVOX: {companyInfo.hotline}</span>
            </a>
            <Link
              to="/san-pham"
              className="w-full sm:w-auto text-center px-6 sm:px-8 py-3 sm:py-3.5 rounded-full text-[13px] sm:text-sm font-bold text-white bg-white/10 hover:bg-white/20 transition-colors border border-white/20"
            >
              Khám phá sản phẩm
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};
