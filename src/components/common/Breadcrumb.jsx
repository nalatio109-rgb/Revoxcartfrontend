import React from 'react';
import { Link } from 'react-router-dom';
import { Home, ChevronRight } from 'lucide-react';

export const Breadcrumb = ({ items = [], className = 'mb-6' }) => {
  return (
    <nav className={`flex items-center text-xs sm:text-sm text-revox-neutral-dark flex-wrap gap-1.5 ${className}`} aria-label="Breadcrumb">
      <Link to="/" className="flex items-center gap-1 hover:text-revox-red transition-colors">
        <Home className="w-3.5 h-3.5" />
        <span>Trang chủ</span>
      </Link>

      {items.map((item, index) => {
        const isLast = index === items.length - 1;
        return (
          <React.Fragment key={index}>
            <ChevronRight className="w-3.5 h-3.5 text-revox-neutral" />
            {isLast || !item.href ? (
              <span className="font-semibold text-revox-dark line-clamp-1 max-w-[280px]">
                {item.label}
              </span>
            ) : (
              <Link to={item.href} className="hover:text-revox-red transition-colors">
                {item.label}
              </Link>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
};

