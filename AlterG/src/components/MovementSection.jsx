import React from 'react';

export default function MovementSection() {
  return (
    <section className="bg-[#0B0C10] text-white py-20 px-12 max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
      <div className="space-y-6">
        <span className="text-xs tracking-widest text-[#D4AF37] uppercase">Kinetic Sizing</span>
        <h2 className="text-3xl font-serif">Learning your <br />Movement.</h2>
        <p className="text-gray-400 text-sm leading-relaxed max-w-md">
          A truly custom fit anticipates your kinetics. Our garments adapt dynamically as you move, ensuring flawless drape and unparalleled comfort from morning to evening.
        </p>
        <div className="flex space-x-12 pt-4">
          <div>
            <span className="block text-2xl font-serif text-[#D4AF37]">0.02s</span>
            <span className="text-[10px] text-gray-500 tracking-wider uppercase">Latency Response</span>
          </div>
          <div>
            <span className="block text-2xl font-serif text-[#D4AF37]">100%</span>
            <span className="text-[10px] text-gray-500 tracking-wider uppercase">Adaptive Fabric</span>
          </div>
        </div>
      </div>
      <div className="h-[300px] rounded-lg bg-gradient-to-tr from-purple-900 via-emerald-800 to-amber-700 opacity-80 shadow-2xl">
        {/* Placeholder mimicking the colorful canvas/mesh in the original design */}
      </div>
    </section>
  );
}