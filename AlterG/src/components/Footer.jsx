import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-[#0B0C10] text-gray-500 py-16 px-12 border-t border-gray-900 text-xs">
      <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
        <div className="space-y-4">
          <div className="text-lg font-serif text-[#D4AF37]">AlterG</div>
          <p className="leading-relaxed text-gray-600">Architectural tailoring mapped intelligently around human kinetics.</p>
        </div>
        <div className="flex flex-col space-y-2">
          <span className="text-white uppercase tracking-wider text-[10px] mb-2">Collections</span>
          <a href="#" className="hover:text-white transition">The Masterpiece</a>
          <a href="#" className="hover:text-white transition">Bespoke Essentials</a>
          <a href="#" className="hover:text-white transition">Denim Series</a>
        </div>
        <div className="flex flex-col space-y-2">
          <span className="text-white uppercase tracking-wider text-[10px] mb-2">Company</span>
          <a href="#" className="hover:text-white transition">Our Manifesto</a>
          <a href="#" className="hover:text-white transition">Technology</a>
          <a href="#" className="hover:text-white transition">Careers</a>
        </div>
        <div className="flex flex-col space-y-2">
          <span className="text-white uppercase tracking-wider text-[10px] mb-2">Connect</span>
          <a href="#" className="hover:text-white transition">Instagram</a>
          <a href="#" className="hover:text-white transition">Journal</a>
          <a href="#" className="hover:text-white transition">Contact Us</a>
        </div>
      </div>
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center mt-12 pt-8 border-t border-gray-900 text-gray-600 text-[10px]">
        <p>© {new Date().getFullYear()} AlterG Inc. All Rights Reserved.</p>
        <div className="space-x-4 mt-4 md:mt-0">
          <a href="#" className="hover:text-white transition">Privacy Policy</a>
          <a href="#" className="hover:text-white transition">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}