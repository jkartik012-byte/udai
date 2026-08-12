import React from 'react';

export default function ScenicBreak() {
  return (
    <section id="scenic" className="relative min-h-[60vh] sm:min-h-[75vh] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <img
        src="/images/resort-scenic-hills.jpg"
        alt="Udai Nature Valley Scenic Aravalli View"
        className="absolute inset-0 w-full h-full object-cover"
      />
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#121E1A] via-black/50 to-black/70" />

      {/* Center Text */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center text-white space-y-3 sm:space-y-4 py-16">
        <span className="text-[10px] sm:text-xs uppercase tracking-[0.3em] text-[#C5A059] font-semibold block">
          UDAI NATURE VALLEY · UDAIPUR
        </span>

        <h2 className="font-serif text-3xl sm:text-6xl font-normal leading-tight text-white drop-shadow-md px-2">
          Wake up somewhere worth <span className="font-accent italic text-[#C5A059]">slowing down</span> for.
        </h2>

        <p className="text-xs sm:text-base font-light text-white/85 max-w-xl mx-auto italic">
          Green hills in morning light, fresh breezes across open lawns, and quiet hospitality in Mewar.
        </p>

        <div className="pt-4 sm:pt-6">
          <span className="w-12 h-[1px] bg-[#C5A059] inline-block" />
        </div>
      </div>
    </section>
  );
}
