import React from 'react';

export default function Testimonial() {
  return (
    <section className="bg-[#0B0C10] text-white py-24 px-6 text-center">
      <div className="max-w-3xl mx-auto space-y-6">
        <span className="text-3xl text-[#D4AF37] block font-serif">“</span>
        <p className="text-xl md:text-2xl font-serif italic text-gray-300 leading-relaxed">
          I have never felt so completely integrated into what I'm wearing. This isn't just custom clothing; it's an architectural extension of how I present myself to the world.
        </p>
        <div className="text-xs uppercase tracking-[0.2em] text-[#D4AF37] pt-4">Marcus Sterling — Creative Director</div>
      </div>
    </section>
  );
}