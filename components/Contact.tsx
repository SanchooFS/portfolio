
import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';

const Contact: React.FC = () => {
  const { t } = useLanguage();
  const emailRecipient = "sanchofreestyle@gmail.com";
  
  const [formData, setFormData] = useState({
    name: '',
    lastname: '',
    email: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const subject = `Contacto Web: ${formData.name} ${formData.lastname}`;
    const body = `Nombre: ${formData.name}\n\n${formData.message}`;
    
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${emailRecipient}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    
    window.open(gmailUrl, '_blank');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="contacto" className="bg-[linear-gradient(to_bottom,black_0%,#18181b_10%,#18181b_90%,black_100%)] py-32 px-6 scroll-mt-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          
          <div className="text-left space-y-8">
            <h2 className="font-impact text-6xl md:text-8xl uppercase tracking-tighter italic text-white leading-[0.9]">
              {t('contact.title')}
            </h2>
            <div className="h-1.5 w-24 bg-white"></div>
            <p className="text-white/60 text-lg md:text-xl max-w-lg leading-relaxed font-light">
              {t('contact.desc')}
            </p>
            
            <div className="hidden lg:flex flex-col gap-4 pt-8">
              <span className="text-[10px] text-white/30 font-black uppercase tracking-[0.4em] mb-2">Direct Contact</span>
              <div className="flex flex-wrap gap-6">
                <a 
                  href="https://www.instagram.com/sanchoo.fs/" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-white/40 hover:text-[#2E62FF] transition-all uppercase text-sm font-black tracking-widest border-b border-transparent hover:border-[#2E62FF]"
                >
                  Instagram
                </a>
                <a 
                  href="https://wa.me/34646945338" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-white/40 hover:text-[#2E62FF] transition-all uppercase text-sm font-black tracking-widest border-b border-transparent hover:border-[#2E62FF]"
                >
                  WhatsApp
                </a>
                <a 
                  href={`https://mail.google.com/mail/?view=cm&fs=1&to=${emailRecipient}`}
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-white/40 hover:text-[#2E62FF] transition-all uppercase text-sm font-black tracking-widest border-b border-transparent hover:border-[#2E62FF]"
                >
                  Gmail
                </a>
              </div>
            </div>
          </div>

          <div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="text"
                  name="name"
                  placeholder={t('contact.form.name')}
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full bg-white border-2 border-black px-6 py-4 text-black placeholder-black/40 focus:outline-none focus:ring-4 focus:ring-[#2E62FF]/20 transition-all font-medium"
                />
                <input
                  type="text"
                  name="lastname"
                  placeholder={t('contact.form.lastname')}
                  value={formData.lastname}
                  onChange={handleChange}
                  required
                  className="w-full bg-white border-2 border-black px-6 py-4 text-black placeholder-black/40 focus:outline-none focus:ring-4 focus:ring-[#2E62FF]/20 transition-all font-medium"
                />
              </div>
              
              <input
                type="email"
                name="email"
                placeholder={t('contact.form.email')}
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full bg-white border-2 border-black px-6 py-4 text-black placeholder-black/40 focus:outline-none focus:ring-4 focus:ring-[#2E62FF]/20 transition-all font-medium"
              />
              
              <textarea
                name="message"
                placeholder={t('contact.form.message')}
                value={formData.message}
                onChange={handleChange}
                required
                rows={5}
                className="w-full bg-white border-2 border-black px-6 py-4 text-black placeholder-black/40 focus:outline-none focus:ring-4 focus:ring-[#2E62FF]/20 transition-all font-medium resize-none"
              />
              
              <button
                type="submit"
                className="w-full bg-zinc-800 text-white font-black uppercase tracking-[0.2em] py-5 hover:bg-[#2E62FF] hover:text-white active:scale-[0.98] transition-all shadow-2xl border border-white/10 hover:border-[#2E62FF]"
              >
                {t('contact.form.send')}
              </button>
            </form>
          </div>
        </div>
        
        <div className="flex flex-col items-center border-t border-white/10 pt-16 mt-20">
          <div className="flex flex-wrap justify-center gap-8 md:gap-12 lg:hidden">
            <a href="https://www.instagram.com/sanchoo.fs/" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-[#2E62FF] transition-all uppercase text-sm font-black tracking-widest">Instagram</a>
            <a href="https://wa.me/34646945338" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-[#2E62FF] transition-all uppercase text-sm font-black tracking-widest">WhatsApp</a>
            <a href={`https://mail.google.com/mail/?view=cm&fs=1&to=${emailRecipient}`} target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-[#2E62FF] transition-all uppercase text-sm font-black tracking-widest">Gmail</a>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Contact;
