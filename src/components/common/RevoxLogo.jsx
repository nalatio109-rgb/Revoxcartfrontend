import React from 'react';

export const RevoxLogo = ({
  variant = 'dark', // 'dark' (for light backgrounds) | 'white' (for dark backgrounds)
  className = 'h-6 sm:h-7 md:h-8 w-auto',
  showTagline = false,
  taglineClassName = 'text-[9px] uppercase tracking-widest text-revox-neutral-dark font-medium -mt-0.5'
}) => {
  const logoSrc = variant === 'white'
    ? '/images/logo/revox/revox-main-logo-white.png'
    : '/images/logo/revox/revox-main-logo.png';

  return (
    <div className="inline-flex flex-col items-start select-none">
      <img
        src={logoSrc}
        alt="REVOX - Sơn Nội Thất Ô Tô"
        className={`${className} object-contain transition-transform duration-200 hover:scale-[1.02]`}
        onError={(e) => {
          e.target.onerror = null;
          e.target.src = '/images/logo/revox/revox-main-logo.jpg';
        }}
      />
      {showTagline && (
        <span className={taglineClassName}>
          Automotive Coating
        </span>
      )}
    </div>
  );
};

export default RevoxLogo;

