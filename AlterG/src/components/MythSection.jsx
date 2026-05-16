import React from 'react';

export default function MythSection() {
  return (
    <section className="bg-[#0B0C10] text-white py-24 px-12 grid md:grid-cols-2 gap-16 items-center max-w-6xl mx-auto">
      <div className="h-[500px] overflow-hidden rounded-sm">
        <img 
          src="https://images.unsplash.com/photo-1544441893-675973e31985?q=80&w=800" 
          alt="Clothing rack" 
          className="w-full h-full object-cover grayscale opacity-80"
        />
      </div>
      <div className="space-y-6">
        <h2 className="text-3xl md:text-4xl font-serif leading-tight">
          The myth of the <br />
          <span className="text-[#D4AF37]">Standard Size.</span>
        </h2>
        <p className="text-gray-400 text-sm leading-relaxed">
          For decades, the fashion industry has built apparel around generic size charts. S, M, L, XL. Standardized patterns assume bodies are static, symmetrical, and identical. They aren't.
        </p>
        <p className="text-gray-400 text-sm leading-relaxed">
          We reject the off-the-rack mentality. Every body deserves custom craftsmanship engineered for individual form.
        </p>
      </div>
    </section>
  );
}