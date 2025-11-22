import React from 'react';

interface MarqueeProps {
  text: string;
  bgColor?: string;
  textColor?: string;
  direction?: 'left' | 'right';
}

export const Marquee: React.FC<MarqueeProps> = ({ 
  text, 
  bgColor = 'bg-brand-blue', 
  textColor = 'text-white',
  direction = 'left'
}) => {
  return (
    <div className={`${bgColor} ${textColor} py-4 overflow-hidden relative z-20`}>
      <div className="flex whitespace-nowrap animate-marquee">
        {[...Array(10)].map((_, i) => (
          <span key={i} className="text-2xl md:text-4xl font-serif font-bold uppercase tracking-widest mx-8">
            {text} <span className="text-transparent text-stroke mx-4 opacity-50">*</span>
          </span>
        ))}
      </div>
    </div>
  );
};
