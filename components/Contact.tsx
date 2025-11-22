import React from 'react';
import { Phone, Mail, Instagram } from 'lucide-react';
import { Reveal } from './Reveal';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 bg-brand-white border-t border-gray-100">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Reveal>
              <h3 className="text-4xl font-serif font-medium mb-8 text-brand-black">Get in Touch</h3>
              <p className="mb-16 text-gray-500 font-light text-lg leading-relaxed max-w-2xl mx-auto">
                  For franchise enquiries, bulk orders, or just to say hello. We are always listening.
              </p>
          </Reveal>

          <Reveal delay={200}>
              <div className="flex flex-col md:flex-row justify-center items-center gap-12 md:gap-20">
                
                <div className="group flex flex-col items-center gap-4">
                    <div className="w-20 h-20 rounded-full bg-gray-50 flex items-center justify-center text-brand-blue group-hover:bg-brand-blue group-hover:text-white transition-all duration-300 shadow-sm hover:shadow-lg">
                        <Phone className="w-8 h-8" />
                    </div>
                    <div>
                        <p className="text-xs uppercase tracking-widest text-gray-400 mb-1">Phone</p>
                        <p className="font-medium text-xl text-brand-black">+91 98765 43210</p>
                    </div>
                </div>

                <div className="group flex flex-col items-center gap-4">
                    <div className="w-20 h-20 rounded-full bg-gray-50 flex items-center justify-center text-brand-blue group-hover:bg-brand-blue group-hover:text-white transition-all duration-300 shadow-sm hover:shadow-lg">
                        <Mail className="w-8 h-8" />
                    </div>
                    <div>
                        <p className="text-xs uppercase tracking-widest text-gray-400 mb-1">Email</p>
                        <p className="font-medium text-xl text-brand-black">hello@ameensavilmilk.com</p>
                    </div>
                </div>

                <div className="group flex flex-col items-center gap-4">
                    <div className="w-20 h-20 rounded-full bg-gray-50 flex items-center justify-center text-brand-blue group-hover:bg-brand-blue group-hover:text-white transition-all duration-300 shadow-sm hover:shadow-lg">
                        <Instagram className="w-8 h-8" />
                    </div>
                    <div>
                        <p className="text-xs uppercase tracking-widest text-gray-400 mb-1">Social</p>
                        <p className="font-medium text-xl text-brand-black">@ameensavilmilk</p>
                    </div>
                </div>

              </div>
          </Reveal>
      </div>
    </section>
  );
};

export default Contact;