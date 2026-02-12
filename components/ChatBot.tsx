
import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI } from "@google/genai";
import { useLanguage } from '../context/LanguageContext';

interface Message {
  role: 'user' | 'model';
  text: string;
  subject?: string;
}

interface ChatBotProps {
  isOpen: boolean;
  onClose: () => void;
}

const ChatBot: React.FC<ChatBotProps> = ({ isOpen, onClose }) => {
  const { t, language } = useLanguage();
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: t('chatbot.welcome') }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const [showOptions, setShowOptions] = useState(true);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMessages([{ role: 'model', text: t('chatbot.welcome') }]);
    setShowOptions(true);
  }, [language]);

  const quickOptions = t('chatbot.options') as string[];

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleOptionClick = async (optionText: string) => {
    if (isLoading) return;

    setShowOptions(false);
    setMessages(prev => [...prev, { role: 'user', text: optionText }]);
    setIsLoading(true);

    // Determine the specific response and subject
    let responseText = "";
    let subject = "General";

    const options = t('chatbot.options') as string[];
    const res = t('chatbot.responses');

    if (optionText === options[0]) {
      responseText = res.collab;
      subject = language === 'es' ? "Colaboración" : "Collaboration";
    } else if (optionText === options[1]) {
      responseText = res.show;
      subject = language === 'es' ? "Show" : "Show";
    } else if (optionText === options[2]) {
      responseText = res.spons;
      subject = language === 'es' ? "Patrocinio" : "Sponsorship";
    } else if (optionText === options[3]) {
      responseText = res.workshop;
      subject = language === 'es' ? "Taller" : "Workshop";
    }

    // Simulate AI response delay for a better feel, then set the predefined message
    setTimeout(() => {
      if (responseText) {
        setMessages(prev => [...prev, { role: 'model', text: responseText, subject: subject }]);
        setIsLoading(false);
      } else {
        // Fallback to AI if for some reason it's not a standard option
        fetchAIResponse(optionText);
      }
    }, 800);
  };

  const fetchAIResponse = async (prompt: string) => {
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
        config: {
          systemInstruction: t('chatbot.system'),
          temperature: 0.7,
        }
      });

      const aiText = response.text || (language === 'es' ? "Escríbenos a @sanchoo.fs para más detalles." : "Contact us at @sanchoo.fs for more details.");
      setMessages(prev => [...prev, { role: 'model', text: aiText }]);
    } catch (error) {
      console.error("AI Error:", error);
      const errorMsg = language === 'es' 
        ? "Parece que el balón se ha ido fuera. Escríbenos directamente a @sanchoo.fs." 
        : "Oops! Something went wrong. Contact us at @sanchoo.fs.";
      setMessages(prev => [...prev, { role: 'model', text: errorMsg }]);
    } finally {
      setIsLoading(false);
    }
  };

  const renderMessageText = (text: string, subject?: string) => {
    // Regex updated to catch "Instagram", "correo electrónico", "email", and "@sanchoo.fs"
    const parts = text.split(/(Instagram|@sanchoo\.fs|correo electrónico|email)/gi);
    return parts.map((part, i) => {
      const lowerPart = part.toLowerCase();
      
      if (lowerPart === '@sanchoo.fs' || lowerPart === 'instagram') {
        return (
          <a 
            key={i} 
            href="https://www.instagram.com/sanchoo.fs/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="underline decoration-[#2E62FF] decoration-2 font-black text-white hover:text-[#4270FF] transition-colors"
          >
            {part}
          </a>
        );
      }
      if (lowerPart === 'correo electrónico' || lowerPart === 'email') {
        const mailSubject = subject || (language === 'es' ? "Consulta Freestyle" : "Freestyle Inquiry");
        return (
          <a 
            key={i} 
            href={`https://mail.google.com/mail/?view=cm&fs=1&to=sanchofreestyle@gmail.com&su=${encodeURIComponent(mailSubject)}`}
            target="_blank" 
            rel="noopener noreferrer"
            className="underline decoration-white/30 decoration-2 font-black text-white hover:text-[#4270FF] transition-colors"
          >
            {part}
          </a>
        );
      }
      return part;
    });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed bottom-6 right-6 w-[90vw] md:w-[400px] h-[600px] max-h-[80vh] bg-neutral-900 border border-white/20 rounded-2xl shadow-2xl z-[100] flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-10 duration-300">
      <div className="p-4 border-b border-white/10 flex justify-between items-center bg-black">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-black font-black italic">SF</div>
          <div>
            <h3 className="font-bold text-sm tracking-wide uppercase">SHOW ASSISTANT</h3>
            <p className="text-[10px] text-[#2E62FF] font-bold tracking-widest uppercase">
              {language === 'es' ? 'Especialista en Shows' : 'Show Specialist'}
            </p>
          </div>
        </div>
        <button onClick={onClose} className="text-white/50 hover:text-[#4270FF] p-2 transition-colors">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 bg-zinc-900/50 no-scrollbar">
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] p-3 rounded-xl text-sm leading-relaxed ${
              m.role === 'user' 
                ? 'bg-[#2E62FF] text-white font-bold uppercase tracking-tight' 
                : 'bg-neutral-800 text-white/90 border border-white/5 shadow-sm'
            }`}>
              {m.role === 'model' ? renderMessageText(m.text, m.subject) : m.text}
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-neutral-800 p-3 rounded-xl animate-pulse text-white/50 text-[10px] uppercase tracking-widest font-black">
              {t('chatbot.thinking')}
            </div>
          </div>
        )}
        
        {!isLoading && !showOptions && messages.length > 1 && (
          <div className="flex justify-center pt-4">
            <button 
              onClick={() => setShowOptions(true)}
              className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40 hover:text-[#4270FF] transition-colors flex items-center gap-2 border border-white/10 px-4 py-2 rounded-full hover:bg-white/5"
            >
              <svg className="w-3 h-3 rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7" />
              </svg>
              {t('chatbot.back')}
            </button>
          </div>
        )}
      </div>

      {showOptions && (
        <div className="p-4 border-t border-white/10 bg-black space-y-2 animate-in slide-in-from-bottom-5 duration-300">
          <p className="text-[10px] text-white/30 uppercase tracking-[0.2em] font-bold mb-3 text-center">{t('chatbot.select')}</p>
          <div className="grid grid-cols-1 gap-2">
            {quickOptions.map((option, index) => (
              <button
                key={index}
                onClick={() => handleOptionClick(option)}
                disabled={isLoading}
                className={`w-full text-left px-4 py-3 rounded-lg border border-white/10 text-[11px] font-black uppercase tracking-wider text-white transition-all hover:bg-[#2E62FF] hover:text-white hover:border-[#2E62FF] disabled:opacity-30`}
              >
                {option}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ChatBot;
