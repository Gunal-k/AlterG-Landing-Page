import React from 'react';

export default function HowItWorks() {
  const steps = [
    { num: "01", title: "FLUID DIAGNOSTICS", desc: "Our proprietary digital scan processes 150 unique landmarks to build your personal body map." },
    { num: "02", title: "MATERIAL THEORY", desc: "Select from a curated collection of ultra-premium Italian wools and Japanese cottons." },
    { num: "03", title: "LIFETIME FIT", desc: "Your architectural pattern evolves dynamically with you, adapting seamlessly over time." }
  ];

  return (
    <section className="bg-[#12131C] text-white py-20 px-12 text-center">
      <h3 className="text-xs uppercase tracking-[0.4em] text-gray-500 mb-2">HOW IT WORKS</h3>
      <p className="text-xl font-serif text-[#D4AF37] italic mb-16">Perfect fit in three simple milestones.</p>
      
      <div className="grid md:grid-cols-3 gap-12 max-w-5xl mx-auto">
        {steps.map((step, idx) => (
          <div key={idx} className="flex flex-col items-center p-6 space-y-4">
            <div className="w-12 h-12 rounded-full border border-[#D4AF37] flex items-center justify-center text-[#D4AF37] text-xs tracking-widest">
              {step.num}
            </div>
            <h4 className="text-sm tracking-widest font-semibold">{step.title}</h4>
            <p className="text-gray-400 text-xs leading-relaxed max-w-xs">{step.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}