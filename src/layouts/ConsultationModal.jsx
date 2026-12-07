import React, { useState } from 'react';
import { X, Send, PhoneCall, CheckCircle2, ShieldCheck, Sparkles } from 'lucide-react';
import { apiService } from '../services/apiService';
import { companyInfo } from '../data/companyInfo';

export const ConsultationModal = ({ isOpen, onClose, defaultProduct = null }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    customerType: 'garage', // 'garage', 'detailing', 'individual', 'technician'
    carOrWorkshop: '',
    interest: defaultProduct ? defaultProduct.name : 'Sơn da & Phục hồi nội thất',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen) return null;

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.fullName.trim() || !formData.phone.trim()) {
      setErrorMsg('Vui lòng điền họ tên và số điện thoại liên hệ!');
      return;
    }

    setIsSubmitting(true);
    setErrorMsg('');

    try {
      const res = await apiService.submitConsultation(formData);
      if (res.success) {
        setIsSuccess(true);
      }
    } catch (err) {
      setErrorMsg('Có lỗi xảy ra trong quá trình gửi yêu cầu. Quý khách vui lòng gọi trực tiếp hotline ' + companyInfo.hotline);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setIsSuccess(false);
    setFormData({
      fullName: '',
      phone: '',
      email: '',
      customerType: 'garage',
      carOrWorkshop: '',
      interest: 'Sơn da & Phục hồi nội thất',
      message: ''
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/70 backdrop-blur-sm transition-opacity"
        onClick={handleReset}
      />

      {/* Modal Dialog */}
      <div className="relative bg-white rounded-3xl shadow-2xl max-w-xl w-full p-6 sm:p-8 z-10 border border-revox-neutral-border animate-fade-in overflow-hidden max-h-[90vh] flex flex-col">
        {/* Top tech accent line */}
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-revox-red via-red-500 to-revox-dark" />

        {/* Close Button */}
        <button
          type="button"
          onClick={handleReset}
          className="absolute top-5 right-5 p-2 rounded-full text-revox-neutral-dark hover:text-revox-dark hover:bg-revox-light transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {isSuccess ? (
          <div className="py-8 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-green-100 text-green-600 flex items-center justify-center mx-auto shadow-inner">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h3 className="text-2xl font-bold text-revox-dark">
              Tiếp Nhận Thành Công!
            </h3>
            <p className="text-sm text-revox-neutral-dark max-w-md mx-auto leading-relaxed">
              Cảm ơn quý khách <strong>{formData.fullName}</strong>. Chuyên viên kỹ thuật của REVOX sẽ liên hệ lại qua số <strong>{formData.phone}</strong> trong vòng 15 phút để tư vấn giải pháp và báo giá chi tiết.
            </p>
            <div className="pt-4">
              <button
                type="button"
                onClick={handleReset}
                className="px-6 py-2.5 rounded-full text-sm font-bold text-white bg-revox-dark hover:bg-revox-red transition-colors"
              >
                Đóng thông báo
              </button>
            </div>
          </div>
        ) : (
          <div className="overflow-y-auto pr-1">
            <div className="mb-6">
              <div className="flex items-center gap-2 text-xs font-bold text-revox-red uppercase tracking-wider mb-1">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Tư Vấn Kỹ Thuật & Báo Giá Ưu Đãi</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-black text-revox-dark">
                Đăng Ký Nhận Tư Vấn Chuyên Sâu
              </h3>
              <p className="text-xs text-revox-neutral-dark mt-1">
                Giải pháp sơn phục hồi nội thất ô tô gốc nước chuẩn OEM số 1 Việt Nam.
              </p>
            </div>

            {errorMsg && (
              <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-red-600 text-xs">
                {errorMsg}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Customer Type radio/pill */}
              <div>
                <label className="block text-xs font-bold text-revox-dark mb-1.5">
                  Mô hình của bạn:
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                  {[
                    { id: 'garage', label: 'Garage Ô Tô' },
                    { id: 'detailing', label: 'Detailing Studio' },
                    { id: 'technician', label: 'Kỹ Thuật Viên' },
                    { id: 'individual', label: 'Chủ Xe Cá Nhân' }
                  ].map(t => (
                    <label
                      key={t.id}
                      className={`flex items-center justify-center p-2 rounded-xl border text-center font-semibold cursor-pointer transition-all ${
                        formData.customerType === t.id
                          ? 'border-revox-red bg-revox-red-light text-revox-red'
                          : 'border-revox-neutral-border text-revox-dark hover:bg-revox-light'
                      }`}
                    >
                      <input
                        type="radio"
                        name="customerType"
                        value={t.id}
                        checked={formData.customerType === t.id}
                        onChange={handleChange}
                        className="sr-only"
                      />
                      <span>{t.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Full Name & Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-revox-dark mb-1">
                    Họ và tên *
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    required
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="Nguyễn Văn A"
                    className="w-full text-sm border border-revox-neutral-border rounded-xl px-3.5 py-2.5 focus:outline-none focus:border-revox-red transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-revox-dark mb-1">
                    Số điện thoại / Zalo *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="09xx xxx xxx"
                    className="w-full text-sm border border-revox-neutral-border rounded-xl px-3.5 py-2.5 focus:outline-none focus:border-revox-red transition-colors"
                  />
                </div>
              </div>

              {/* Email & Car/Workshop name */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-revox-dark mb-1">
                    Email nhận tài liệu
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="email@example.com"
                    className="w-full text-sm border border-revox-neutral-border rounded-xl px-3.5 py-2.5 focus:outline-none focus:border-revox-red transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-revox-dark mb-1">
                    Dòng xe hoặc Tên xưởng
                  </label>
                  <input
                    type="text"
                    name="carOrWorkshop"
                    value={formData.carOrWorkshop}
                    onChange={handleChange}
                    placeholder="VD: Mercedes C200 / Auto Care HN"
                    className="w-full text-sm border border-revox-neutral-border rounded-xl px-3.5 py-2.5 focus:outline-none focus:border-revox-red transition-colors"
                  />
                </div>
              </div>

              {/* Interest Category */}
              <div>
                <label className="block text-xs font-bold text-revox-dark mb-1">
                  Hạng mục quan tâm:
                </label>
                <select
                  name="interest"
                  value={formData.interest}
                  onChange={handleChange}
                  className="w-full text-sm border border-revox-neutral-border rounded-xl px-3.5 py-2.5 focus:outline-none focus:border-revox-red bg-white"
                >
                  <option value="Sơn da ghế Nappa & Đổi màu nội thất">Sơn da ghế Nappa & Đổi màu nội thất</option>
                  <option value="Xử lý táp-lô dính nhựa & Sơn nhựa sần OEM">Xử lý táp-lô dính nhựa & Sơn nhựa sần OEM</option>
                  <option value="Gói chuyển giao công nghệ cho Garage">Gói chuyển giao công nghệ cho Garage</option>
                  <option value="Khóa đào tạo kỹ thuật viên phục hồi nội thất">Khóa đào tạo kỹ thuật viên phục hồi nội thất</option>
                  <option value="Mua hóa chất và vật tư thi công giá sỉ">Mua hóa chất và vật tư thi công giá sỉ</option>
                </select>
              </div>

              {/* Message */}
              <div>
                <label className="block text-xs font-bold text-revox-dark mb-1">
                  Mô tả tình trạng nội thất hoặc yêu cầu chi tiết:
                </label>
                <textarea
                  name="message"
                  rows={2}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="VD: Ghế da bị nứt má ngoài, táp-lô xe Camry bị dính cần tư vấn hóa chất phù hợp..."
                  className="w-full text-sm border border-revox-neutral-border rounded-xl px-3.5 py-2.5 focus:outline-none focus:border-revox-red transition-colors resize-none"
                />
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 rounded-xl text-sm font-bold text-white bg-revox-red hover:bg-revox-red-hover transition-colors shadow-red-glow flex items-center justify-center gap-2 disabled:opacity-70 mt-2"
              >
                <Send className="w-4 h-4" />
                <span>{isSubmitting ? 'Đang gửi thông tin...' : 'Gửi Yêu Cầu Nhận Báo Giá Ngay'}</span>
              </button>

              <div className="flex items-center justify-center gap-2 text-[11px] text-revox-neutral-dark pt-1">
                <ShieldCheck className="w-3.5 h-3.5 text-green-600" />
                <span>Cam kết bảo mật 100% thông tin khách hàng</span>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

