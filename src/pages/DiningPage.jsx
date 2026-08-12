import React from 'react';
import { Utensils, Moon, Coffee, Calendar, ArrowRight } from 'lucide-react';
import { DINING_DATA } from '../data/resortData';

export default function DiningPage({ onOpenBooking }) {
  return (
    <div className="pt-28 pb-24 bg-[#F7F3EA] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-xs uppercase tracking-[0.3em] text-[#B65F40] font-semibold block">
            CUISINE & AMBIANCE
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl text-[#173C32] font-medium">
            Dining at Udai Nature Valley
          </h1>
          <p className="text-sm sm:text-base text-[#24241F]/80 font-light leading-relaxed">
            {DINING_DATA.description}
          </p>
        </div>

        {/* Indoor Dining Feature Card */}
        <div className="bg-white rounded-3xl overflow-hidden border border-[#E9DFD0] shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 h-80 sm:h-[420px] overflow-hidden">
            <img
              src={DINING_DATA.indoorImage}
              alt="Indoor Restaurant Dining Hall"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="lg:col-span-6 p-8 sm:p-12 space-y-6">
            <span className="text-[10px] uppercase tracking-widest text-[#B79A62] font-semibold block">
              INDOOR RESTAURANT
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#173C32] font-medium">
              Warm Hall & Traditional Rattan Seating
            </h2>
            <p className="text-xs sm:text-sm text-[#24241F]/80 leading-relaxed font-light">
              Our indoor restaurant features traditional brown marble flooring, woven cane wicker chairs, and soft ceiling chandelier illumination. It provides a comfortable, climate-controlled setting for breakfast, lunch, and dinner.
            </p>
            <div className="flex items-center space-x-2 text-xs text-[#173C32] font-semibold">
              <Coffee className="w-4 h-4 text-[#B65F40]" />
              <span>Fresh Breakfast, Lunch & Dinner Service</span>
            </div>
          </div>
        </div>

        {/* Outdoor Lawn Dining Feature Card */}
        <div className="bg-[#0B2922] text-[#F7F3EA] rounded-3xl overflow-hidden border border-[#B79A62]/30 shadow-2xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 p-8 sm:p-12 space-y-6 order-2 lg:order-1">
            <span className="text-[10px] uppercase tracking-widest text-[#B79A62] font-semibold block">
              EVENING AMBIANCE
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-white font-medium">
              Open-Air Garden Lawn Dinner
            </h2>
            <p className="text-xs sm:text-sm text-white/80 leading-relaxed font-light">
              Dine outdoors under warm lights on our sprawling green lawn surrounded by mature trees and mountain silhouettes. A serene dining experience for families and couples alike.
            </p>
            <div className="flex items-center space-x-2 text-xs text-[#B79A62] font-semibold">
              <Moon className="w-4 h-4" />
              <span>Evening Outdoor Lawn Setups</span>
            </div>
          </div>

          <div className="lg:col-span-6 h-80 sm:h-[420px] overflow-hidden order-1 lg:order-2">
            <img
              src={DINING_DATA.outdoorImage}
              alt="Night Lawn Outdoor Dining"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Reservation CTA Box */}
        <div className="bg-[#E9DFD0]/40 rounded-3xl p-8 sm:p-12 text-center space-y-6 border border-[#B79A62]/30 max-w-3xl mx-auto">
          <Utensils className="w-10 h-10 text-[#B65F40] mx-auto" />
          <h3 className="font-serif text-3xl text-[#173C32] font-semibold">
            Reserve Your Stay & Meal Package
          </h3>
          <p className="text-xs sm:text-sm text-[#24241F]/80 font-light max-w-lg mx-auto">
            Enjoy full board or breakfast-inclusive stay options at Udai Nature Valley Resort.
          </p>
          <button
            onClick={onOpenBooking}
            className="bg-[#173C32] hover:bg-[#0B2922] text-[#F7F3EA] px-8 py-4 rounded-full text-xs font-semibold tracking-[0.18em] uppercase transition-all shadow-lg inline-flex items-center space-x-2"
          >
            <Calendar className="w-4 h-4" />
            <span>ENQUIRE DINING & STAY</span>
          </button>
        </div>

      </div>
    </div>
  );
}
