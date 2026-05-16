import React from 'react';

export default function ProportionSection() {
  return (
    <section className="bg-[#12131C] text-white py-24 px-12">
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6 order-2 md:order-1">
          <h2 className="text-3xl font-serif">
            Life in <br />
            <span className="text-[#D4AF37] italic">Perfect Proportion.</span>
          </h2>
          <div className="w-12 h-[2px] bg-[#D4AF37]"></div>
          <p className="text-gray-400 text-sm leading-relaxed max-w-sm">
            Perfect balance achieves eternal elegance. Our garments highlight your natural frame while prioritizing structure and clean lines.
          </p>
          <button className="border border-gray-700 hover:border-[#D4AF37] px-6 py-2 text-xs tracking-widest text-gray-400 hover:text-white transition">
            LEARN THE METRICS
          </button>
        </div>
        <div className="order-1 md:order-2">
          <img 
            src="https://images.unsplash.com/photo-1594938298603-c8148c4dae35?q=80&w=600" 
            alt="Suited detail" 
            className="w-full h-[400px] object-cover rounded-sm grayscale contrast-125"
          />
        </div>
      </div>
    </section>
  );
}