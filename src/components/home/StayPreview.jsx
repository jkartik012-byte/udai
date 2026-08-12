import React from 'react';
import { CheckCircle2, Calendar, Sparkles } from 'lucide-react';
import { ROOMS_DATA } from '../../data/resortData';

export default function StayPreview({ onOpenBooking }) {
  return (
    <section id="stay" className="py-16 sm:py-24 bg-[#081C15] text-[#FFFDF7] scroll-mt-24 border-b border-[#E5C158]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 space-y-2 sm:space-y-3">
          <div className="inline-flex items-center space-x-2 text-[10px] sm:text-xs uppercase tracking-[0.25em] text-[#E5C158] font-semibold">
            <Sparkles className="w-3.5 h-3.5 text-[#D95D39]" />
            <span>STAY AT UDAI NATURE VALLEY</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl text-[#FFFDF7] font-medium">
            Sanctuaries of <span className="font-accent italic text-[#E5C158]">rest</span>.
          </h2>
          <p className="text-xs sm:text-sm text-white/80 font-light max-w-xl mx-auto">
            Thoughtfully designed accommodations connecting you directly with the quiet Aravalli hills, green garden lawns, and warm Mewari architecture.
          </p>
        </div>

        {/* Accommodations Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {ROOMS_DATA.map((room) => (
            <div
              key={room.id}
              className="bg-[#050E0B] rounded-t-[100px] rounded-b-2xl overflow-hidden border-2 border-[#E5C158]/35 shadow-2xl hover:border-[#E5C158] transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Arched Image */}
                <div className="relative h-60 sm:h-64 overflow-hidden rounded-t-[96px] p-2 bg-black">
                  <img
                    src={room.image}
                    alt={room.name}
                    className="w-full h-full object-cover rounded-t-[90px] group-hover:scale-105 transition-transform duration-700 opacity-90 group-hover:opacity-100"
                  />
                  <div className="absolute top-5 left-5 bg-[#050E0B]/90 text-[#E5C158] border border-[#E5C158]/40 text-[9px] uppercase font-semibold tracking-widest px-3 py-1 rounded-full backdrop-blur-md">
                    {room.idealFor}
                  </div>
                </div>

                {/* Content */}
                <div className="p-5 sm:p-6 space-y-3 sm:space-y-4">
                  <h3 className="font-serif text-xl sm:text-2xl text-white font-semibold group-hover:text-[#E5C158] transition-colors">
                    {room.name}
                  </h3>

                  <p className="text-xs text-[#E5C158]/90 leading-relaxed font-light italic">
                    "{room.tagline}"
                  </p>

                  <p className="text-xs text-white/70 leading-relaxed font-light line-clamp-3">
                    {room.description}
                  </p>

                  {/* Highlights */}
                  <div className="space-y-1.5 pt-3 border-t border-white/10">
                    {room.features.slice(0, 3).map((feat, idx) => (
                      <div key={idx} className="flex items-center space-x-2 text-[11px] text-white/80">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#E5C158] shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card CTA */}
              <div className="p-5 sm:p-6 pt-0">
                <button
                  onClick={() => onOpenBooking(room.id)}
                  className="w-full bg-[#D95D39] hover:bg-[#c04d2c] text-white py-3.5 rounded-full text-xs font-semibold tracking-wider uppercase transition-all shadow-xl flex items-center justify-center space-x-2 border border-[#E5C158]/30 active:scale-95"
                >
                  <Calendar className="w-4 h-4 text-[#FFFDF7]" />
                  <span>CHECK AVAILABILITY & ENQUIRE</span>
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
