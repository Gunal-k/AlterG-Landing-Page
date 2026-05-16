import React from 'react';

export default function CuratedServices() {
  const services = [
    { tag: "HOMME / NOIR", title: "The Masterpiece Series", img: "https://images.unsplash.com/photo-1593032465175-481ac7f401a0?q=80&w=600" },
    { tag: "PRÊT-À-PORTER", title: "Bespoke Essentials", img: "https://images.unsplash.com/photo-1617137968427-85924c800a22?q=80&w=600" },
    { tag: "DENIM", title: "Architectural Denim", img: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=600" }
  ];

  return (
    <section className="bg-[#0B0C10] text-white py-24 px-12">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-start mb-12">
        <h2 className="text-3xl font-serif">Curated Services</h2>
        <p className="text-xs tracking-widest text-gray-500 mt-2 md:mt-0 uppercase">Tailored Experiences // Precision Crafted</p>
      </div>

      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {services.map((service, idx) => (
          <div key={idx} className="group cursor-pointer bg-[#12131C] border border-gray-900 overflow-hidden rounded-sm transition hover:border-gray-700">
            <div className="h-[400px] overflow-hidden">
              <img src={service.img} alt={service.title} className="w-full h-full object-cover transition duration-500 group-hover:scale-105" />
            </div>
            <div className="p-6 space-y-2">
              <span className="text-[#D4AF37] text-[10px] tracking-widest uppercase block">{service.tag}</span>
              <h3 className="text-base font-serif group-hover:text-[#D4AF37] transition">{service.title}</h3>
              <a href="#" className="text-xs text-gray-500 block pt-2 group-hover:text-white transition">Explore Collection →</a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}