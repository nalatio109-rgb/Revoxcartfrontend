import React, { useState, useRef, useCallback, useEffect } from 'react';
import { ArrowLeftRight } from 'lucide-react';

export const BeforeAfterSlider = ({
  beforeImage,
  afterImage,
  beforeLabel = "Trước phục hồi",
  afterLabel = "Sau khi phục hồi (REVOX)",
  aspectRatio = "aspect-[16/10]",
  className = ""
}) => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef(null);

  const handleMove = useCallback((clientX) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const width = rect.width;
    const position = Math.max(0, Math.min(100, (x / width) * 100));
    setSliderPosition(position);
  }, []);

  const handleTouchMove = useCallback((e) => {
    if (isDragging && e.touches[0]) {
      handleMove(e.touches[0].clientX);
    }
  }, [isDragging, handleMove]);

  const handleMouseMove = useCallback((e) => {
    if (isDragging) {
      handleMove(e.clientX);
    }
  }, [isDragging, handleMove]);

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
      window.addEventListener('touchmove', handleTouchMove);
      window.addEventListener('touchend', handleMouseUp);
    }
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleMouseUp);
    };
  }, [isDragging, handleMouseMove, handleMouseUp, handleTouchMove]);

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden select-none cursor-ew-resize rounded-2xl shadow-card border border-revox-neutral-border/60 ${aspectRatio} ${className}`}
      onMouseDown={() => setIsDragging(true)}
      onTouchStart={() => setIsDragging(true)}
    >
      {/* After Image (Background) */}
      <img
        src={afterImage}
        alt="Sau phục hồi"
        className="absolute inset-0 w-full h-full object-cover"
        loading="lazy"
      />

      {/* Before Image (Clipped with clip-path for pixel-accurate alignment at all sizes) */}
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
      >
        <img
          src={beforeImage}
          alt="Trước phục hồi"
          className="absolute inset-0 w-full h-full object-cover"
          loading="lazy"
        />
        {/* Subtle dark tint to emphasize before state */}
        <div className="absolute inset-0 bg-black/10 pointer-events-none" />
      </div>

      {/* Labels (Desktop only — hidden on mobile for uncluttered image comparison) */}
      <div className="hidden sm:block absolute top-4 left-4 pointer-events-none z-10">
        <span className="bg-revox-dark/80 backdrop-blur-md text-white/90 text-xs font-semibold px-3 py-1.5 rounded-full border border-white/10 uppercase tracking-wider">
          {beforeLabel}
        </span>
      </div>
      <div className="hidden sm:block absolute top-4 right-4 pointer-events-none z-10">
        <span className="bg-revox-red/90 backdrop-blur-md text-white text-xs font-semibold px-3 py-1.5 rounded-full border border-white/20 uppercase tracking-wider shadow-sm">
          {afterLabel}
        </span>
      </div>

      {/* Divider Line & Handle */}
      <div
        className="absolute top-0 bottom-0 z-20"
        style={{ left: `${sliderPosition}%` }}
      >
        <div className="absolute top-0 bottom-0 -ml-[1.5px] w-[3px] bg-white shadow-[0_0_10px_rgba(0,0,0,0.5)]" />
        <div className="absolute top-1/2 -mt-5 -ml-5 w-10 h-10 rounded-full bg-white shadow-xl flex items-center justify-center border-2 border-revox-red text-revox-red transform transition-transform hover:scale-110 active:scale-95">
          <ArrowLeftRight className="w-4 h-4" />
        </div>
      </div>

      {/* Touch instruction hint (Desktop only — hidden on mobile) */}
      <div className="hidden sm:block absolute bottom-3 left-1/2 -translate-x-1/2 pointer-events-none z-10">
        <span className="bg-revox-dark/70 backdrop-blur-sm text-white/80 text-[11px] px-3 py-1 rounded-full">
          Kéo thanh trượt để so sánh hiệu quả
        </span>
      </div>
    </div>
  );
};

