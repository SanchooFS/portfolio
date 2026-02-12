
import React, { useState, useEffect, useRef } from 'react';
import Hero from './components/Hero';
import Navbar from './components/Navbar';
import SobreMi from './components/SobreMi';
import FAQs from './components/FAQs';
import Reviews from './components/Reviews';
import Services from './components/Services';
import Contact from './components/Contact';
import ChatBot from './components/ChatBot';
import { LanguageProvider } from './context/LanguageContext';

const App: React.FC = () => {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isSobreMiVisible, setIsSobreMiVisible] = useState(false);
  const sobreMiRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsSobreMiVisible(true);
        } else {
          if (entry.boundingClientRect.top > 0) {
            setIsSobreMiVisible(false);
          }
        }
      },
      { threshold: 0.1 }
    );

    if (sobreMiRef.current) {
      observer.observe(sobreMiRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <LanguageProvider>
      <div className="w-full bg-black min-h-screen selection:bg-[#2E62FF] selection:text-white">
        <Navbar />
        
        <main>
          <div id="top" />
          <Hero 
            marqueeText="Sancho FreestyleㅤㅤSancho FreestyleㅤㅤSancho Freestyleㅤㅤ"
          />
          
          <SobreMi 
            innerRef={sobreMiRef} 
            isVisible={isSobreMiVisible} 
          />

          <Services />

          <FAQs />

          <Reviews />

          <Contact />
        </main>

        {/* Floating Action Button for Chat */}
        <div className="fixed left-8 bottom-12 z-40 flex flex-col gap-4">
          <button 
            onClick={() => setIsChatOpen(true)}
            className="bg-white text-black w-14 h-14 rounded-full flex items-center justify-center hover:bg-[#2E62FF] hover:text-white hover:scale-110 transition-all shadow-[0_0_20px_rgba(46,98,255,0.3)] group relative"
            aria-label="Abrir chat de contacto"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
            </svg>
            <span className="absolute left-full ml-4 bg-white text-black px-3 py-1 text-[10px] font-black uppercase tracking-[0.2em] opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none group-hover:bg-[#2E62FF] group-hover:text-white">
              ¡HABLEMOS!
            </span>
          </button>
        </div>

        {/* Social Links Overlay */}
        <div className="fixed right-8 bottom-12 z-40 hidden md:flex flex-col gap-6 text-white/70">
          <a 
            href="https://www.instagram.com/sanchoo.fs/" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="hover:text-[#2E62FF] transition-all hover:scale-125"
            aria-label="Instagram"
          >
            <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
            </svg>
          </a>
        </div>

        <ChatBot isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />

        {/* Footer */}
        <footer className="py-12 border-t border-white/5 bg-black text-center">
          <p className="text-white/20 text-[10px] uppercase tracking-[0.5em]">© 2026 SANCHO FS • URBAN FOOTBALL FREESTYLE</p>
        </footer>
      </div>
    </LanguageProvider>
  );
};

export default App;
