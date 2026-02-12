
import React, { useState, useRef } from 'react';
import { useLanguage } from '../context/LanguageContext';

interface ServiceData {
  id: string;
  title: string;
  subject: string;
  description: string;
  fullDescription: string;
}

const Services: React.FC = () => {
  const email = "sanchofreestyle@gmail.com";
  const { t, language } = useLanguage();
  const detailRef = useRef<HTMLDivElement>(null);
  
  const [selectedServiceId, setSelectedServiceId] = useState<string | null>(null);
  const [displayServiceId, setDisplayServiceId] = useState<string | null>(null);
  
  const transitionTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  
  const services: ServiceData[] = [
    {
      id: 'collab',
      title: t('services.collab.title'),
      subject: t('services.collab.subject'),
      description: t('services.collab.desc'),
      fullDescription: t('services.collab.full_desc')
    },
    {
      id: 'shows',
      title: t('services.shows.title'),
      subject: t('services.shows.subject'),
      description: t('services.shows.desc'),
      fullDescription: t('services.shows.full_desc')
    },
    {
      id: 'spons',
      title: t('services.spons.title'),
      subject: t('services.spons.subject'),
      description: t('services.spons.desc'),
      fullDescription: t('services.spons.full_desc')
    },
    {
      id: 'workshop',
      title: t('services.workshop.title'),
      subject: t('services.workshop.subject'),
      description: t('services.workshop.desc'),
      fullDescription: t('services.workshop.full_desc')
    }
  ];

  const displayService = services.find(s => s.id === displayServiceId);

  const handleShowMore = (serviceId: string) => {
    if (transitionTimeout.current) {
      clearTimeout(transitionTimeout.current);
    }

    if (selectedServiceId === serviceId) {
      setSelectedServiceId(null);
      transitionTimeout.current = setTimeout(() => {
        setDisplayServiceId(null);
      }, 300);
    } else if (selectedServiceId) {
      setSelectedServiceId(null);
      
      transitionTimeout.current = setTimeout(() => {
        setDisplayServiceId(serviceId);
        setSelectedServiceId(serviceId);
        
        setTimeout(() => {
          detailRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 50);
      }, 305);
    } else {
      setDisplayServiceId(serviceId);
      setSelectedServiceId(serviceId);
      
      transitionTimeout.current = setTimeout(() => {
        detailRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    }
  };

  const handleClose = () => {
    if (transitionTimeout.current) clearTimeout(transitionTimeout.current);
    setSelectedServiceId(null);
    transitionTimeout.current = setTimeout(() => {
      setDisplayServiceId(null);
    }, 300);
  };

  const getGmailUrl = (subject: string) => {
    return `https://mail.google.com/mail/?view=cm&fs=1&to=${email}&su=${encodeURIComponent(subject)}`;
  };

  return (
    <section id="servicios" className="py-32 bg-[linear-gradient(to_bottom,black_0%,#18181b_10%,#18181b_90%,black_100%)] px-6 scroll-mt-20">
      <div className="max-w-7xl mx-auto">
        <div className="mb-24">
          <h2 className="font-impact text-5xl md:text-8xl uppercase tracking-[0.15em] italic text-white text-center">
            {t('services.title')}
          </h2>
          <div className="h-1 w-24 bg-white mx-auto mt-6"></div>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-20">
          {services.map((service) => (
            <div 
              key={service.id} 
              className={`group border-t pt-12 transition-all duration-500 flex flex-col h-full items-center text-center ${
                selectedServiceId === service.id ? 'border-white' : 'border-white/10 hover:border-[#2E62FF]/50'
              }`}
            >
              <h3 className="font-impact text-2xl md:text-3xl lg:text-4xl uppercase italic tracking-[0.2em] mb-8 text-white leading-tight group-hover:text-white/80 transition-colors w-full">
                {service.title}
              </h3>
              <p className="text-white/60 leading-relaxed font-light text-sm md:text-base mb-8 flex-grow max-w-[280px]">
                {service.description}
              </p>
              <button 
                onClick={() => handleShowMore(service.id)}
                className={`inline-block px-6 py-3 text-[10px] font-black uppercase tracking-[0.3em] transition-all duration-300 ${
                  selectedServiceId === service.id 
                  ? 'bg-[#2E62FF] text-white border-[#2E62FF]' 
                  : 'bg-transparent text-white border border-white/20 hover:bg-[#2E62FF] hover:text-white hover:border-[#2E62FF]'
                }`}
              >
                {t('services.more')}
              </button>
            </div>
          ))}
        </div>

        <div 
          ref={detailRef}
          className={`overflow-hidden transition-all ease-in-out scroll-mt-32 ${
            selectedServiceId 
              ? 'max-h-[1000px] opacity-100 mt-20 duration-500' 
              : 'max-h-0 opacity-0 duration-300 pointer-events-none' 
          }`}
        >
          {displayService && (
            <div className="bg-zinc-900/30 border border-white/10 p-8 md:p-16 rounded-2xl relative">
              <div className="absolute top-8 right-8 text-white/5 text-8xl font-impact italic uppercase select-none pointer-events-none hidden md:block">
                {displayService.id}
              </div>
              
              <div className="max-w-3xl relative z-10">
                <h4 className="font-impact text-4xl md:text-6xl lg:text-7xl uppercase italic tracking-tighter text-white mb-8 border-b-4 border-white inline-block pb-2">
                  {displayService.title}
                </h4>
                <p className="text-white/80 text-lg md:text-2xl leading-relaxed font-light mb-12">
                  {displayService.fullDescription}
                </p>
                <div className="flex flex-wrap gap-6">
                  <a 
                    href={getGmailUrl(displayService.subject)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-white text-black px-10 py-5 text-xs md:text-sm font-black uppercase tracking-[0.3em] hover:bg-[#2E62FF] hover:text-white hover:scale-105 transition-all flex items-center gap-3"
                  >
                    {t('services.contact_now')}
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M14 5l7 7-7 7M5 12h16" />
                    </svg>
                  </a>
                  <button 
                    onClick={handleClose}
                    className="border border-white/20 text-white/40 px-10 py-5 text-xs md:text-sm font-black uppercase tracking-[0.3em] hover:text-[#2E62FF] hover:border-[#2E62FF] transition-all"
                  >
                    {language === 'es' ? 'Cerrar' : 'Close'}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Services;
