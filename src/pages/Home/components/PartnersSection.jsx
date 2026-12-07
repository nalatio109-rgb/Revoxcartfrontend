import React, { useState, useRef } from 'react';
import { Star, Send, CheckCircle2, MessageSquarePlus, X, ImagePlus, Video, Play, Trash2 } from 'lucide-react';
import { SectionHeading } from '../../../components/common/SectionHeading';
import { Reveal } from '../../../components/common/Reveal';
import { apiService } from '../../../services/apiService';
import { useReviews } from '../../../hooks/useReviews';

const MAX_MEDIA_ITEMS = 6;
const MAX_VIDEO_MB = 10;

const compressImageToDataUrl = (file, maxWidth = 1280, quality = 0.82) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, maxWidth / Math.max(img.width, img.height, 1));
        const width = Math.round(img.width * scale);
        const height = Math.round(img.height * scale);
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.onerror = () => resolve(reader.result);
      img.src = reader.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });

const readFileAsDataUrl = (file) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });

const DEFAULT_TESTIMONIALS = [
  {
    id: 'default-1',
    quote: "Trước đây khi xe Mercedes hay Porsche vào xưởng bị dính nhựa táp-lô hoặc rạn da ghế, chúng tôi toàn phải tìm thợ ngoài chắp vá rất rủi ro. Từ khi chuyển giao trọn gói công nghệ và hóa chất REVOX, xưởng đã tự làm chủ 100% dịch vụ, doanh thu mảng nội thất tăng thêm gần 70 triệu mỗi tháng.",
    author: "Anh Trần Quang Huy",
    role: "Giám Đốc Xưởng - Bavaria German Auto Service (TP.HCM)",
    rating: 5,
    carTagged: "Mercedes & Porsche Specialist"
  },
  {
    id: 'default-2',
    quote: "Khách hàng đi xe sang cực kỳ khó tính với mùi hóa chất. Sơn da REVOX là dòng sơn gốc nước đầu tiên tại Việt Nam đáp ứng được yêu cầu: hoàn toàn không mùi khó chịu, độ mờ satin đúng chuẩn xe hãng xuất xưởng và sờ vào mềm mịn như da zin nguyên bản.",
    author: "Anh Lê Đình Nam",
    role: "Founder - Signature Detailing Studio (Đà Nẵng)",
    rating: 5,
    carTagged: "Luxury Detailing & Coating"
  }
];

const RATING_LABELS = {
  1: 'Cần cải thiện',
  2: 'Chưa hài lòng',
  3: 'Bình thường',
  4: 'Rất hài lòng',
  5: 'Tuyệt vời'
};

