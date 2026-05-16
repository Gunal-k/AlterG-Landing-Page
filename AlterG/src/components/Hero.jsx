import React from "react";
import HeroImage from "../assets/Hero.png";

export default function Hero() {
	return (
		<section
			className='relative h-[85vh] bg-cover bg-center flex flex-col justify-center items-center text-center px-4'
			style={{
				backgroundImage: `linear-gradient(rgba(11, 12, 16, 0.8), rgba(11, 12, 16, 0.8)), url(${HeroImage})`,
			}}
		>
			<span className='text-[#D4AF37] uppercase tracking-[0.3em] text-xs mb-4'>
				A New Standard
			</span>
			<h1 className='text-white font-serif text-5xl md:text-6xl leading-tight max-w-3xl'>
				Fashion should fit people. <br />
				<span className='text-[#D4AF37] italic'>Not averages.</span>
			</h1>
			<p className='text-gray-400 max-w-xl mt-6 text-sm leading-relaxed'>
				We create garments tailored completely to your exact body
				measurements, moving away from mass-manufactured sizing.
			</p>
			<div className='mt-8 flex space-x-6'>
				<button className='bg-[#D4AF37] text-black font-semibold px-8 py-3 text-sm tracking-wider hover:bg-amber-500 transition'>
					START CREATING
				</button>
				<button className='text-white border-b border-white pb-1 text-sm tracking-wider hover:text-[#D4AF37] hover:border-[#D4AF37] transition'>
					Watch Manifest →
				</button>
			</div>
		</section>
	);
}
