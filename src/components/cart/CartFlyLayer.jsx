import React, { useEffect, useRef } from 'react';
import { ShoppingCart } from 'lucide-react';
import { useCart } from '../../context/CartContext';

const FLY_DURATION_MS = 680;

const easeInOutCubic = (t) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

const FlyingBadge = ({ item, onDone }) => {
  const elRef = useRef(null);

  useEffect(() => {
    const el = elRef.current;
    if (!el) return undefined;

    const { startX, startY, endX, endY } = item;

    // Parabolic arc control point lifted above the higher of start/end
    const midX = (startX + endX) / 2;
    const distance = Math.hypot(endX - startX, endY - startY);
    const arcLift = Math.min(180, Math.max(70, distance * 0.28));
    const controlX = midX + (startX > endX ? -30 : 30);
    const controlY = Math.min(startY, endY) - arcLift;

    let rafId = 0;
    const startTime = performance.now();

    const animate = (now) => {
      const elapsed = now - startTime;
      const rawT = Math.min(1, elapsed / FLY_DURATION_MS);
      const t = easeInOutCubic(rawT);

      // Quadratic Bezier interpolation: P(t) = (1-t)^2 P0 + 2(1-t)t P1 + t^2 P2
      const invT = 1 - t;
      const x = invT * invT * startX + 2 * invT * t * controlX + t * t * endX;
      const y = invT * invT * startY + 2 * invT * t * controlY + t * t * endY;

      // Pop up slightly at start, then shrink smoothly as it drops into the cart icon
      const scale =
        rawT < 0.22
          ? 0.75 + (rawT / 0.22) * 0.4
          : 1.15 - ((rawT - 0.22) / 0.78) * 0.85;
      const rotate = rawT * 18;
      const opacity = rawT > 0.82 ? Math.max(0, 1 - (rawT - 0.82) / 0.18) : 1;

      el.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) scale(${scale}) rotate(${rotate}deg)`;
      el.style.opacity = String(opacity);

      if (rawT < 1) {
        rafId = requestAnimationFrame(animate);
      } else {
        onDone(item.id);
      }
    };

    rafId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafId);
  }, [item, onDone]);

  return (
    <div
      ref={elRef}
      style={{
        left: 0,
        top: 0,
        transform: `translate3d(${item.startX}px, ${item.startY}px, 0) translate(-50%, -50%) scale(0.75)`
      }}
      className="fixed z-[100] pointer-events-none will-change-transform"
    >
      <div className="relative w-12 h-12 rounded-2xl bg-white border-2 border-[#E51D24] shadow-[0_12px_30px_rgba(229,29,36,0.45)] p-1 flex items-center justify-center">
        <img
          src={item.imageUrl}
          alt=""
          className="w-full h-full object-contain rounded-xl"
          onError={(e) => {
            e.target.onerror = null;
            e.target.style.display = 'none';
          }}
        />
        <span className="absolute -bottom-1.5 -right-1.5 w-5 h-5 rounded-full bg-[#E51D24] text-white flex items-center justify-center shadow-md">
          <ShoppingCart className="w-2.5 h-2.5" />
        </span>
      </div>
    </div>
  );
};

export const CartFlyLayer = () => {
  const { flyingItems, removeFlyingItem } = useCart();

  if (flyingItems.length === 0) return null;

  return (
    <div aria-hidden="true" className="fixed inset-0 z-[100] pointer-events-none overflow-hidden">
      {flyingItems.map((item) => (
        <FlyingBadge key={item.id} item={item} onDone={removeFlyingItem} />
      ))}
    </div>
  );
};

export default CartFlyLayer;
