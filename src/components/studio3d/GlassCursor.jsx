import React, { useEffect, useState, useRef } from 'react';

export const GlassCursor = ({ cursorState = 'DRAG' }) => {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [isVisible, setIsVisible] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const currentPos = useRef({ x: -100, y: -100 });
  const targetPos = useRef({ x: -100, y: -100 });
  const rafRef = useRef(null);

  useEffect(() => {
    // Detect touch device
    const checkTouch = () => {
      return 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    };

    if (checkTouch()) {
      setIsTouchDevice(true);
      return;
    }

    document.body.classList.add('custom-cursor-active');

    const handleMouseMove = (e) => {
      targetPos.current = { x: e.clientX, y: e.clientY };
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);

    // Smooth spring/lerp interpolation loop
    const animate = () => {
      currentPos.current.x += (targetPos.current.x - currentPos.current.x) * 0.22;
      currentPos.current.y += (targetPos.current.y - currentPos.current.y) * 0.22;

      setPos({
        x: currentPos.current.x,
        y: currentPos.current.y
      });

      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);

    return () => {
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [isVisible]);

  if (isTouchDevice || !isVisible) return null;

  // Visual cues based on cursor state
  const isSelectMaterial = cursorState === 'SELECT MATERIAL';
  const isCustomize = cursorState === 'CUSTOMIZE';
  const isClick = cursorState === 'CLICK';
  const isDrag = cursorState === 'DRAG';

  return (
    <div
      className="fixed top-0 left-0 pointer-events-none z-[9999] transition-transform duration-75 ease-out"
      style={{
        transform: `translate3d(${pos.x - 29}px, ${pos.y - 29}px, 0)`
      }}
    >
      {/* 58px Glass Ring with Champagne Accent */}
      <div
        className={`w-[58px] h-[58px] rounded-full flex flex-col items-center justify-center transition-all duration-200 ${
          isClick
            ? 'scale-90 border-2 border-[#c6a574] bg-[rgba(198,165,116,0.3)] shadow-[0_0_20px_rgba(198,165,116,0.6)]'
            : isSelectMaterial
            ? 'scale-110 border-2 border-white/80 bg-white/20 shadow-[0_0_25px_rgba(255,255,255,0.4)] backdrop-blur-md'
            : isCustomize
            ? 'scale-105 border-2 border-[#c6a574] bg-[rgba(20,20,23,0.5)] shadow-[0_0_20px_rgba(198,165,116,0.4)] backdrop-blur-md'
            : 'border border-white/40 bg-white/10 shadow-[0_4px_16px_rgba(0,0,0,0.4)] backdrop-blur-[8px]'
        }`}
      >
        {/* Center dot or icon */}
        <div
          className={`w-1.5 h-1.5 rounded-full transition-all duration-150 ${
            isCustomize || isClick ? 'bg-[#c6a574] scale-150' : 'bg-white'
          }`}
        />

        {/* State label text inside or beneath cursor */}
        {cursorState && cursorState !== 'DRAG' && (
          <span className="text-[7.5px] font-black tracking-wider uppercase text-white/90 mt-1 px-1 text-center leading-none truncate max-w-[50px]">
            {cursorState}
          </span>
        )}
      </div>
    </div>
  );
};

