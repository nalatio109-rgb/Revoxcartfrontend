import React from 'react';
import { RevoxAtmosphereHero } from '../../../components/hero/RevoxAtmosphereHero';

export const HeroBanner = ({ onOpenConsultation }) => {
  return (
    <section className="relative w-full">
      <RevoxAtmosphereHero onOpenConsultation={onOpenConsultation} />
    </section>
  );
};

export default HeroBanner;
