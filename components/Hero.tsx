import React from 'react';
import { Reveal } from './Reveal';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative h-screen min-h-[800px] w-full overflow-hidden flex items-center justify-center">
      
      {/* Background Image */}
      <div className="absolute inset-0 w-full h-full">
        <img 
          src="https://images.unsplash.com/photo-1563805042-7684c019e1cb?q=80&w=1920&auto=format&fit=crop" 
          alt="Delicious Avil Milk" 
          className="w-full h-full object-cover"
        />
        {/* Gradient Overlay for Text Readability - Incorporating Brand Blue */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-brand-blue/40 to-black/60 mix-blend-multiply z-10"></div>
        <div className="absolute inset-0 bg-black/40 z-10"></div>
        
        {/* Spotlight Effect */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-brand-blue/10 to-black/80 z-10 animate-pulse duration-[5s]"></div>
      </div>

      {/* Floating Particles/Bokeh */}
      <div className="absolute inset-0 z-20 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-white/30 rounded-full blur-[1px] animate-float"></div>
        <div className="absolute top-3/4 right-1/3 w-3 h-3 bg-brand-blue/40 rounded-full blur-[2px] animate-float" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/3 right-1/4 w-1.5 h-1.5 bg-white/20 rounded-full blur-[1px] animate-float" style={{ animationDelay: '2s' }}></div>
      </div>

      {/* Main Content */}
      <div className="relative z-30 text-center px-4">
        <Reveal>
          <div className="flex flex-col items-center">
            {/* Top Tagline */}
            <div className="mb-6 flex items-center gap-4">
              <span className="h-[1px] w-8 bg-white/60"></span>
              <span className="text-white/90 font-sans text-xs md:text-sm uppercase tracking-[0.3em] font-medium">
                Since 2025 • Trivandrum
              </span>
              <span className="h-[1px] w-8 bg-white/60"></span>
            </div>

            {/* Main Heading */}
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-serif font-bold text-white leading-[1.1] mb-6 drop-shadow-2xl">
              Ameens<br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-white/70">Avil Milk</span>
              <span className="text-brand-blue">.</span>
            </h1>
            
            {/* Subtext */}
            <p className="text-white/70 font-light text-lg md:text-xl max-w-xl mx-auto leading-relaxed mb-12">
              The original taste of Kerala. Crafted with love, tradition, and a mountain of dry fruits.
            </p>
          </div>
        </Reveal>
      </div>

      {/* Scroll Down Indicator */}
      <div className="absolute bottom-10 z-30 animate-bounce">
         <div className="w-[1px] h-16 bg-gradient-to-b from-transparent via-white to-transparent mx-auto"></div>
      </div>

    </section>
  );
};

export default Hero;