import React from 'react';
import { GALLERY_IMAGES } from '../constants';
import { Reveal } from './Reveal';

const Gallery: React.FC = () => {
  return (
    <section className="py-24 bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 text-center">
          <Reveal>
            <span className="text-brand-black font-serif italic text-3xl">@ameensavilmilk</span>
          </Reveal>
      </div>

      {/* Scrolling Marquee Container */}
      <div className="relative w-full flex overflow-hidden">
        
        {/* First scrolling set */}
        <div className="flex animate-marquee min-w-full shrink-0 items-center gap-6 px-3">
          {GALLERY_IMAGES.map((src, index) => (
            <div key={`g1-${index}`} className="relative w-[300px] h-[300px] shrink-0 rounded-3xl overflow-hidden shadow-md">
              <img 
                  src={src} 
                  alt={`Gallery image ${index + 1}`} 
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-60"></div>
            </div>
          ))}
        </div>

        {/* Duplicate set for infinite loop */}
        <div className="flex animate-marquee min-w-full shrink-0 items-center gap-6 px-3">
          {GALLERY_IMAGES.map((src, index) => (
            <div key={`g2-${index}`} className="relative w-[300px] h-[300px] shrink-0 rounded-3xl overflow-hidden shadow-md">
              <img 
                  src={src} 
                  alt={`Gallery image ${index + 1}`} 
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-60"></div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Gallery;