import React from 'react';

export default function CallToAction() {
  return (
    <section className="bg-[#0B0C10] text-white py-28 text-center border-t border-gray-900">
      <div className="max-w-xl mx-auto space-y-6 px-4">
        <span className="text-[#D4AF37] text-xs tracking-[0.4em] block font-semibold">✦</span>
        <h2 className="text-4xl font-serif">Claim Your Silhouette.</h2>
        <p className="text-gray-400 text-sm leading-relaxed">
          Join an exclusive group of individuals redefining fashion standards. Secure your initial diagnostic profiling session today.
        </p>
        <button className="mt-4 border border-[#D4AF37] px-8 py-3 text-sm tracking-widest text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black transition duration-300 font-semibold">
          LAUNCH PROFILE
        </button>
      </div>
    </section>
  );
}