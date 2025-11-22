import React, { useState, useEffect } from 'react';
import { Menu as MenuIcon, X } from 'lucide-react';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Our Story', href: '#story' },
    { name: 'Menu', href: '#menu' },
    { name: 'Locations', href: '#locations' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled 
          ? 'bg-brand-white shadow-sm py-4' 
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center">
            <h1 className={`font-serif text-2xl font-bold tracking-tight transition-colors ${
              isScrolled ? 'text-brand-blue' : 'text-white'
            }`}>
              Ameens<span className={`${isScrolled ? 'text-brand-black' : 'text-white'}`}>.</span>
            </h1>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <a 
                key={link.name}
                href={link.href} 
                className={`text-sm font-medium uppercase tracking-widest transition-all hover:scale-105 ${
                  isScrolled ? 'text-brand-black hover:text-brand-blue' : 'text-white/90 hover:text-white'
                }`}
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
             {mobileMenuOpen ? (
                <X className={isScrolled ? 'text-brand-black' : 'text-white'} />
             ) : (
                <MenuIcon className={isScrolled ? 'text-brand-black' : 'text-white'} />
             )}
          </button>
        </div>
      </div>

      {/* Mobile Nav Overlay */}
      {mobileMenuOpen && (
        <div className="absolute top-full left-0 right-0 bg-white border-t border-gray-100 shadow-xl p-6 md:hidden flex flex-col gap-6 animate-in slide-in-from-top-5">
           {navLinks.map((link) => (
              <a 
                key={link.name}
                href={link.href} 
                className="text-brand-black font-medium text-lg uppercase tracking-wider py-2 border-b border-gray-100 active:text-brand-blue"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
        </div>
      )}
    </header>
  );
};

export default Header;