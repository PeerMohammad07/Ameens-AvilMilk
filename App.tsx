import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Story from './components/Story';
import Menu from './components/Menu';
import Features from './components/Features';
import Locations from './components/Locations';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { Marquee } from './components/Marquee';

function App() {
  return (
    <div className="font-sans text-brand-black selection:bg-brand-blue selection:text-white overflow-x-hidden">
      <Header />
      <main>
        <Hero />
        <Marquee text="FRESH * TASTY * AUTHENTIC * KERALA'S OWN *" />
        <Story />
        <Menu />
        <Marquee text="OPEN 11AM - 11PM * VISIT US TODAY * AMEENS AVIL MILK *" bgColor="bg-brand-black" textColor="text-brand-white" direction="right" />
        <Features />
        <Locations />
        <Gallery />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
