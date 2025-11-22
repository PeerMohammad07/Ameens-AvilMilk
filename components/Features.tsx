import React from 'react';
import { FEATURES } from '../constants';
import { Reveal } from './Reveal';

const Features: React.FC = () => {
  return (
    // Updated bg to brand-blue
    <section className="py-24 bg-brand-blue text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
          {FEATURES.map((feature, index) => (
            <Reveal key={feature.id} delay={index * 100}>
              <div className="flex flex-col items-center text-center">
                <div className="mb-6 p-4 border border-white/20 rounded-full transition-all duration-300 hover:bg-white hover:text-brand-blue group">
                    <div className="group-hover:text-brand-blue transition-colors">
                      {React.cloneElement(feature.icon as React.ReactElement<{ className?: string }>, { className: "w-6 h-6" })}
                    </div>
                </div>
                <h4 className="font-sans text-sm font-medium uppercase tracking-widest">
                  {feature.title}
                </h4>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;