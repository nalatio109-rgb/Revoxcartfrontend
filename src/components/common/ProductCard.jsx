import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ShieldCheck, Droplets } from 'lucide-react';

export const ProductCard = ({ product, onOpenQuote }) => {
  const imageSrc = product.imageUrl || product.image || '/images/products/home/revox-vpl-4kg-800.webp';
  const description = product.description || product.summary || product.shortDesc || '';

  return (
    <div className="group bg-white rounded-xl sm:rounded-2xl border border-revox-neutral-border overflow-hidden transition-all duration-300 hover:shadow-card-hover hover:-translate-y-1.5 flex flex-col h-full">
      {/* Image Container with zoom effect */}
      <Link
        to={`/san-pham/${product.id}`}
        className="relative aspect-[10/11] sm:aspect-[4/3] bg-revox-light overflow-hidden p-1.5 sm:p-4 flex items-center justify-center"
      >
        <img
          src={imageSrc}
          alt={product.name}
          className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = '/images/products/home/revox-vpl-4kg-800.webp';
          }}
        />
        
        {/* Product Code Badge */}
        {product.code && (
          <div className="absolute top-2 left-2 sm:top-3 sm:left-3 z-10">
            <span className="bg-revox-red text-white text-[10px] sm:text-[11px] font-black px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-md sm:rounded-lg shadow-sm tracking-wide uppercase font-mono">
              {product.code}
            </span>
          </div>
        )}

        {/* Surface category pill */}
        <div className="absolute bottom-2 left-2 right-2 sm:bottom-3 sm:left-3 sm:right-auto z-10">
          <span className="inline-block max-w-full truncate bg-revox-dark/85 backdrop-blur-md text-white text-[10px] sm:text-[11px] font-medium px-2 sm:px-2.5 py-0.5 rounded-md border border-white/10">
            {product.categoryName || 'Sản phẩm REVOX'}
          </span>
        </div>
      </Link>

      {/* Content */}
      <div className="p-3 sm:p-5 flex flex-col flex-1">
        <Link to={`/san-pham/${product.id}`}>
          <h3 className="font-sans sm:font-heading font-medium sm:font-bold text-[13.5px] sm:text-lg text-revox-dark line-clamp-2 sm:line-clamp-1 group-hover:text-revox-red transition-colors mb-1.5 sm:mb-2 leading-snug tracking-tight">
            {product.name}
          </h3>
        </Link>

        <p className="text-[12px] sm:text-xs text-revox-neutral-dark line-clamp-1 sm:line-clamp-2 leading-snug sm:leading-relaxed mb-2.5 sm:mb-4 sm:flex-1">
          {description}
        </p>

        {/* Key spec pills (Desktop only — hidden on compact 2-col mobile grid) */}
        <div className="hidden sm:flex py-2.5 border-t border-b border-revox-neutral-border/60 mb-4 items-center justify-between text-xs text-revox-neutral-dark">
          <span className="flex items-center gap-1">
            <Droplets className="w-3.5 h-3.5 text-revox-red shrink-0" />
            {product.specifications?.base || 'Chuẩn vật liệu ô tô'}
          </span>
          <span className="flex items-center gap-1 shrink-0">
            <ShieldCheck className="w-3.5 h-3.5 text-green-600 shrink-0" />
            Độ bền cao
          </span>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 sm:gap-2 mt-auto">
          <Link
            to={`/san-pham/${product.id}`}
            className="flex items-center justify-start sm:justify-center gap-1 px-0 sm:px-3 py-1 sm:py-2 text-[12px] sm:text-xs font-semibold rounded-none sm:rounded-xl text-revox-red sm:text-revox-dark bg-transparent sm:bg-revox-light sm:hover:bg-revox-neutral-border/60 transition-colors whitespace-nowrap"
          >
            <span className="sm:hidden">Xem chi tiết</span>
            <span className="hidden sm:inline">Chi tiết</span>
            <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
          </Link>
          
          <Link
            to={`/lien-he?product=${encodeURIComponent(product.name || '')}`}
            className="hidden sm:flex items-center justify-center gap-1 px-3 py-2 text-xs font-semibold rounded-xl text-white bg-revox-red hover:bg-revox-red-hover transition-colors shadow-sm whitespace-nowrap"
          >
            Báo giá
          </Link>
        </div>
      </div>
    </div>
  );
};
