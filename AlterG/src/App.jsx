import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MythSection from './components/MythSection';
import HowItWorks from './components/HowItWorks';
import CuratedServices from './components/CuratedServices';
import MovementSection from './components/MovementSection';
import ProportionSection from './components/ProportionSection';
import Testimonial from './components/Testimonial';
import CallToAction from './components/CallToAction';
import Footer from './components/Footer';

function App() {
  return (
    <div className="bg-[#0B0C10] min-h-screen antialiased select-none font-sans selection:bg-[#D4AF37] selection:text-black">
      <Navbar />
      <Hero />
      <MythSection />
      <HowItWorks />
      <CuratedServices />
      <MovementSection />
      <ProportionSection />
      <Testimonial />
      <CallToAction />
      <Footer />
    </div>
  );
}

export default App;