import React from 'react';
import { Badge } from './Badge';
import { Reveal } from './Reveal';

export const SectionHeading = ({
  badge,
  title,
  highlight,
  description,
  align = 'center', // 'left', 'center', 'right'
  dark = false,
  className = ''
}) => {
  const alignClass = {
    left: 'text-left items-start',
    center: 'text-center items-center mx-auto',
    right: 'text-right items-end ml-auto'
  }[align];

  return (
    <Reveal variant="fade-up" duration={700} className={`flex flex-col max-w-3xl ${alignClass} ${className} mb-8 sm:mb-12 md:mb-16`}>
      {badge && (
        <div className="mb-3">
          <Badge variant={dark ? 'darkRed' : 'primary'}>
            <span className="w-1.5 h-1.5 rounded-full bg-revox-red animate-pulse" />
            {badge}
          </Badge>
        </div>
      )}
      
      <h2 className={`font-heading text-[22px] sm:text-3xl lg:text-4xl font-extrabold tracking-tight leading-snug sm:leading-tight ${
        dark ? 'text-white' : 'text-revox-dark'
      }`}>
        {title}{' '}
        {highlight && (
          <span className="text-revox-red relative inline-block">
            {highlight}
            <span className="absolute bottom-1 left-0 w-full h-[3px] bg-revox-red/25 -z-10 rounded-full" />
          </span>
        )}
      </h2>

      {description && (
        <p className={`mt-2.5 sm:mt-4 text-[13.5px] sm:text-lg leading-relaxed ${
          dark ? 'text-revox-neutral' : 'text-revox-neutral-dark'
        }`}>
          {description}
        </p>
      )}
    </Reveal>
  );
};
