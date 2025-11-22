import React from 'react';
import { LOCATIONS } from '../constants';
import { MapPin, ArrowRight } from 'lucide-react';
import { Reveal } from './Reveal';

const Locations: React.FC = () => {
  return (
    <section id="locations" className="py-24 bg-brand-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16">
          <Reveal>
            <h2 className="text-brand-blue font-sans uppercase tracking-[0.2em] text-xs font-bold mb-4">Find Us</h2>
            <h3 className="text-4xl md:text-6xl font-serif text-brand-black font-medium">Our Locations</h3>
          </Reveal>
          <Reveal delay={200}>
             <p className="text-gray-500 max-w-sm mt-6 md:mt-0 font-light">
                Visit us to experience the authentic taste in person. Open daily from 11:00 AM to 11:00 PM.
             </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {LOCATIONS.map((location, index) => (
            <Reveal key={location.id} delay={index * 150}>
              <div className="group">
                {/* Image Area */}
                <div className="relative h-64 bg-gray-100 mb-6 overflow-hidden">
                    <img 
                        src={location.image}
                        alt={location.name}
                        className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105"
                    />
                </div>

                {/* Details */}
                <div className="border-t border-brand-black pt-6">
                  <div className="flex items-center gap-2 mb-2 text-brand-blue">
                    <MapPin className="w-4 h-4" />
                    <span className="text-xs uppercase tracking-widest text-gray-500">Trivandrum, Kerala</span>
                  </div>
                  <h4 className="text-2xl font-serif font-bold text-brand-black mb-6">
                    {location.name}
                  </h4>
                  
                  <div className="flex gap-6">
                     <button className="text-xs font-bold uppercase tracking-widest border-b border-transparent hover:border-brand-blue hover:text-brand-blue pb-1 transition-all">
                        Get Directions
                     </button>
                     <button className="flex items-center gap-1 text-xs font-bold uppercase tracking-widest border-b border-transparent hover:border-brand-blue hover:text-brand-blue pb-1 transition-all">
                        Details <ArrowRight className="w-3 h-3" />
                     </button>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Locations;