
import React from 'react';
import { useLanguage } from '../context/LanguageContext';

interface HeroProps {
  marqueeText: string;
}

const Hero: React.FC<HeroProps> = ({ marqueeText }) => {
  const bgImage = "https://i.imgur.com/OIf4eCl.jpeg";
  const { t } = useLanguage();

  return (
    <section className="relative h-screen w-full flex flex-col overflow-hidden">
      {/* Background Image Container */}
      <div 
        className="absolute inset-0 bg-cover bg-center transition-transform duration-[2000ms] hover:scale-105"
        style={{ backgroundImage: `url('${bgImage}')` }}
      >
        {/* Overlay con sombreado estratégico */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-transparent to-black/90" />
      </div>

      <div className="relative z-10 pt-24 md:pt-28">
        {/* Marquee de fondo - Impact (Anton) */}
        <div className="w-full overflow-hidden flex py-4">
          <div className="animate-marquee">
            <span className="text-[14vw] md:text-[10vw] font-impact leading-none uppercase text-white whitespace-nowrap opacity-90">
              {marqueeText}
            </span>
            <span className="text-[14vw] md:text-[10vw] font-impact leading-none uppercase text-white whitespace-nowrap opacity-90">
              {marqueeText}
            </span>
          </div>
        </div>
        
        {/* Frase destacada - Bebas Neue, Solid Fill, ALL CAPS, Wide Letters */}
        <div className="mt-24 md:mt-32 flex justify-center w-full relative px-6">
          <div className="relative flex items-center justify-center w-full max-w-6xl">
            {/* Sutil halo de oscuridad para contraste puro */}
            <div 
              className="absolute inset-0 pointer-events-none opacity-60"
              style={{
                background: 'radial-gradient(circle, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 80%)',
                filter: 'blur(40px)',
                zIndex: -1
              }}
            />
            
            <h2 
              className="font-bebas font-bold text-2xl md:text-5xl lg:text-7xl text-center text-white uppercase relative z-10 leading-[1.2] select-none drop-shadow-[0_2px_15px_rgba(0,0,0,0.5)]"
              style={{ 
                transform: 'scaleX(1.15)', 
                letterSpacing: '0.12em', 
                display: 'inline-block',
                marginRight: '-0.12em'
              }}
            >
              {t('hero.phrase')}
            </h2>
          </div>
        </div>
      </div>

      {/* Ruido visual sutil para textura premium */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03] bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
    </section>
  );
};

export default Hero;
