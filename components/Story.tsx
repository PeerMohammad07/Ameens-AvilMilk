import React from 'react';
import { Reveal } from './Reveal';

const Story: React.FC = () => {
  return (
    <section id="story" className="bg-brand-white relative">
      <div className="flex flex-col lg:flex-row">
        {/* Sticky Image Section */}
        <div className="lg:w-1/2 h-[60vh] lg:h-screen sticky top-0 z-0 overflow-hidden">
           <div className="absolute inset-0 bg-brand-blue/20 mix-blend-multiply z-10"></div>
           <img 
             src="https://images.unsplash.com/photo-1511920170033-f8396924c348?q=80&w=1000&auto=format&fit=crop" 
             alt="Barista pouring milk" 
             className="w-full h-full object-cover"
           />
           <div className="absolute bottom-10 left-10 z-20">
              <h2 className="text-white text-6xl font-serif font-bold">Since<br/>2025</h2>
           </div>
        </div>

        {/* Scrollable Text Section */}
        <div className="lg:w-1/2 bg-brand-white relative z-10 px-6 py-20 lg:p-32 flex flex-col justify-center min-h-screen">
          <Reveal>
            <h3 className="text-brand-blue font-bold uppercase tracking-[0.2em] mb-6">Our Story</h3>
            <h2 className="text-5xl md:text-6xl font-serif font-bold text-brand-black mb-10 leading-tight">
              Built on <br/>
              <span className="italic text-brand-blue">Brotherhood.</span>
            </h2>
          </Reveal>


          <Reveal delay={200}>
            <div className="space-y-8 text-gray-600 text-lg font-light leading-relaxed">
              <p>
                Ameens AvilMilk wasn't just a business idea; it was a dream shared by two brothers who believed in the power of authentic flavors. What began as a humble corner shop has grown into a beloved destination for those seeking the perfect blend of tradition and innovation.
              </p>
              <p>
                We don't just serve drinks; we serve memories. Our secret recipe involves locally sourced roasted rice flakes, fresh milk, and a unique blend of dry fruits that creates that signature "crunch" in every sip.
              </p>
              
              <div className="flex items-center gap-4 pt-8">
                <div className="w-16 h-[1px] bg-brand-black"></div>
                <p className="font-serif text-2xl italic text-brand-black">
                  "Pouring happiness, one glass at a time."
                </p>
              </div>
            </div>
          </Reveal>
        </div>

      </div>
    </section>
  );
};

export default Story;