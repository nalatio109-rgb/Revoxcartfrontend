import React, { useState, useEffect, useRef, useCallback } from 'react';
import { MaterialCard } from './MaterialCard';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { MATERIALS } from '../../data/autoSkinData';

export const MaterialArc = ({
  selectedMaterialId,
  onSelectMaterial,
  onSetCursorState
}) => {
  const [currentIndex, setCurrentIndex] = useState(() => {
    const idx = MATERIALS.findIndex((m) => m.id === selectedMaterialId);
    return idx >= 0 ? idx : 0;
  });

  const [animPos, setAnimPos] = useState(currentIndex);
  const targetPosRef = useRef(currentIndex);
  const isDraggingRef = useRef(false);
  const startXRef = useRef(0);
  const rafRef = useRef(null);
  const containerRef = useRef(null);

  const totalItems = MATERIALS.length;

  // Sync when prop changes
  useEffect(() => {
    const idx = MATERIALS.findIndex((m) => m.id === selectedMaterialId);
    if (idx >= 0 && idx !== currentIndex) {
      setCurrentIndex(idx);
      targetPosRef.current = idx;
    }
  }, [selectedMaterialId]);

  // Spring animation loop
  useEffect(() => {
    const animate = () => {
      setAnimPos((prev) => {
        const diff = targetPosRef.current - prev;
        if (Math.abs(diff) < 0.005) {
          return targetPosRef.current;
        }
        return prev + diff * 0.16; // Smooth spring lerp
      });
      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  // Move to next / prev index
  const goToIndex = useCallback((index) => {
    let normalized = (index % totalItems + totalItems) % totalItems;
    setCurrentIndex(normalized);
    targetPosRef.current = normalized;
    onSelectMaterial(MATERIALS[normalized].id);
  }, [totalItems, onSelectMaterial]);

  // Keyboard navigation (ArrowLeft & ArrowRight)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight') {
        goToIndex(currentIndex + 1);
      } else if (e.key === 'ArrowLeft') {
        goToIndex(currentIndex - 1);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentIndex, goToIndex]);

  // Mouse wheel scroll to cycle arc
  const handleWheel = (e) => {
    e.preventDefault();
    if (Math.abs(e.deltaY) > 25 || Math.abs(e.deltaX) > 25) {
      const delta = e.deltaY > 0 || e.deltaX > 0 ? 1 : -1;
      goToIndex(currentIndex + delta);
    }
  };

  // Drag / Flick handling
  const handleMouseDown = (e) => {
    isDraggingRef.current = true;
    startXRef.current = e.clientX;
  };

  const handleMouseMove = (e) => {
    if (!isDraggingRef.current) return;
    const diff = e.clientX - startXRef.current;
    if (Math.abs(diff) > 65) {
      goToIndex(currentIndex + (diff < 0 ? 1 : -1));
      startXRef.current = e.clientX;
    }
  };

  const handleMouseUp = () => {
    isDraggingRef.current = false;
  };

  // Touch handling
  const handleTouchStart = (e) => {
    isDraggingRef.current = true;
    startXRef.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e) => {
    if (!isDraggingRef.current) return;
    const diff = e.touches[0].clientX - startXRef.current;
    if (Math.abs(diff) > 55) {
      goToIndex(currentIndex + (diff < 0 ? 1 : -1));
      startXRef.current = e.touches[0].clientX;
    }
  };

  const handleTouchEnd = () => {
    isDraggingRef.current = false;
  };

  return (
    <div
      ref={containerRef}
      onWheel={handleWheel}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      className="absolute bottom-24 sm:bottom-28 left-0 right-0 h-44 sm:h-52 z-30 pointer-events-auto overflow-visible select-none [perspective:1200px]"
    >
      {/* 3D Arc Container */}
      <div className="relative w-full h-full flex items-center justify-center animate-arc-float">
        {MATERIALS.map((mat, idx) => {
          // Calculate circular distance from animPos
          let offset = idx - animPos;
          while (offset > totalItems / 2) offset -= totalItems;
          while (offset < -totalItems / 2) offset += totalItems;

          // Only render visible cards within reach (-4.5 to 4.5)
          if (Math.abs(offset) > 4.5) return null;

          return (
            <MaterialCard
              key={mat.id}
              material={mat}
              isSelected={idx === currentIndex}
              offset={offset}
              onClick={() => goToIndex(idx)}
              onMouseEnter={() => onSetCursorState && onSetCursorState('SELECT MATERIAL')}
              onMouseLeave={() => onSetCursorState && onSetCursorState('DRAG')}
            />
          );
        })}
      </div>

      {/* Prev / Next Glass Arrow Triggers */}
      <div className="absolute inset-y-0 left-4 sm:left-12 flex items-center pointer-events-auto">
        <button
          type="button"
          onClick={() => goToIndex(currentIndex - 1)}
          onMouseEnter={() => onSetCursorState && onSetCursorState('CLICK')}
          onMouseLeave={() => onSetCursorState && onSetCursorState('DRAG')}
          className="w-10 h-10 rounded-full glass flex items-center justify-center text-white/70 hover:text-white hover:scale-110 active:scale-95 transition-all shadow-xl"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
      </div>

      <div className="absolute inset-y-0 right-4 sm:right-12 flex items-center pointer-events-auto">
        <button
          type="button"
          onClick={() => goToIndex(currentIndex + 1)}
          onMouseEnter={() => onSetCursorState && onSetCursorState('CLICK')}
          onMouseLeave={() => onSetCursorState && onSetCursorState('DRAG')}
          className="w-10 h-10 rounded-full glass flex items-center justify-center text-white/70 hover:text-white hover:scale-110 active:scale-95 transition-all shadow-xl"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

