import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Compass, ArrowRight, MessageCircle, Calendar } from 'lucide-react';
import { UDAIPUR_ATTRACTIONS, RESORT_INFO } from '../data/resortData';

export default function UdaipurPage({ onOpenBooking }) {
  return (
    <div className="pt-28 pb-24 bg-[#F7F3EA] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-xs uppercase tracking-[0.3em] text-[#B65F40] font-semibold block">
            DESTINATION GUIDE
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl text-[#173C32] font-medium">
            Beyond Udai Nature Valley
          </h1>
          <p className="text-sm sm:text-base text-[#24241F]/80 font-light leading-relaxed">
            Udaipur, the City of Lakes, offers legendary palaces, serene waters, and vibrant Mewari markets. Stay in nature and explore the heritage of Rajasthan.
          </p>
        </div>

        {/* Attractions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {UDAIPUR_ATTRACTIONS.map((place, idx) => (
            <div
              key={idx}
              className="bg-white rounded-3xl overflow-hidden border border-[#E9DFD0] shadow-xl flex flex-col sm:flex-row group"
            >
              <div className="sm:w-1/2 relative h-56 sm:h-auto overflow-hidden">
                <img
                  src={place.image}
                  alt={place.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-3 left-3 bg-[#173C32]/90 text-white text-[9px] uppercase font-semibold tracking-widest px-2.5 py-1 rounded-full backdrop-blur-md">
                  {place.category}
                </div>
              </div>

              <div className="sm:w-1/2 p-6 sm:p-8 flex flex-col justify-between space-y-4">
                <div>
                  <h3 className="font-serif text-2xl text-[#173C32] font-semibold group-hover:text-[#B65F40] transition-colors">
                    {place.name}
                  </h3>
                  <p className="text-xs text-[#24241F]/80 leading-relaxed font-light mt-2">
                    {place.desc}
                  </p>
                </div>

                <div className="pt-2 flex items-center space-x-1 text-xs text-[#B65F40] font-medium">
                  <MapPin className="w-4 h-4" />
                  <span>Udaipur Sightseeing Highlight</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Action Banner */}
        <div className="bg-[#E9DFD0]/50 border border-[#B79A62]/30 rounded-3xl p-8 sm:p-12 text-center space-y-6 max-w-3xl mx-auto">
          <Compass className="w-10 h-10 text-[#173C32] mx-auto" />
          <h3 className="font-serif text-3xl text-[#173C32] font-semibold">
            Ask Us for Local Recommendations
          </h3>
          <p className="text-xs sm:text-sm text-[#24241F]/80 font-light max-w-md mx-auto">
            Our front desk is happy to help guests arrange local taxi transfers, recommended sight routes, and dinner spots in Udaipur.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={RESORT_INFO.whatsappPlaceholder}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto bg-[#25D366] text-white px-6 py-3 rounded-full text-xs font-semibold tracking-wider uppercase flex items-center justify-center space-x-2 shadow-md"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Ask Front Desk on WhatsApp</span>
            </a>

            <button
              onClick={onOpenBooking}
              className="w-full sm:w-auto bg-[#173C32] text-[#F7F3EA] px-6 py-3 rounded-full text-xs font-semibold tracking-wider uppercase flex items-center justify-center space-x-2 shadow-md"
            >
              <Calendar className="w-4 h-4" />
              <span>PLAN YOUR STAY</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
