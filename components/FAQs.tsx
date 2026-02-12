
import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';

interface FAQItemProps {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
}

const FAQItem: React.FC<FAQItemProps> = ({ question, answer, isOpen, onToggle }) => {
  const renderAnswer = (text: string) => {
    const parts = text.split(/(@sanchoo\.fs|sanchofreestyle@gmail\.com)/gi);
    return parts.map((part, i) => {
      const lowerPart = part.toLowerCase();
      if (lowerPart === '@sanchoo.fs') {
        return (
          <a 
            key={i} 
            href="https://www.instagram.com/sanchoo.fs/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="underline decoration-white/30 hover:text-white transition-colors font-bold"
          >
            {part}
          </a>
        );
      }
      if (lowerPart === 'sanchofreestyle@gmail.com') {
        return (
          <a 
            key={i} 
            href="https://mail.google.com/mail/?view=cm&fs=1&to=sanchofreestyle@gmail.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="underline decoration-white/30 hover:text-white transition-colors font-bold"
          >
            {part}
          </a>
        );
      }
      return part;
    });
  };

  return (
    <div className="border-b border-white/10 overflow-hidden">
      <button 
        onClick={onToggle}
        className="w-full py-6 flex items-center gap-6 text-left group transition-all relative z-10"
      >
        <div className={`flex-shrink-0 w-8 h-8 rounded-full border border-white/20 flex items-center justify-center transition-all duration-300 ${isOpen ? 'bg-white text-black rotate-45' : 'text-white'}`}>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 4v16m8-8H4" />
          </svg>
        </div>
        <span className="text-lg md:text-xl font-bold text-white/90 group-hover:text-white transition-colors">
          {question}
        </span>
      </button>
      
      <div className={`transition-all duration-500 ease-in-out ${isOpen ? 'max-h-96 pb-8' : 'max-h-0'}`}>
        <div className={`pl-14 transition-all duration-700 ease-out ${isOpen ? 'translate-x-0 opacity-100' : '-translate-x-[100vw] opacity-0'}`}>
          <p className="text-white/60 text-base md:text-lg font-light leading-relaxed">
            {renderAnswer(answer)}
          </p>
        </div>
      </div>
    </div>
  );
};

const FAQs: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const { t: translate } = useLanguage();

  const faqs = [
    { question: translate('faqs.q1'), answer: translate('faqs.a1') },
    { question: translate('faqs.q2'), answer: translate('faqs.a2') },
    { question: translate('faqs.q3'), answer: translate('faqs.a3') },
    { question: translate('faqs.q4'), answer: translate('faqs.a4') },
    { question: translate('faqs.q5'), answer: translate('faqs.a5') },
  ];

  const handleToggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faqs" className="py-32 bg-[linear-gradient(to_bottom,black_0%,#18181b_10%,#18181b_90%,black_100%)] px-6">
      <div className="max-w-4xl mx-auto">
        <div className="mb-20">
          <h2 className="font-impact text-5xl md:text-7xl uppercase tracking-tighter italic text-white text-left">
            {translate('faqs.title')}
          </h2>
          <div className="h-1 w-20 bg-white mt-6"></div>
        </div>

        <div className="space-y-2">
          {faqs.map((faq, index) => (
            <FAQItem 
              key={index} 
              question={faq.question} 
              answer={faq.answer} 
              isOpen={openIndex === index}
              onToggle={() => handleToggle(index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQs;
