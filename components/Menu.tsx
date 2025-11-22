import React from 'react';
import { MENU_ITEMS } from '../constants';
import { Reveal } from './Reveal';
import { ArrowUpRight } from 'lucide-react';

const Menu: React.FC = () => {
  return (
    <section id="menu" className="py-32 bg-gray-100 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-blue/5 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-brand-black/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="flex flex-col md:flex-row justify-between items-end mb-20">
          <Reveal>
            <h2 className="text-brand-blue font-bold uppercase tracking-[0.2em] mb-4">The Menu</h2>
            <h3 className="text-5xl md:text-7xl font-serif text-brand-black font-bold">
              Signature<br/>Blends
            </h3>
          </Reveal>
          <Reveal delay={200}>
            <p className="text-gray-500 max-w-md mt-6 md:mt-0 text-lg font-light text-right">
              Curated combinations of texture and taste. <br/>
              Discover your new favorite.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {MENU_ITEMS.map((item, index) => (
            <Reveal key={item.id} delay={index * 100}>
              <div className="group bg-white rounded-[2rem] p-4 hover:-translate-y-3 transition-all duration-500 shadow-lg hover:shadow-2xl cursor-pointer h-full flex flex-col">
                
                {/* Image Area */}
                <div className="relative aspect-[4/5] rounded-[1.5rem] overflow-hidden mb-6">
                   {item.isNew && (
                    <div className="absolute top-4 left-4 bg-brand-black text-white text-xs font-bold uppercase px-3 py-1.5 rounded-full z-20">
                      New
                    </div>
                  )}
                  <div className="absolute top-4 right-4 z-20 bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-full font-bold text-brand-black text-sm shadow-sm">
                    {/* Placeholder price logic based on item name roughly */}
                    ₹{item.name.includes('Premium') || item.name.includes('Chocolate') ? '69' : '45'}
                  </div>
                  
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out"
                  />
                  
                  {/* Overlay on hover */}
                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </div>

                {/* Content */}
                <div className="px-2 pb-4 flex-grow flex flex-col justify-between">
                  <div>
                    <h4 className="text-2xl font-serif font-bold text-brand-black mb-3 leading-none group-hover:text-brand-blue transition-colors">
                        {item.name}
                    </h4>
                    <p className="text-gray-500 text-sm leading-relaxed">
                        {item.description}
                    </p>
                  </div>
                  
                  <div className="mt-6 flex items-center justify-between border-t border-gray-100 pt-4">
                    <span className="text-xs font-bold uppercase tracking-wider text-gray-400">Order Now</span>
                    <div className="w-8 h-8 rounded-full bg-brand-black text-white flex items-center justify-center transform group-hover:rotate-45 transition-transform duration-300">
                        <ArrowUpRight className="w-4 h-4" />
                    </div>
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

export default Menu;
