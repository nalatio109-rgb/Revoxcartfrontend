import React, { useState } from 'react';
import { Breadcrumb } from '../../components/common/Breadcrumb';
import { Badge } from '../../components/common/Badge';
import { SectionHeading } from '../../components/common/SectionHeading';
import { productPriceTable, partnershipPackages, quoteProcessSteps } from '../../data/pricingData';
import { apiService } from '../../services/apiService';
import { companyInfo } from '../../data/companyInfo';
import { Reveal, StaggerContainer } from '../../components/common/Reveal';
import { 
  Send, 
  CheckCircle2, 
  ShieldCheck, 
  Clock, 
  Phone, 
  FileSpreadsheet, 
  Package, 
  Sparkles,
  ArrowRight
} from 'lucide-react';

export const PricingPage = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    workshopName: '',
    city: '',
    productCategory: 'Gói Detailing Studio Pro',
    estimatedQuantity: '1 - 3 Bộ / Tháng',
    notes: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSelectPackage = (pkgName) => {
    setFormData(prev => ({
      ...prev,
      productCategory: pkgName
    }));
    const formElement = document.getElementById('quote-form');
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.fullName.trim() || !formData.phone.trim()) {
      setErrorMessage('Vui lòng điền đầy đủ họ tên và số điện thoại liên hệ!');
      return;
    }

    setIsSubmitting(true);
    setErrorMessage('');

    try {
      const res = await apiService.submitQuoteRequest(formData);
      if (res.success) {
        setIsSubmitted(true);
      }
    } catch (err) {
      setErrorMessage('Có lỗi xảy ra. Quý khách vui lòng gọi trực tiếp hotline: ' + companyInfo.hotline);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="animate-fade-in pb-20">
      
      {/* 1. Page Hero */}
      <section className="bg-gradient-to-b from-revox-light/70 to-white py-12 sm:py-16 border-b border-revox-neutral-border/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: 'Bảng báo giá & Gói chuyển giao' }]} />

          <Reveal variant="fade-up" className="max-w-3xl">
            <Badge variant="primary" className="mb-3">
              BÁO GIÁ MINH BẠCH & CHIẾT KHẤU ĐỐI TÁC
            </Badge>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-revox-dark tracking-tight leading-tight">
              <span className="block">Bảng Báo Giá Sơn & Vật Tư</span>
              <span className="block text-revox-red mt-1.5 sm:mt-2.5">Phục Hồi Nội Thất REVOX</span>
            </h1>
            <p className="mt-4 text-base sm:text-lg text-revox-neutral-dark leading-relaxed">
              Bảng giá niêm yết vật tư tiêu chuẩn và các gói chuyển giao trọn gói dành riêng cho xưởng dịch vụ Garage, Detailing Studio và kỹ thuật viên với chính sách chiết khấu tốt nhất.
            </p>
          </Reveal>
        </div>
      </section>

      {/* 2. Bảng giá tham khảo chi tiết */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <SectionHeading
            badge="BẢNG GIÁ NIÊM YẾT VẬT TƯ"
            title="Bảng Giá Sản Phẩm &"
            highlight="Dung Tích Đóng Gói"
            description="Mức giá tham khảo chưa bao gồm chiết khấu cấp Đại Lý từ 15% - 35% cho đối tác có sản lượng thường xuyên."
            align="center"
          />

          <div className="space-y-10">
            {productPriceTable.map((group, gIdx) => (
              <Reveal key={gIdx} variant="fade-up" delay={gIdx * 100}>
                <div className="bg-white rounded-3xl border border-revox-neutral-border shadow-card overflow-hidden">
                  <div className="bg-revox-dark text-white px-6 py-4 flex items-center justify-between">
                    <h3 className="font-bold text-base flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-revox-red" />
                      {group.category}
                    </h3>
                    <span className="text-xs text-revox-neutral">Đơn vị: VNĐ (gốc nước OEM)</span>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-xs sm:text-sm text-left">
                      <thead>
                        <tr className="bg-revox-light text-revox-dark font-bold border-b border-revox-neutral-border">
                          <th className="py-3.5 px-4 w-1/3">Tên sản phẩm</th>
                          <th className="py-3.5 px-3 text-center">250ml</th>
                          <th className="py-3.5 px-3 text-center">500ml</th>
                          <th className="py-3.5 px-3 text-center">1000ml (1L)</th>
                          <th className="py-3.5 px-3 text-center">Can 5L</th>
                          <th className="py-3.5 px-4">Ghi chú ứng dụng</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-revox-neutral-border/50 text-revox-dark">
                        {group.items.map((item, iIdx) => (
                          <tr key={iIdx} className="hover:bg-revox-light/40 transition-colors">
                            <td className="py-3.5 px-4 font-semibold text-revox-dark">
                              {item.name}
                            </td>
                            <td className="py-3.5 px-3 text-center text-revox-neutral-dark">{item.pack250}</td>
                            <td className="py-3.5 px-3 text-center font-bold text-revox-dark">{item.pack500}</td>
                            <td className="py-3.5 px-3 text-center font-bold text-revox-red">{item.pack1000}</td>
                            <td className="py-3.5 px-3 text-center text-revox-neutral-dark">{item.pack5000}</td>
                            <td className="py-3.5 px-4 text-xs text-revox-neutral-dark">{item.note}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

        </div>
      </section>

      {/* 3. Các gói chuyển giao công nghệ đối tác */}
      <section className="py-16 bg-revox-light/50 border-t border-b border-revox-neutral-border/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <SectionHeading
            badge="GÓI CHUYỂN GIAO TOÀN DIỆN"
            title="Các Gói Chuyển Giao Trọn Gói"
            highlight="Cho Đối Tác Xưởng"
            description="Trang bị đầy đủ hệ sơn màu, thiết bị súng phun HVLP và khóa đào tạo kỹ thuật viên thực chiến 1 kèm 1."
            align="center"
          />

          <StaggerContainer staggerDelay={150} className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
            {partnershipPackages.map((pkg) => (
              <div
                key={pkg.id}
                className={`rounded-3xl p-8 flex flex-col justify-between transition-all duration-300 relative hover:-translate-y-2 ${
                  pkg.highlight
                    ? 'bg-revox-dark text-white shadow-2xl border-2 border-revox-red scale-105 z-10'
                    : 'bg-white text-revox-dark border border-revox-neutral-border shadow-card'
                }`}
              >
                {pkg.highlight && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-revox-red text-white text-xs font-bold px-4 py-1 rounded-full uppercase tracking-wider shadow-md">
                    Khuyên Dùng Cho Xe Sang
                  </div>
                )}

                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className={`text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full ${
                      pkg.highlight ? 'bg-white/10 text-white' : 'bg-revox-red-light text-revox-red'
                    }`}>
                      {pkg.badge}
                    </span>
                  </div>

                  <h3 className={`text-2xl font-black ${pkg.highlight ? 'text-white' : 'text-revox-dark'}`}>
                    {pkg.name}
                  </h3>
                  <p className={`text-xs mt-1 ${pkg.highlight ? 'text-revox-neutral' : 'text-revox-neutral-dark'}`}>
                    {pkg.target}
                  </p>

                  {/* Price */}
                  <div className="my-6">
                    <div className="flex items-baseline gap-2">
                      <span className={`text-3xl font-black ${pkg.highlight ? 'text-revox-red' : 'text-revox-red'}`}>
                        {pkg.priceEstimate}
                      </span>
                      <span className={`text-xs line-through ${pkg.highlight ? 'text-revox-neutral' : 'text-revox-neutral-dark'}`}>
                        {pkg.originalPrice}
                      </span>
                    </div>
                    <span className={`text-[10px] ${pkg.highlight ? 'text-revox-neutral' : 'text-revox-neutral-dark'}`}>
                      (Giá ưu đãi hỗ trợ khởi nghiệp & chuyển giao)
                    </span>
                  </div>

                  <p className={`text-xs leading-relaxed mb-6 ${pkg.highlight ? 'text-white/80' : 'text-revox-neutral-dark'}`}>
                    {pkg.desc}
                  </p>

                  {/* Features list */}
                  <div className="space-y-2.5 pt-4 border-t border-revox-neutral-border/40 mb-8">
                    {pkg.features.map((feat, fIdx) => (
                      <div key={fIdx} className="flex items-start gap-2.5 text-xs">
                        <CheckCircle2 className={`w-4 h-4 shrink-0 mt-0.5 ${pkg.highlight ? 'text-revox-red' : 'text-green-600'}`} />
                        <span className={pkg.highlight ? 'text-white/90' : 'text-revox-dark'}>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleSelectPackage(pkg.name)}
                  className={`w-full py-3.5 rounded-full font-bold text-xs transition-colors flex items-center justify-center gap-2 ${
                    pkg.highlight
                      ? 'bg-revox-red hover:bg-revox-red-hover text-white shadow-red-glow'
                      : 'bg-revox-dark hover:bg-revox-red text-white'
                  }`}
                >
                  <span>Chọn gói này & nhận báo giá</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </StaggerContainer>

        </div>
      </section>

      {/* 4. Form yêu cầu báo giá chuyên sâu */}
      <section id="quote-form" className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <Reveal variant="fade-up">
            <div className="bg-white rounded-3xl border border-revox-neutral-border shadow-2xl p-6 sm:p-10 relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-revox-red via-red-500 to-revox-dark" />

              <div className="mb-8">
                <span className="text-xs font-bold uppercase tracking-wider text-revox-red">
                  FORM ĐĂNG KÝ BÁO GIÁ TRỰC TUYẾN
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-revox-dark mt-1">
                  Gửi Yêu Cầu Nhận Bảng Báo Giá Chi Tiết
                </h2>
                <p className="text-xs sm:text-sm text-revox-neutral-dark mt-1">
                  Chuyên viên tư vấn của REVOX sẽ gửi bảng báo giá đầy đủ kèm định lượng vật tư qua Zalo/Email trong vòng 15 phút.
                </p>
              </div>

              {isSubmitted ? (
                <div className="py-12 text-center space-y-4 bg-green-50 rounded-2xl border border-green-200 p-8">
                  <div className="w-16 h-16 rounded-full bg-green-100 text-green-600 flex items-center justify-center mx-auto shadow-inner">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <h3 className="text-2xl font-bold text-revox-dark">
                    Yêu Cầu Báo Giá Đã Được Tiếp Nhận!
                  </h3>
                  <p className="text-sm text-revox-neutral-dark max-w-md mx-auto leading-relaxed">
                    Cảm ơn quý khách <strong>{formData.fullName}</strong>. Chuyên viên kinh doanh REVOX đang xử lý định lượng vật tư cho <strong>{formData.productCategory}</strong> và sẽ gửi bảng giá chiết khấu qua số <strong>{formData.phone}</strong> ngay.
                  </p>
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => setIsSubmitted(false)}
                      className="px-6 py-2 rounded-full text-xs font-bold text-white bg-revox-dark hover:bg-revox-red transition-colors"
                    >
                      Gửi yêu cầu báo giá khác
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
                        Họ và tên của bạn *
                      </label>
                      <input
                        type="text"
                        name="fullName"
                        required
                        value={formData.fullName}
                        onChange={handleChange}
                        placeholder="Nguyễn Văn A"
                        className="w-full text-sm border border-revox-neutral-border rounded-xl px-4 py-3 focus:outline-none focus:border-revox-red transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-revox-dark mb-1">
                        Số điện thoại / Zalo nhận báo giá *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="09xx xxx xxx"
                        className="w-full text-sm border border-revox-neutral-border rounded-xl px-4 py-3 focus:outline-none focus:border-revox-red transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-revox-dark mb-1">
                        Email nhận file PDF báo giá
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="email@example.com"
                        className="w-full text-sm border border-revox-neutral-border rounded-xl px-4 py-3 focus:outline-none focus:border-revox-red transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-revox-dark mb-1">
                        Tên Garage / Workshop / Studio
                      </label>
                      <input
                        type="text"
                        name="workshopName"
                        value={formData.workshopName}
                        onChange={handleChange}
                        placeholder="VD: Auto Spa Thăng Long"
                        className="w-full text-sm border border-revox-neutral-border rounded-xl px-4 py-3 focus:outline-none focus:border-revox-red transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-revox-dark mb-1">
                        Gói giải pháp hoặc nhóm sản phẩm quan tâm:
                      </label>
                      <select
                        name="productCategory"
                        value={formData.productCategory}
                        onChange={handleChange}
                        className="w-full text-sm border border-revox-neutral-border rounded-xl px-4 py-3 focus:outline-none focus:border-revox-red bg-white"
                      >
                        <option value="Gói Khởi Đầu Workshop (12.5tr)">Gói Khởi Đầu Workshop (12.5tr)</option>
                        <option value="Gói Detailing Studio Pro (28tr)">Gói Detailing Studio Pro (28tr)</option>
                        <option value="Gói Garage Toàn Diện (55tr)">Gói Garage Toàn Diện (55tr)</option>
                        <option value="Sơn da Nappa LeatherCoat Pro (Mua lẻ)">Sơn da Nappa LeatherCoat Pro (Mua lẻ)</option>
                        <option value="Sơn nhựa sần táp-lô PlasticGrain OEM">Sơn nhựa sần táp-lô PlasticGrain OEM</option>
                        <option value="Dung dịch tẩy keo nhựa dính Sticky Meltdown">Dung dịch tẩy keo nhựa dính Sticky Meltdown</option>
                        <option value="Súng sơn mini HVLP và phụ kiện">Súng sơn mini HVLP và phụ kiện</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-revox-dark mb-1">
                        Sản lượng xe / Nhu cầu dự kiến:
                      </label>
                      <select
                        name="estimatedQuantity"
                        value={formData.estimatedQuantity}
                        onChange={handleChange}
                        className="w-full text-sm border border-revox-neutral-border rounded-xl px-4 py-3 focus:outline-none focus:border-revox-red bg-white"
                      >
                        <option value="1 - 3 Xe / Tháng (Làm dặm vá)">1 - 3 Xe / Tháng (Làm dặm vá)</option>
                        <option value="5 - 15 Xe / Tháng (Garage quy mô vừa)">5 - 15 Xe / Tháng (Garage quy mô vừa)</option>
                        <option value="Trên 20 Xe / Tháng (Xưởng lớn/Chuỗi)">Trên 20 Xe / Tháng (Xưởng lớn/Chuỗi)</option>
                        <option value="Cần tư vấn mở trạm mới từ đầu">Cần tư vấn mở trạm mới từ đầu</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-revox-dark mb-1">
                      Nội dung yêu cầu cụ thể (nếu có):
                    </label>
                    <textarea
                      name="notes"
                      rows={3}
                      value={formData.notes}
                      onChange={handleChange}
                      placeholder="Quý khách có thể ghi chú thêm về dòng xe cần làm hoặc yêu cầu chuyển giao tại xưởng..."
                      className="w-full text-sm border border-revox-neutral-border rounded-xl px-4 py-3 focus:outline-none focus:border-revox-red transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 rounded-xl text-sm font-bold text-white bg-revox-red hover:bg-revox-red-hover transition-colors shadow-red-glow flex items-center justify-center gap-2 disabled:opacity-70 mt-2"
                  >
                    <Send className="w-4 h-4" />
                    <span>{isSubmitting ? 'Đang gửi thông tin...' : 'Gửi Yêu Cầu Nhận Báo Giá Trong 15 Phút'}</span>
                  </button>
                </form>
              )}

            </div>
          </Reveal>

        </div>
      </section>

      {/* 5. Thông tin quy trình tiếp nhận báo giá */}
      <section className="py-16 bg-revox-light/50 border-t border-revox-neutral-border/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="CAM KẾT DỊCH VỤ"
            title="Quy Trình Tiếp Nhận & Phản Hồi Báo Giá"
            highlight="Nhanh Chóng Trong 15 Phút"
            align="center"
          />

          <StaggerContainer staggerDelay={100} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {quoteProcessSteps.map((step) => (
              <div key={step.step} className="bg-white p-6 rounded-3xl border border-revox-neutral-border shadow-sm flex flex-col justify-between hover:-translate-y-1 transition-transform">
                <div>
                  <span className="text-3xl font-black text-revox-red">{step.step}</span>
                  <h4 className="text-base font-bold text-revox-dark mt-2 mb-1">{step.title}</h4>
                  <p className="text-xs text-revox-neutral-dark leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </StaggerContainer>
        </div>
      </section>

    </div>
  );
};
