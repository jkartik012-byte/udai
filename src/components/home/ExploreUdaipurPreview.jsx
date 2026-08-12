import React from 'react';
import { MapPin, ArrowRight, Compass } from 'lucide-react';
import { UDAIPUR_ATTRACTIONS, RESORT_INFO } from '../../data/resortData';

export default function ExploreUdaipurPreview({ onOpenBooking }) {
  return (
    <section id="udaipur" className="py-16 sm:py-24 bg-[#F7F3EA] overflow-hidden scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14 space-y-2 sm:space-y-3">
          <span className="text-[10px] sm:text-xs uppercase tracking-[0.25em] text-[#B65F40] font-semibold block">
            BEYOND THE RESORT
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl text-[#173C32] font-medium">
            Udaipur is waiting.
          </h2>
          <p className="text-xs sm:text-sm text-[#24241F]/80 font-light">
            Stay in nature while exploring Udaipur's iconic lakes, City Palace, and heritage marketplaces.
          </p>
        </div>

        {/* Touch Scrollable Horizontal Slider / Responsive Grid */}
        <div className="flex sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 overflow-x-auto pb-4 sm:pb-0 snap-x snap-mandatory scrollbar-none -mx-4 px-4 sm:mx-0 sm:px-0">
          {UDAIPUR_ATTRACTIONS.map((place, idx) => (
            <div
              key={idx}
              className="min-w-[260px] sm:min-w-0 snap-center bg-white rounded-2xl overflow-hidden border border-[#E9DFD0] shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="relative h-44 overflow-hidden">
                  <img
                    src={place.image}
                    alt={place.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute top-3 left-3 bg-[#173C32]/90 text-white text-[9px] uppercase font-semibold tracking-widest px-2.5 py-1 rounded-full backdrop-blur-md">
                    {place.category}
                  </div>
                </div>

                <div className="p-4 sm:p-5 space-y-2">
                  <h3 className="font-serif text-lg sm:text-xl text-[#173C32] font-semibold group-hover:text-[#B65F40] transition-colors">
                    {place.name}
                  </h3>
                  <p className="text-xs text-[#24241F]/70 leading-relaxed font-light line-clamp-3">
                    {place.desc}
                  </p>
                </div>
              </div>

              <div className="p-4 sm:p-5 pt-0">
                <button
                  onClick={onOpenBooking}
                  className="text-[11px] font-semibold tracking-widest uppercase text-[#173C32] group-hover:text-[#B65F40] flex items-center space-x-1 transition-colors focus:outline-none"
                >
                  <span>PLAN SIGHTSEEING STAY</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
