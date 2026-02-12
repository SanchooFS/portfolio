
import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';

interface ReviewItemProps {
  title: string;
  text: string;
  isOpen: boolean;
  onToggle: () => void;
}

const ReviewItem: React.FC<ReviewItemProps> = ({ title, text, isOpen, onToggle }) => {
  const renderTextWithLinks = (content: string) => {
    const parts = content.split(/(@laluchadeabril)/gi);
    return parts.map((part, i) => {
      if (part.toLowerCase() === '@laluchadeabril') {
        return (
          <a
            key={i}
            href="https://www.instagram.com/laluchadeabril/"
            target="_blank"
            rel="noopener noreferrer"
            className="underline decoration-white/30 hover:text-white hover:decoration-white transition-all duration-300 font-bold not-italic inline-block"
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
          {title}
        </span>
      </button>
      
      <div className={`transition-all duration-500 ease-in-out ${isOpen ? 'max-h-96 pb-8' : 'max-h-0'}`}>
        <div className={`pl-14 transition-all duration-700 ease-out ${isOpen ? 'translate-x-0 opacity-100' : '-translate-x-[100vw] opacity-0'}`}>
          <p className="text-white/60 text-base md:text-lg font-light italic leading-relaxed">
            "{renderTextWithLinks(text)}"
          </p>
        </div>
      </div>
    </div>
  );
};

const Reviews: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const { t } = useLanguage();

  const reviews = [
    { title: t('reviews.r1_title'), text: t('reviews.r1_text') },
    { title: t('reviews.r2_title'), text: t('reviews.r2_text') },
    { title: t('reviews.r3_title'), text: t('reviews.r3_text') }
  ];

  const handleToggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="valoraciones" className="py-32 bg-[linear-gradient(to_bottom,black_0%,#18181b_10%,#18181b_90%,black_100%)] px-6">
      <div className="max-w-4xl mx-auto">
        <div className="mb-20">
          <h2 className="font-impact text-5xl md:text-7xl uppercase tracking-tighter italic text-white text-left">
            {t('reviews.title')}
          </h2>
          <div className="h-1 w-20 bg-white mt-6"></div>
        </div>

        <div className="space-y-2">
          {reviews.map((review, index) => (
            <ReviewItem 
              key={index} 
              title={review.title} 
              text={review.text} 
              isOpen={openIndex === index}
              onToggle={() => handleToggle(index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reviews;
