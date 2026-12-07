import React, { useState, useEffect } from 'react';
import { Phone, ArrowUp, FileText, ChevronRight } from 'lucide-react';
import { companyInfo } from '../data/companyInfo';
import { Link } from 'react-router-dom';

export const QuickContactWidget = ({ onOpenConsultation }) => {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 350) {
        setShowBackToTop(true);
      } else {
        setShowBackToTop(false);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="fixed bottom-4 sm:bottom-6 right-3 sm:right-6 z-40 flex flex-col items-end gap-2.5 sm:gap-3">
      {/* Back to top button */}
      {showBackToTop && (
        <button
          type="button"
          onClick={scrollToTop}
          className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#12151C]/90 backdrop-blur-md text-white border border-white/15 hover:bg-revox-red hover:border-revox-red transition-all duration-300 shadow-[0_8px_20px_rgba(0,0,0,0.28)] flex items-center justify-center group animate-fade-in"
          aria-label="Lên đầu trang"
        >
          <ArrowUp className="w-4 h-4 sm:w-5 sm:h-5 group-hover:-translate-y-0.5 transition-transform" />
        </button>
      )}

      {/* Quote shortcut pill — REVOX Carbon Dark + Red Accent + Shimmer */}
      <Link
        to="/bao-gia"
        className="hidden sm:flex items-center gap-2.5 pl-1.5 pr-3.5 py-1.5 rounded-full bg-gradient-to-r from-[#11141B] via-[#1A1F2B] to-[#11141B] text-white text-xs font-bold tracking-wide border border-white/15 hover:border-revox-red/80 shadow-[0_10px_28px_rgba(12,15,22,0.38)] hover:shadow-[0_12px_32px_rgba(201,31,44,0.38)] hover:-translate-y-0.5 transition-all duration-300 relative overflow-hidden group"
      >
        {/* Shimmer sweep */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/15 to-transparent animate-revox-shimmer"
        />
        <span className="relative z-10 w-7 h-7 rounded-full bg-gradient-to-br from-[#E51D24] to-[#B31218] flex items-center justify-center shadow-[0_0_12px_rgba(229,29,36,0.55)] group-hover:scale-105 transition-transform">
          <FileText className="w-3.5 h-3.5 text-white" />
        </span>
        <span className="relative z-10 whitespace-nowrap">Báo giá nhanh</span>
        <ChevronRight className="relative z-10 w-3.5 h-3.5 text-white/60 group-hover:text-white group-hover:translate-x-0.5 transition-all" />
      </Link>

      {/* Zalo Button with slide-out label */}
      <a
        href={companyInfo.socials.zalo}
        target="_blank"
        rel="noreferrer"
        className="relative flex items-center group"
        title="Chat Zalo Kỹ thuật viên"
      >
        <span className="hidden sm:flex items-center mr-2.5 px-3 py-1.5 rounded-full bg-[#12151C]/95 text-white text-xs font-semibold whitespace-nowrap border border-white/10 shadow-lg opacity-0 translate-x-2 pointer-events-none group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200">
          Chat Zalo kỹ thuật
        </span>
        <span className="relative w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-gradient-to-br from-[#0078FF] to-[#005AE0] text-white ring-2 ring-white/90 shadow-[0_8px_22px_rgba(0,104,255,0.42)] group-hover:scale-105 transition-transform duration-200 flex items-center justify-center">
          <span className="font-extrabold text-xs sm:text-sm tracking-tighter">Zalo</span>
          <span className="absolute -top-0.5 -right-0.5 w-3 h-3 bg-emerald-400 rounded-full border-2 border-white" />
        </span>
      </a>

      {/* Call Hotline Button with slow ping ring + slide-out hotline */}
      <a
        href={`tel:${companyInfo.hotlineTel}`}
        className="relative flex items-center group"
        title={`Gọi hotline: ${companyInfo.hotlinesText}`}
      >
        <span className="hidden sm:flex items-center mr-2.5 px-3.5 py-1.5 rounded-full bg-[#12151C]/95 text-white text-xs font-bold whitespace-nowrap border border-revox-red/40 shadow-lg opacity-0 translate-x-2 pointer-events-none group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200">
          Gọi {companyInfo.hotlineFormatted}
        </span>
        <span className="relative flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12">
          <span
            aria-hidden="true"
            className="absolute inset-0 rounded-full bg-[#E51D24] animate-revox-ping-slow"
          />
          <span className="relative w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-gradient-to-br from-[#E51D24] to-[#B31218] text-white ring-2 ring-white/90 shadow-[0_8px_24px_rgba(229,29,36,0.5)] group-hover:scale-105 transition-transform duration-200 flex items-center justify-center">
            <Phone className="w-4 h-4 sm:w-5 sm:h-5 group-hover:rotate-12 transition-transform" />
          </span>
        </span>
      </a>
    </div>
  );
};

