import React from 'react';
import { useParams, Link, useOutletContext } from 'react-router-dom';
import { projectsData } from '../../data/projectsData';
import { Breadcrumb } from '../../components/common/Breadcrumb';
import { BeforeAfterSlider } from '../../components/common/BeforeAfterSlider';
import { Reveal, StaggerContainer } from '../../components/common/Reveal';
import { 
  Clock, 
  UserCheck, 
  CheckCircle2, 
  ArrowRight, 
  PhoneCall, 
  AlertTriangle, 
  Layers, 
  Sparkles,
  ShieldCheck 
} from 'lucide-react';
import { companyInfo } from '../../data/companyInfo';

export const ProjectDetailPage = () => {
  const { id } = useParams();
  const { onOpenConsultation } = useOutletContext();

  const project = projectsData.find((p) => p.id === id) || projectsData[0];
  const relatedProjects = projectsData.filter((p) => p.id !== project.id).slice(0, 2);

  const challenges = project.technicalChallenges || [
    'Bảo toàn trọn vẹn vân da và vân nhựa nguyên bản của nhà sản xuất.',
    'Cân chỉnh màu sắc chuẩn xác 100% dưới ánh sáng tự nhiên và đèn cân màu.',
    'Màng sơn phải đạt độ co giãn cao, chịu ma sát và mồ hôi muối.'
  ];

  const steps = project.stepByStepProcess || [
    { step: 'Bước 1', title: 'Làm sạch sâu bề mặt', desc: 'Sử dụng dung dịch 403D hoặc 412D loại bỏ hoàn toàn dầu mỡ và mồ hôi.' },
    { step: 'Bước 2', title: 'Xử lý khuyết tật cơ học', desc: 'Bả vá rạn nứt bằng kem dẻo 1230D và sao chép hoa văn bằng 2009D A+B.' },
    { step: 'Bước 3', title: 'Phủ lót tăng bám', desc: 'Phun lớp lót 1608D cho da hoặc LPP/LPOM cho nhựa để tạo chân bám phân tử.' },
    { step: 'Bước 4', title: 'Phun sơn màu và khóa phủ', desc: 'Phun sơn màu REVOX DL-1 / VPL và phủ khóa mờ bảo vệ 1208D-2.' }
  ];

  const productsList = project.productsUsed || [
    { id: 'revox-dl-1', name: 'Sơn da REVOX DL-1 gốc nước' },
    { id: 'revox-1230d', name: 'Kem bả mềm sửa vết nứt 1230D' },
    { id: 'revox-1608d', name: 'Lớp lót tăng bám cho da 1608D' },
    { id: 'revox-1208d-2', name: 'Lớp phủ hoàn thiện bảo vệ 1208D-2' }
  ];

  return (
    <div className="animate-fade-in pb-20">
      
      {/* Header & Breadcrumb */}
      <section className="bg-gradient-to-b from-revox-light/70 to-white py-8 border-b border-revox-neutral-border/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb
            items={[
              { label: 'Dự án thực tế', href: '/du-an' },
              { label: project.carModel }
            ]}
          />

          <Reveal variant="fade-up" className="max-w-4xl space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold text-revox-red bg-revox-red-light px-3 py-1 rounded-full border border-revox-red/20">
                {project.carModel} · Đời {project.year}
              </span>
              <span className="text-xs font-semibold text-revox-dark bg-revox-light px-3 py-1 rounded-full border border-revox-neutral-border">
                {project.categoryName}
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-revox-dark leading-tight">
              {project.title}
            </h1>

            <div className="flex items-center gap-6 text-xs text-revox-neutral-dark pt-1">
              <span className="flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-revox-red" />
                Thời gian thi công: <strong className="text-revox-dark">{project.completionTime}</strong>
              </span>
              <span className="flex items-center gap-1.5">
                <UserCheck className="w-4 h-4 text-revox-red" />
                Thực hiện: <strong className="text-revox-dark">{project.technicianName}</strong>
              </span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Main Interactive Comparison & Overview */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Large Before/After Slider */}
          <Reveal variant="zoom-in" duration={800} className="mb-14">
            <h2 className="text-xl font-bold text-revox-dark mb-4 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-revox-red" />
              So Sánh Trực Quan Trước & Sau Khi Hoàn Thiện
            </h2>
            <BeforeAfterSlider
              beforeImage={project.beforeImg}
              afterImage={project.afterImg}
              beforeLabel="Hiện trạng trước khi phục hồi"
              afterLabel="Kết quả sau khi phục hồi bằng REVOX"
              aspectRatio="aspect-[16/9] max-h-[550px]"
            />
          </Reveal>

          {/* Project Detailed Technical Breakdown: 2 Columns */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Left Column (7 cols): Case Analysis & Steps */}
            <div className="lg:col-span-7 space-y-8">
              
              {/* 1. Tình trạng ban đầu */}
              <Reveal variant="fade-up">
                <div className="space-y-3">
                  <h3 className="text-lg font-bold text-revox-dark flex items-center gap-2 pb-2 border-b border-revox-neutral-border">
                    <AlertTriangle className="w-5 h-5 text-amber-500" />
                    1. Tình Trạng Ban Đầu Của Xe
                  </h3>
                  <p className="text-xs sm:text-sm text-revox-dark/90 leading-relaxed bg-revox-light/50 p-4 rounded-2xl border border-revox-neutral-border">
                    {project.initialCondition}
                  </p>
                </div>
              </Reveal>

              {/* 2. Thách thức kỹ thuật */}
              <Reveal variant="fade-up">
                <div className="space-y-3">
                  <h3 className="text-lg font-bold text-revox-dark flex items-center gap-2 pb-2 border-b border-revox-neutral-border">
                    <Layers className="w-5 h-5 text-revox-red" />
                    2. Thách Thức Kỹ Thuật Đặt Ra
                  </h3>
                  <ul className="space-y-2 text-xs sm:text-sm text-revox-neutral-dark">
                    {challenges.map((challenge, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-revox-red mt-2 shrink-0" />
                        <span className="leading-relaxed">{challenge}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>

              {/* 3. Quy trình thi công từng bước */}
              <Reveal variant="fade-up">
                <div className="space-y-4">
                  <h3 className="text-lg font-bold text-revox-dark flex items-center gap-2 pb-2 border-b border-revox-neutral-border">
                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                    3. Quy Trình Thi Công Thực Tế Chuẩn SOP
                  </h3>
                  <div className="space-y-3">
                    {steps.map((step, idx) => (
                      <div key={idx} className="p-4 rounded-2xl bg-white border border-revox-neutral-border shadow-sm">
                        <div className="flex items-center gap-2 text-xs font-bold text-revox-red mb-1">
                          <span>{step.step}:</span>
                          <span className="text-revox-dark">{step.title}</span>
                        </div>
                        <p className="text-xs text-revox-neutral-dark leading-relaxed">
                          {step.desc}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>

              {/* 4. Kết quả nghiệm thu */}
              <Reveal variant="fade-up">
                <div className="p-5 rounded-3xl bg-green-50 border border-green-200 space-y-2">
                  <h4 className="font-bold text-sm text-green-800 flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-green-600" />
                    Kết Quả Nghiệm Thu & Đánh Giá
                  </h4>
                  <p className="text-xs sm:text-sm text-green-900 leading-relaxed">
                    {project.resultSummary}
                  </p>
                </div>
              </Reveal>

            </div>

            {/* Right Column (5 cols): Materials Used, Solutions & Consultation Card */}
            <div className="lg:col-span-5 space-y-6">
              
              {/* Materials & Products Card */}
              <Reveal variant="fade-left" delay={150}>
                <div className="bg-revox-light p-6 rounded-3xl border border-revox-neutral-border space-y-4">
                  <h3 className="text-sm font-bold text-revox-dark uppercase tracking-wider flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-revox-red" />
                    Hóa Chất & Vật Tư REVOX Đã Ứng Dụng
                  </h3>
                  
                  <div className="space-y-2.5">
                    {productsList.map((prod, idx) => (
                      <Link
                        key={idx}
                        to={`/san-pham`}
                        className="p-3 bg-white rounded-2xl border border-revox-neutral-border hover:border-revox-red transition-all duration-300 flex items-center justify-between text-xs font-semibold text-revox-dark group hover:-translate-y-0.5"
                      >
                        <span className="group-hover:text-revox-red transition-colors line-clamp-1">
                          {prod.name}
                        </span>
                        <ArrowRight className="w-3.5 h-3.5 text-revox-neutral-dark group-hover:text-revox-red shrink-0" />
                      </Link>
                    ))}
                  </div>
                </div>
              </Reveal>

              {/* Fast Consultation Trigger Card */}
              <Reveal variant="fade-left" delay={250}>
                <div className="bg-revox-dark text-white p-6 sm:p-8 rounded-3xl border border-white/10 shadow-dark-glow space-y-4">
                  <span className="text-xs font-bold text-revox-red uppercase tracking-wider block">
                    TƯ VẤN CA BỆNH TƯƠNG TỰ
                  </span>
                  <h4 className="text-xl font-bold leading-snug">
                    Xe Của Bạn Cũng Đang Bị Tình Trạng Này?
                  </h4>
                  <p className="text-xs text-revox-neutral leading-relaxed">
                    Liên hệ ngay với chuyên gia kỹ thuật của REVOX để được tư vấn mã màu, phương án xử lý và nhận báo giá ưu đãi tốt nhất.
                  </p>
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => onOpenConsultation({ name: `Tư vấn phục hồi cho xe ${project.carModel}` })}
                      className="w-full py-3 rounded-full text-xs font-bold text-white bg-revox-red hover:bg-revox-red-hover transition-all duration-300 shadow-red-glow flex items-center justify-center gap-2 hover:-translate-y-0.5"
                    >
                      <PhoneCall className="w-4 h-4" />
                      <span>Nhận tư vấn cho dòng xe này</span>
                    </button>
                  </div>
                </div>
              </Reveal>

            </div>

          </div>

        </div>
      </section>

      {/* Related Projects */}
      {relatedProjects.length > 0 && (
        <section className="py-16 bg-revox-light/40 border-t border-revox-neutral-border/60">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Reveal variant="fade-up">
              <h3 className="text-2xl font-bold text-revox-dark mb-8">
                Các Ca Phục Hồi Khác Đáng Chú Ý
              </h3>
            </Reveal>
            <StaggerContainer staggerDelay={120} className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {relatedProjects.map((rel) => (
                <div key={rel.id} className="bg-white p-6 rounded-3xl border border-revox-neutral-border shadow-card flex flex-col justify-between hover:-translate-y-1 transition-transform">
                  <div>
                    <div className="aspect-[16/10] rounded-2xl overflow-hidden mb-4">
                      <img src={rel.afterImg} alt={rel.title} className="w-full h-full object-cover" />
                    </div>
                    <span className="text-xs font-bold text-revox-red">{rel.carModel}</span>
                    <h4 className="text-base font-bold text-revox-dark mt-1 line-clamp-1">{rel.title}</h4>
                    <p className="text-xs text-revox-neutral-dark mt-2 line-clamp-2">{rel.shortDesc}</p>
                  </div>
                  <div className="pt-4 mt-4 border-t border-revox-neutral-border/60">
                    <Link
                      to={`/du-an/${rel.id}`}
                      className="text-xs font-bold text-revox-red hover:underline flex items-center gap-1"
                    >
                      <span>Xem hồ sơ ca xe</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              ))}
            </StaggerContainer>
          </div>
        </section>
      )}

    </div>
  );
};
