import React from 'react';

const Footer: React.FC = () => {
  return (
    // Updated bg to brand-blue
    <footer className="bg-brand-blue text-white py-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-center md:text-left">
            <p className="font-serif text-xl font-medium tracking-wide">Ameens AvilMilk</p>
        </div>
        
        <div className="flex gap-8 text-sm font-medium tracking-widest text-white/70 uppercase">
            <a href="#" className="hover:text-white transition-colors">Instagram</a>
            <a href="#" className="hover:text-white transition-colors">Facebook</a>
        </div>

        <div className="text-center md:text-right">
            <p className="text-xs text-white/50 uppercase tracking-widest">
            © 2025 Ameens AvilMilk
            </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;