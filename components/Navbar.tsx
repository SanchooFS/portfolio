
import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('#top');
  const { t, language, setLanguage } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    // Intersection Observer to detect active section
    const observerOptions = {
      root: null,
      rootMargin: '-20% 0px -70% 0px', // Trigger when section is in the upper part of the screen
      threshold: 0
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(`#${entry.target.id}`);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    
    // Select sections to observe - including faqs so highlighting clears when viewing them
    const sectionIds = ['top', 'sobre-mi', 'servicios', 'faqs', 'valoraciones', 'contacto'];
    sectionIds.forEach(id => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check

    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, []);

  const menuItems = [
    { name: t('nav.home'), href: '#top' },
    { name: t('nav.about'), href: '#sobre-mi' },
    { name: t('nav.services'), href: '#servicios' },
    { name: t('nav.reviews'), href: '#valoraciones' },
    { name: t('nav.contact'), href: '#contacto' }
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    
    if (href === '#top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const LanguageSwitcher = ({ mobile = false }: { mobile?: boolean }) => (
    <div className={`flex items-center gap-2 ${mobile ? 'mt-8' : 'ml-8'}`}>
      <button 
        onClick={() => setLanguage('es')}
        className={`px-3 py-1 text-[10px] font-black border transition-all duration-300 flex items-center gap-2 ${
          language === 'es' 
            ? 'bg-white text-black border-white' 
            : 'bg-transparent text-white/40 border-white/20 hover:border-[#4270FF] hover:text-[#4270FF]'
        }`}
      >
        ES 🇪🇸
      </button>
      <button 
        onClick={() => setLanguage('en')}
        className={`px-3 py-1 text-[10px] font-black border transition-all duration-300 flex items-center gap-2 ${
          language === 'en' 
            ? 'bg-white text-black border-white' 
            : 'bg-transparent text-white/40 border-white/20 hover:border-[#4270FF] hover:text-[#4270FF]'
        }`}
      >
        ENG 🇬🇧
      </button>
    </div>
  );

  return (
    <>
      <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 px-6 py-6 md:px-12 ${
        scrolled ? 'bg-black/80 backdrop-blur-md py-4 shadow-xl' : 'bg-transparent py-8'
      }`}>
        <div className="max-w-full mx-auto flex justify-between items-center">
          <div className="ml-2 md:ml-6 text-2xl font-black tracking-tighter uppercase italic relative z-50 text-white cursor-pointer" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
            Sancho<span className="text-white/50">Freestyle</span>
          </div>
          
          <div className="hidden md:flex items-center text-sm font-bold uppercase tracking-widest text-white">
            <div className="flex gap-8 border-r border-white/10 pr-8">
              {menuItems.map((item) => (
                <a 
                  key={item.name} 
                  href={item.href} 
                  onClick={(e) => handleLinkClick(e, item.href)}
                  className={`transition-colors duration-300 ${
                    scrolled && activeSection === item.href && item.href !== '#top'
                      ? 'text-[#2E62FF]' 
                      : 'hover:text-[#4270FF] text-white'
                  }`}
                >
                  {item.name}
                </a>
              ))}
            </div>
            <LanguageSwitcher />
          </div>

          <button 
            className="md:hidden relative z-50 text-white p-2 hover:scale-110 transition-transform focus:outline-none"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Menu"
          >
            {isOpen ? (
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
              </svg>
            )}
          </button>
        </div>
      </nav>

      <div 
        className={`fixed inset-0 bg-black z-40 flex items-center justify-center transition-all duration-500 ease-in-out ${
          isOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'
        }`}
      >
        <div className="flex flex-col items-center gap-8">
          {menuItems.map((item, index) => (
            <a 
              key={item.name}
              href={item.href} 
              onClick={(e) => handleLinkClick(e, item.href)}
              className={`text-5xl font-black uppercase tracking-tighter italic transition-all duration-300 transform ${
                isOpen ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
              } ${
                scrolled && activeSection === item.href && item.href !== '#top'
                  ? 'text-[#2E62FF]' 
                  : 'hover:text-[#4270FF] text-white'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {item.name}
            </a>
          ))}
          <LanguageSwitcher mobile />
        </div>
      </div>
    </>
  );
};

export default Navbar;
