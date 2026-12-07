import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ShoppingCart, X } from 'lucide-react';
import { useCart } from '../../context/CartContext';

export const CartToast = () => {
  const { toast, dismissToast, totalItems } = useCart();

  if (!toast) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-24 sm:bottom-6 left-4 right-4 sm:left-auto sm:right-6 z-40 sm:w-[360px] animate-fade-in"
    >
      <div className="bg-[#0B0D11]/95 backdrop-blur-xl text-white rounded-2xl border border-white/15 shadow-[0_18px_45px_rgba(0,0,0,0.45)] p-3.5 flex items-center gap-3">
        <div className="w-12 h-12 rounded-xl bg-white p-1 flex items-center justify-center shrink-0 overflow-hidden">
          <img
            src={toast.imageUrl}
            alt={toast.name}
            className="w-full h-full object-contain"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = '/images/products/home/revox-vpl-4kg-800.webp';
            }}
          />
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5 text-[11px] font-bold text-green-400">
            <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
            <span>Đã thêm {toast.quantity > 1 ? `×${toast.quantity} ` : ''}vào giỏ hàng</span>
          </div>
          <p className="text-xs font-bold text-white truncate mt-0.5">{toast.name}</p>
          <Link
            to="/gio-hang"
            onClick={dismissToast}
            className="mt-1 inline-flex items-center gap-1 text-[11px] font-bold text-[#ff4d54] hover:text-white transition-colors"
          >
            <ShoppingCart className="w-3 h-3" />
            <span>Xem giỏ hàng ({totalItems})</span>
          </Link>
        </div>

        <button
          type="button"
          onClick={dismissToast}
          aria-label="Đóng thông báo"
          className="p-1 rounded-full text-white/50 hover:text-white hover:bg-white/10 transition-colors self-start cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default CartToast;
