
import React from 'react';
import { useLanguage } from '../context/LanguageContext';

interface SobreMiProps {
  innerRef: React.RefObject<HTMLDivElement | null>;
  isVisible: boolean;
}

const SobreMi: React.FC<SobreMiProps> = ({ innerRef, isVisible }) => {
  const { t } = useLanguage();

  return (
    <section 
      id="sobre-mi" 
      ref={innerRef}
      className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-black scroll-mt-20"
    >
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[#0a0a0a]" />
        <div className="absolute inset-0 bg-gradient-to-br from-white/[0.02] to-transparent" />
      </div>

      <div 
        className={`absolute top-20 text-[25vw] font-impact text-white/[0.03] uppercase italic select-none pointer-events-none transition-all duration-1000 ease-out z-1 ${
          isVisible 
            ? 'scale-110 opacity-100' 
            : 'scale-90 opacity-0'
        }`}
      >
        SANCHO
      </div>
      
      <div className="relative z-10 w-full max-w-4xl mx-auto px-6 py-24 text-center">
        <div className={`space-y-10 transition-all duration-1000 delay-300 ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
        }`}>
          <div className="inline-block">
            <h2 className="font-impact text-6xl md:text-8xl lg:text-9xl uppercase tracking-tighter italic text-white leading-none">
              {t('about.title')}
            </h2>
            <div className="h-1.5 w-24 bg-white mt-6 mx-auto"></div>
          </div>

          <div className="space-y-6 text-white/90 text-base md:text-xl leading-relaxed font-light max-w-3xl mx-auto">
            <p>{t('about.p1')}</p>
            <p>{t('about.p2')}</p>
            <p>{t('about.p3')}</p>
            <p className="font-bold text-white pt-6 text-xl md:text-3xl tracking-tight leading-tight max-w-2xl mx-auto italic border-t border-white/10 mt-8">
              {t('about.quote')}
            </p>
          </div>
          
          <div className="pt-10">
             <a 
              href="https://www.instagram.com/sanchoo.fs/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-white text-black font-black uppercase tracking-[0.3em] text-xs md:text-sm px-10 py-5 hover:bg-[#2E62FF] hover:text-white hover:scale-105 transition-all shadow-[0_0_30px_rgba(46,98,255,0.15)]"
            >
              {t('about.button')}
            </a>
          </div>
        </div>
      </div>

      <div className="absolute inset-0 pointer-events-none opacity-[0.03] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] z-20" />
    </section>
  );
};

export default SobreMi;
