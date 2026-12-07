import React from 'react';
import { useOutletContext, Link } from 'react-router-dom';
import { ArrowLeft, Sparkles } from 'lucide-react';
import { CarInteriorStudio } from '../../components/studio3d/CarInteriorStudio';

export const StudioPage = () => {
  const { onOpenConsultation } = useOutletContext();

  return (
    <div className="min-h-screen bg-[#101113] pt-20 pb-8 text-white">
      {/* Top breadcrumb & back link */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-4 flex items-center justify-between">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs font-semibold text-white/70 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Quay lại trang chủ</span>
        </Link>

        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-xs font-bold text-revox-red border border-white/10">
          <Sparkles className="w-3.5 h-3.5" />
          <span>REVOX 3D CONFIGURATOR PRO</span>
        </div>
      </div>

      {/* Main Studio Frame */}
      <div className="max-w-[1600px] mx-auto px-2 sm:px-4 lg:px-6">
        <div className="rounded-[32px] overflow-hidden border border-white/15 shadow-2xl relative">
          <CarInteriorStudio
            isHeroMode={false}
            onOpenGlobalConsultation={onOpenConsultation}
          />
        </div>
      </div>
    </div>
  );
};

