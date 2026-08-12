import React from 'react';
import { Sparkles } from 'lucide-react';

export default function WhyResort() {
  const pillars = [
    {
      number: "01",
      title: "Nature Around You",
      subtitle: "ARAVALLI MOUNTAIN AIR",
      desc: "Framed by scenic hills and lush greenery, enjoy clear skies, fresh mountain breeze, and quiet mornings away from urban din.",
    },
    {
      number: "02",
      title: "A Slower Pace",
      subtitle: "UNHURRIED COMFORT",
      desc: "Designed for relaxation — take leisurely walks across our open lawns, dine outdoors under warm lights, and rest without rush.",
    },
    {
      number: "03",
      title: "Udaipur Within Reach",
      subtitle: "HERITAGE & CONVENIENCE",
      desc: "Explore Udaipur’s iconic lakes, City Palace, and heritage markets by day, then return to peaceful nature by evening.",
    }
  ];

  return (
    <section id="why-us" className="py-16 sm:py-24 bg-[#050E0B] text-[#FFFDF7] border-b border-[#E5C158]/20 scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 space-y-2 sm:space-y-3">
          <div className="inline-flex items-center space-x-2 text-[10px] sm:text-xs uppercase tracking-[0.25em] text-[#E5C158] font-semibold">
            <Sparkles className="w-3.5 h-3.5 text-[#D95D39]" />
            <span>WHY UDAI NATURE VALLEY</span>
          </div>
          <h2 className="font-serif text-2xl sm:text-5xl text-[#FFFDF7] font-medium leading-tight">
            Crafted for <span className="font-accent italic text-[#E5C158]">stillness</span>, space and genuine warmth.
          </h2>
        </div>

        {/* Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {pillars.map((pillar) => (
            <div
              key={pillar.number}
              className="bg-[#081C15] rounded-2xl p-6 sm:p-8 border border-[#E5C158]/30 shadow-xl hover:shadow-2xl hover:border-[#E5C158] transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <span className="font-serif text-5xl sm:text-6xl font-light text-[#E5C158] group-hover:text-[#D95D39] transition-colors block mb-3">
                  {pillar.number}
                </span>

                <span className="text-[9px] sm:text-[10px] uppercase tracking-[0.2em] text-[#E5C158] font-semibold block mb-1">
                  {pillar.subtitle}
                </span>

                <h3 className="font-serif text-xl sm:text-2xl text-white font-semibold mb-2">
                  {pillar.title}
                </h3>

                <p className="text-xs text-white/75 leading-relaxed font-light">
                  {pillar.desc}
                </p>
              </div>

              <div className="pt-4 mt-6 border-t border-white/10 flex items-center justify-between">
                <span className="text-[9px] tracking-widest uppercase font-semibold text-[#E5C158]">
                  Udai Nature Valley
                </span>
                <span className="w-2 h-2 rounded-full bg-[#D95D39]" />
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