export const PartnersSection = () => {
  const { reviews: userReviews, setReviews: setUserReviews } = useReviews();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [author, setAuthor] = useState('');
  const [quote, setQuote] = useState('');
  const [mediaList, setMediaList] = useState([]);
  const [isProcessingMedia, setIsProcessingMedia] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMsg, setStatusMsg] = useState({ type: '', text: '' });
  const [lightboxMedia, setLightboxMedia] = useState(null);

  const imageInputRef = useRef(null);
  const videoInputRef = useRef(null);

  const allTestimonials = [...userReviews, ...DEFAULT_TESTIMONIALS];
  const displayStar = hoverRating || rating;

  const handleMediaFilesChange = async (e) => {
    const files = Array.from(e.target.files || []);
    e.target.value = '';
    if (!files.length) return;

    const remainingSlots = MAX_MEDIA_ITEMS - mediaList.length;
    if (remainingSlots <= 0) {
      setStatusMsg({
        type: 'error',
        text: `Bạn chỉ có thể đính kèm tối đa ${MAX_MEDIA_ITEMS} ảnh/video cho mỗi đánh giá.`
      });
      return;
    }

    setIsProcessingMedia(true);
    setStatusMsg({ type: '', text: '' });

    const added = [];
    const warnings = [];

    for (const file of files.slice(0, remainingSlots)) {
      const isVideo = file.type.startsWith('video/');
      const isImage = file.type.startsWith('image/');

      if (!isImage && !isVideo) {
        warnings.push(`"${file.name}" không phải tệp ảnh hoặc video.`);
        continue;
      }

      if (isVideo) {
        if (file.size > MAX_VIDEO_MB * 1024 * 1024) {
          warnings.push(`Video "${file.name}" vượt quá ${MAX_VIDEO_MB}MB. Vui lòng chọn video ngắn hơn.`);
          continue;
        }
        try {
          const url = await readFileAsDataUrl(file);
          added.push({ type: 'video', url, name: file.name });
        } catch {
          warnings.push(`Không thể đọc video "${file.name}".`);
        }
      } else {
        try {
          const url = await compressImageToDataUrl(file);
          added.push({ type: 'image', url, name: file.name });
        } catch {
          warnings.push(`Không thể đọc ảnh "${file.name}".`);
        }
      }
    }

    if (files.length > remainingSlots) {
      warnings.push(`Chỉ giữ tối đa ${MAX_MEDIA_ITEMS} tệp ảnh/video.`);
    }

    if (added.length > 0) {
      setMediaList((prev) => [...prev, ...added].slice(0, MAX_MEDIA_ITEMS));
    }
    if (warnings.length > 0) {
      setStatusMsg({ type: 'error', text: warnings[0] });
    }
    setIsProcessingMedia(false);
  };

  const handleRemoveMedia = (indexToRemove) => {
    setMediaList((prev) => prev.filter((_, idx) => idx !== indexToRemove));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const cleanAuthor = author.trim();
    const cleanQuote = quote.trim();

    if (cleanAuthor.length < 2) {
      setStatusMsg({ type: 'error', text: 'Vui lòng nhập họ và tên của bạn.' });
      return;
    }
    if (cleanQuote.length < 5) {
      setStatusMsg({ type: 'error', text: 'Vui lòng chia sẻ cảm nhận (tối thiểu 5 ký tự).' });
      return;
    }

    setIsSubmitting(true);
    setStatusMsg({ type: '', text: '' });

    try {
      const res = await apiService.submitReview({
        author: cleanAuthor,
        role: 'Khách hàng REVOX',
        carTagged: 'Khách hàng REVOX',
        rating,
        quote: cleanQuote,
        media: mediaList.map(({ type, url }) => ({ type, url }))
      });

      if (res.success && res.data) {
        setUserReviews((prev) => [res.data, ...prev.filter((item) => item.id !== res.data.id)]);
        setAuthor('');
        setQuote('');
        setMediaList([]);
        setRating(5);
        setIsFormOpen(false);
        setStatusMsg({
          type: 'success',
          text: res.message || 'Cảm ơn bạn đã gửi đánh giá cho REVOX!'
        });
      } else {
        setStatusMsg({
          type: 'error',
          text: res.error || 'Không thể gửi đánh giá lúc này. Vui lòng thử lại.'
        });
      }
    } catch {
      setStatusMsg({
        type: 'error',
        text: 'Đã có lỗi xảy ra. Vui lòng thử lại sau.'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="py-14 sm:py-20 bg-[#F4F5F7] relative border-t border-b border-revox-neutral-border/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <SectionHeading
          badge="Ý KIẾN ĐỐI TÁC"
          title="Được Tin Dùng Bởi Hơn 500+ Garage &"
          highlight="Detailing Studio Toàn Quốc"
          description="Đồng hành cùng các trung tâm dịch vụ ô tô hàng đầu trong việc nâng cao tiêu chuẩn chất lượng và tối ưu hóa lợi nhuận dịch vụ."
          align="center"
        />

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-8">
          {allTestimonials.map((t, index) => {
            const starCount = Math.min(5, Math.max(1, Number(t.rating) || 5));
            const attachedMedia = Array.isArray(t.media) ? t.media.filter((m) => m?.url) : [];

            return (
              <Reveal
                key={t.id || index}
                variant={index % 2 === 0 ? 'fade-right' : 'fade-left'}
                delay={(index % 2) * 120}
                className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-8 border border-revox-neutral-border shadow-card relative flex flex-col justify-between hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3.5 sm:mb-4">
                    <div className="flex items-center gap-0.5 sm:gap-1">
                      {[1, 2, 3, 4, 5].map((starIdx) => (
                        <Star
                          key={starIdx}
                          className={`w-4 h-4 ${
                            starIdx <= starCount
                              ? 'text-amber-500 fill-amber-500'
                              : 'text-slate-200 fill-slate-200'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-[11px] font-bold text-revox-red bg-revox-red-light px-2.5 py-1 rounded-full truncate max-w-[60%]">
                      {t.carTagged || 'Khách hàng REVOX'}
                    </span>
                  </div>

                  <p className="text-[13px] sm:text-sm text-revox-dark/90 leading-relaxed italic mb-4 sm:mb-5">
                    "{t.quote}"
                  </p>

                  {/* Review Attached Images & Videos */}
                  {attachedMedia.length > 0 && (
                    <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 mb-5">
                      {attachedMedia.map((item, mIdx) => (
                        <button
                          key={mIdx}
                          type="button"
                          onClick={() => setLightboxMedia(item)}
                          className="relative aspect-square rounded-xl overflow-hidden bg-revox-dark border border-revox-neutral-border/70 group/media cursor-pointer"
                          title={item.type === 'video' ? 'Xem video đánh giá' : 'Phóng to ảnh'}
                        >
                          {item.type === 'video' ? (
                            <>
                              <video
                                src={item.url}
                                muted
                                playsInline
                                preload="metadata"
                                className="w-full h-full object-cover"
                              />
                              <div className="absolute inset-0 bg-black/35 group-hover/media:bg-black/20 transition-colors flex items-center justify-center">
                                <span className="w-8 h-8 rounded-full bg-white/95 text-revox-red flex items-center justify-center shadow-md">
                                  <Play className="w-3.5 h-3.5 fill-revox-red ml-0.5" />
                                </span>
                              </div>
                            </>
                          ) : (
                            <img
                              src={item.url}
                              alt={`Ảnh đánh giá từ ${t.author}`}
                              loading="lazy"
                              className="w-full h-full object-cover group-hover/media:scale-105 transition-transform duration-300"
                            />
                          )}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-3 pt-4 border-t border-revox-neutral-border/60">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-revox-dark text-white flex items-center justify-center font-bold text-sm shrink-0 uppercase">
                    {(t.author || 'K').charAt(0)}
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-[13.5px] sm:text-sm font-bold text-revox-dark truncate">
                      {t.author}
                    </h4>
                    <p className="text-[11.5px] sm:text-[11px] text-revox-neutral-dark truncate">
                      {t.role || 'Khách hàng REVOX'}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Public Review Trigger & Collapsible Form (Open to Everyone — No Login Required) */}
        <div className="mt-8 sm:mt-10 flex flex-col items-center">
          {!isFormOpen && (
            <div className="flex flex-col items-center gap-3">
              {statusMsg.type === 'success' && statusMsg.text && (
                <p className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-green-50 border border-green-200 text-xs font-semibold text-green-700 animate-fade-in">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>{statusMsg.text}</span>
                </p>
              )}

              <button
                type="button"
                onClick={() => {
                  setStatusMsg({ type: '', text: '' });
                  setIsFormOpen(true);
                }}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-xs sm:text-sm font-bold text-white bg-revox-red hover:bg-revox-red-hover shadow-red-glow hover:-translate-y-0.5 active:scale-95 transition-all cursor-pointer"
              >
                <MessageSquarePlus className="w-4 h-4" />
                <span>Đánh giá của bạn</span>
              </button>
            </div>
          )}

          {isFormOpen && (
            <div className="w-full max-w-3xl mx-auto bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-8 border border-revox-neutral-border shadow-card animate-fade-in">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 sm:pb-5 border-b border-revox-neutral-border/70">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-2xl bg-revox-red-light text-revox-red flex items-center justify-center shrink-0">
                      <MessageSquarePlus className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-heading text-[16px] sm:text-lg font-extrabold text-revox-dark leading-snug">
                        Đánh giá của bạn
                      </h3>
                      <p className="text-[12px] sm:text-xs text-revox-neutral-dark mt-0.5">
                        Chia sẻ trải nghiệm thực tế của bạn về sản phẩm &amp; dịch vụ REVOX (không cần đăng nhập).
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setIsFormOpen(false)}
                    aria-label="Đóng form đánh giá"
                    className="sm:hidden p-1.5 rounded-full text-revox-neutral-dark hover:text-revox-dark hover:bg-revox-light transition-colors cursor-pointer shrink-0"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Interactive Star Rating Selector + Desktop Close */}
                <div className="flex items-center gap-2 self-start sm:self-center">
                  <div className="flex items-center gap-2 bg-revox-light px-3 py-1.5 rounded-full border border-revox-neutral-border/80">
                    <div className="flex items-center gap-0.5" role="radiogroup" aria-label="Chọn số sao đánh giá">
                      {[1, 2, 3, 4, 5].map((starValue) => (
                        <button
                          key={starValue}
                          type="button"
                          onClick={() => setRating(starValue)}
                          onMouseEnter={() => setHoverRating(starValue)}
                          onMouseLeave={() => setHoverRating(0)}
                          aria-label={`Đánh giá ${starValue} sao`}
                          className="p-0.5 cursor-pointer transition-transform hover:scale-110 active:scale-95"
                        >
                          <Star
                            className={`w-5 h-5 transition-colors ${
                              starValue <= displayStar
                                ? 'text-amber-500 fill-amber-500'
                                : 'text-slate-300 fill-slate-200'
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                    <span className="text-[11.5px] font-bold text-revox-dark min-w-[78px]">
                      {RATING_LABELS[displayStar]}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setIsFormOpen(false)}
                    aria-label="Đóng form đánh giá"
                    className="hidden sm:inline-flex p-2 rounded-full text-revox-neutral-dark hover:text-revox-dark hover:bg-revox-light transition-colors cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="mt-4 sm:mt-5 space-y-4">
                {/* Author Name */}
                <div>
                  <label htmlFor="review-author" className="block text-[11.5px] sm:text-xs font-bold text-revox-dark mb-1.5">
                    Họ và tên <span className="text-revox-red">*</span>
                  </label>
                  <input
                    id="review-author"
                    type="text"
                    required
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                    placeholder="VD: Anh Nguyễn Minh Tuấn"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-revox-light/60 border border-revox-neutral-border text-sm text-revox-dark placeholder:text-revox-neutral-dark/60 focus:outline-none focus:bg-white focus:border-revox-red transition-colors"
                  />
                </div>

                {/* Review Content */}
                <div>
                  <label htmlFor="review-quote" className="block text-[11.5px] sm:text-xs font-bold text-revox-dark mb-1.5">
                    Nội dung đánh giá <span className="text-revox-red">*</span>
                  </label>
                  <textarea
                    id="review-quote"
                    rows={3}
                    required
                    value={quote}
                    onChange={(e) => setQuote(e.target.value)}
                    placeholder="Chia sẻ cảm nhận của bạn về chất lượng sơn, độ bám dính, mùi hay dịch vụ hỗ trợ của REVOX..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-revox-light/60 border border-revox-neutral-border text-sm text-revox-dark placeholder:text-revox-neutral-dark/60 focus:outline-none focus:bg-white focus:border-revox-red transition-colors resize-none"
                  />
                </div>

                {/* Local Multi-Image & Video Uploader */}
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <label className="block text-[11.5px] sm:text-xs font-bold text-revox-dark">
                      Thêm hình ảnh / video thực tế{' '}
                      <span className="text-revox-neutral-dark font-normal">
                        ({mediaList.length}/{MAX_MEDIA_ITEMS})
                      </span>
                    </label>
                    <span className="text-[11px] text-revox-neutral-dark">
                      Chọn nhiều ảnh hoặc video ≤ {MAX_VIDEO_MB}MB
                    </span>
                  </div>

                  {/* Hidden Local File Inputs */}
                  <input
                    ref={imageInputRef}
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handleMediaFilesChange}
                    className="hidden"
                  />
                  <input
                    ref={videoInputRef}
                    type="file"
                    accept="video/*"
                    multiple
                    onChange={handleMediaFilesChange}
                    className="hidden"
                  />

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      disabled={isProcessingMedia || mediaList.length >= MAX_MEDIA_ITEMS}
                      onClick={() => imageInputRef.current?.click()}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-revox-dark bg-revox-light hover:bg-revox-red-light hover:text-revox-red border border-dashed border-revox-neutral-border hover:border-revox-red/50 transition-all cursor-pointer disabled:opacity-50"
                    >
                      <ImagePlus className="w-4 h-4 text-revox-red" />
                      <span>Chọn nhiều ảnh</span>
                    </button>

                    <button
                      type="button"
                      disabled={isProcessingMedia || mediaList.length >= MAX_MEDIA_ITEMS}
                      onClick={() => videoInputRef.current?.click()}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-revox-dark bg-revox-light hover:bg-revox-red-light hover:text-revox-red border border-dashed border-revox-neutral-border hover:border-revox-red/50 transition-all cursor-pointer disabled:opacity-50"
                    >
                      <Video className="w-4 h-4 text-revox-red" />
                      <span>Thêm video</span>
                    </button>

                    {isProcessingMedia && (
                      <span className="text-xs text-revox-neutral-dark font-medium">
                        Đang xử lý tệp...
                      </span>
                    )}
                  </div>

                  {/* Selected Media Preview Strip */}
                  {mediaList.length > 0 && (
                    <div className="mt-3 grid grid-cols-3 sm:grid-cols-6 gap-2.5">
                      {mediaList.map((item, idx) => (
                        <div
                          key={idx}
                          className="relative aspect-square rounded-xl overflow-hidden bg-revox-dark border border-revox-neutral-border group/thumb"
                        >
                          {item.type === 'video' ? (
                            <>
                              <video
                                src={item.url}
                                muted
                                playsInline
                                preload="metadata"
                                className="w-full h-full object-cover"
                              />
                              <div className="pointer-events-none absolute inset-0 bg-black/30 flex items-center justify-center">
                                <span className="w-7 h-7 rounded-full bg-white/90 text-revox-red flex items-center justify-center shadow">
                                  <Play className="w-3.5 h-3.5 fill-revox-red ml-0.5" />
                                </span>
                              </div>
                            </>
                          ) : (
                            <img
                              src={item.url}
                              alt={`Ảnh đính kèm ${idx + 1}`}
                              className="w-full h-full object-cover"
                            />
                          )}

                          <button
                            type="button"
                            onClick={() => handleRemoveMedia(idx)}
                            aria-label="Xóa tệp này"
                            className="absolute top-1 right-1 w-6 h-6 rounded-full bg-black/75 hover:bg-revox-red text-white flex items-center justify-center transition-colors cursor-pointer shadow"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Status Feedback + Actions */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                  <div className="min-h-[20px]">
                    {statusMsg.type === 'error' && statusMsg.text && (
                      <p className="text-xs font-semibold text-revox-red">
                        {statusMsg.text}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setIsFormOpen(false)}
                      className="px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold text-revox-dark bg-revox-light hover:bg-revox-neutral-border/70 transition-colors cursor-pointer"
                    >
                      Hủy
                    </button>
                    <button
                      type="submit"
                      disabled={isSubmitting || isProcessingMedia}
                      className="inline-flex items-center justify-center gap-2 px-6 py-2.5 sm:py-3 rounded-full text-xs sm:text-sm font-bold text-white bg-revox-red hover:bg-revox-red-hover shadow-red-glow transition-all active:scale-95 disabled:opacity-60 cursor-pointer shrink-0"
                    >
                      <Send className="w-4 h-4" />
                      <span>{isSubmitting ? 'Đang gửi...' : 'Gửi đánh giá'}</span>
                    </button>
                  </div>
                </div>
              </form>
            </div>
          )}
        </div>

      </div>

      {/* Fullscreen Lightbox for Review Images & Videos */}
      {lightboxMedia && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in"
          onClick={() => setLightboxMedia(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxMedia(null)}
            aria-label="Đóng xem trước"
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/15 hover:bg-revox-red text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div
            className="max-w-4xl max-h-[85vh] w-full flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            {lightboxMedia.type === 'video' ? (
              <video
                src={lightboxMedia.url}
                controls
                autoPlay
                playsInline
                className="max-w-full max-h-[85vh] rounded-2xl shadow-2xl bg-black"
              />
            ) : (
              <img
                src={lightboxMedia.url}
                alt="Xem ảnh đánh giá"
                className="max-w-full max-h-[85vh] rounded-2xl shadow-2xl object-contain"
              />
            )}
          </div>
        </div>
      )}
    </section>
  );
};
