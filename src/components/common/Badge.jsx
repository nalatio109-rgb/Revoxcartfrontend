import React from 'react';

export const Badge = ({ children, variant = 'primary', className = '' }) => {
  const variants = {
    primary: 'bg-revox-red-light text-revox-red border border-revox-red/20',
    dark: 'bg-revox-dark text-white border border-white/10',
    darkRed: 'bg-revox-dark text-revox-red border border-revox-red/30',
    neutral: 'bg-revox-light text-revox-dark border border-revox-neutral-border',
    tech: 'bg-revox-red text-white shadow-sm font-semibold'
  };

  return (
    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase font-heading ${variants[variant] || variants.primary} ${className}`}>
      {children}
    </span>
  );
};

