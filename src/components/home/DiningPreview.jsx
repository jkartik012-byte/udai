import React from 'react';
import { Utensils, Moon, Coffee, Calendar } from 'lucide-react';
import { DINING_DATA } from '../../data/resortData';

export default function DiningPreview({ onOpenBooking }) {
  return (
    <section id="dining" className="py-16 sm:py-24 bg-[#F7F3EA] scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          
          {/* Images */}
          <div className="lg:col-span-6 space-y-4 sm:space-y-6">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white">
              <img
                src={DINING_DATA.indoorImage}
                alt="Indoor Dining Restaurant at Udai Nature Valley Resort"
                className="w-full h-[260px] sm:h-[380px] object-cover hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute bottom-3 left-3 bg-[#173C32]/90 text-white text-[9px] uppercase font-semibold tracking-widest px-3 py-1 rounded-full backdrop-blur-md">
                Indoor Restaurant & Wicker Chairs
              </div>
            </div>

            <div className="relative rounded-2xl overflow-hidden shadow-xl border-4 border-white hidden sm:block">
              <img
                src={DINING_DATA.outdoorImage}
                alt="Night Lawn Outdoor Dining"
                className="w-full h-52 object-cover hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute bottom-3 left-3 bg-[#0B2922]/90 text-white text-[9px] uppercase font-semibold tracking-widest px-3 py-1 rounded-full backdrop-blur-md">
                Outdoor Garden Lawn Dinner
              </div>
            </div>
          </div>

          {/* Text Content */}
          <div className="lg:col-span-6 space-y-5 sm:space-y-6">
            
            <div className="inline-flex items-center space-x-2 text-[10px] sm:text-xs uppercase tracking-[0.25em] text-[#B65F40] font-semibold">
              <Utensils className="w-4 h-4 text-[#B65F40]" />
              <span>DINING AT UDAI NATURE VALLEY</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-5xl font-medium text-[#173C32] leading-tight">
              Good food.<br />No rush.
            </h2>

            <p className="text-xs sm:text-base text-[#24241F]/80 leading-relaxed font-light">
              Dining at <strong>Udai Nature Valley Resort</strong> is meant to be relaxed, wholesome, and enjoyable. Guests can choose between our air-conditioned indoor dining restaurant featuring traditional marble flooring and woven cane chairs, or open-air dinner setups on the green lawn under evening stars.
            </p>

            {/* Highlights */}
            <div className="space-y-3 pt-3 border-t border-[#E9DFD0]">
              {DINING_DATA.highlights.map((h, i) => (
                <div key={i} className="flex items-start space-x-3">
                  <div className="w-7 h-7 rounded-full bg-[#173C32]/10 text-[#173C32] flex items-center justify-center shrink-0 mt-0.5">
                    {i === 0 ? <Coffee className="w-3.5 h-3.5" /> : i === 1 ? <Moon className="w-3.5 h-3.5" /> : <Utensils className="w-3.5 h-3.5" />}
                  </div>
                  <div>
                    <h3 className="font-serif text-base sm:text-lg font-semibold text-[#173C32]">{h.title}</h3>
                    <p className="text-xs text-[#24241F]/70 font-light">{h.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Action CTA */}
            <div className="pt-2">
              <button
                onClick={onOpenBooking}
                className="w-full sm:w-auto bg-[#173C32] hover:bg-[#0B2922] text-[#F7F3EA] px-8 py-3.5 rounded-full text-xs font-semibold tracking-wider uppercase transition-all shadow-md inline-flex items-center justify-center space-x-2 active:scale-95"
              >
                <Calendar className="w-4 h-4" />
                <span>ENQUIRE DINING & STAY</span>
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
