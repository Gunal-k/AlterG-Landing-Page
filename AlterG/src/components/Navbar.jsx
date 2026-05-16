import React from 'react';

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center px-12 py-6 bg-[#0B0C10] text-white border-b border-gray-800">
      <div className="flex space-x-6 text-sm tracking-widest text-gray-400">
        <a href="#suits" className="hover:text-white transition">SUITS</a>
        <a href="#shirts" className="hover:text-white transition">SHIRTS</a>
        <a href="#video" className="hover:text-white transition">VIDEO</a>
      </div>
      <div className="text-2xl font-serif tracking-widest text-[#D4AF37]">AlterG</div>
      <div className="flex items-center space-x-6 text-sm tracking-widest">
        <a href="#signin" className="text-gray-400 hover:text-white transition">Sign In</a>
        <button className="border border-[#D4AF37] px-4 py-2 text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black transition duration-300">
          BOOK APPOINTMENT
        </button>
      </div>
    </nav>
  );
}