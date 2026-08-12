import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowRight, Calendar, HelpCircle } from 'lucide-react';
import { ROOMS_DATA } from '../data/resortData';

export default function StayPage({ onOpenBooking }) {
  return (
    <div className="pt-28 pb-24 bg-[#F7F3EA] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Page Hero Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-xs uppercase tracking-[0.3em] text-[#B65F40] font-semibold block">
            ACCOMMODATION & SANCTUARIES
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl text-[#173C32] font-medium leading-tight">
            Stay at Udai Nature Valley
          </h1>
          <p className="text-sm sm:text-base text-[#24241F]/80 font-light leading-relaxed">
            Thoughtfully designed accommodations connecting you directly with the quiet Aravalli hills, green garden lawns, and warm Mewari architecture.
          </p>
        </div>

        {/* Room List Detailed Cards */}
        <div className="space-y-16">
          {ROOMS_DATA.map((room, idx) => (
            <div
              key={room.id}
              className={`bg-white rounded-3xl overflow-hidden border border-[#E9DFD0] shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center ${
                idx % 2 === 1 ? 'lg:flex-row-reverse' : ''
              }`}
            >
              {/* Image Side */}
              <div className="lg:col-span-6 relative h-80 sm:h-96 lg:h-full min-h-[380px] overflow-hidden">
                <img
                  src={room.image}
                  alt={room.name}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-4 left-4 bg-[#173C32]/90 text-white text-[10px] uppercase font-semibold tracking-widest px-3.5 py-1.5 rounded-full backdrop-blur-md">
                  {room.idealFor}
                </div>
              </div>

              {/* Detail Content Side */}
              <div className="lg:col-span-6 p-8 sm:p-12 space-y-6">
                <div>
                  <span className="text-[10px] uppercase tracking-widest text-[#B79A62] font-semibold block">
                    ROOM CATEGORY 0{idx + 1}
                  </span>
                  <h2 className="font-serif text-3xl sm:text-4xl text-[#173C32] font-medium mt-1">
                    {room.name}
                  </h2>
                  <p className="text-xs sm:text-sm text-[#B65F40] italic font-serif mt-1">
                    "{room.tagline}"
                  </p>
                </div>

                <p className="text-xs sm:text-sm text-[#24241F]/80 leading-relaxed font-light">
                  {room.description}
                </p>

                {/* Verified Amenities */}
                <div className="space-y-3 pt-4 border-t border-[#E9DFD0]">
                  <h4 className="text-xs uppercase font-semibold tracking-wider text-[#173C32]">
                    Verified Room Features:
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#24241F]/80">
                    {room.amenities.map((item, i) => (
                      <div key={i} className="flex items-center space-x-2">
                        <CheckCircle2 className="w-4 h-4 text-[#173C32] shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="pt-4 flex flex-col sm:flex-row gap-4">
                  <Link
                    to={`/stay/${room.slug}`}
                    className="border border-[#173C32] text-[#173C32] hover:bg-[#173C32] hover:text-white px-6 py-3 rounded-full text-xs font-semibold tracking-wider uppercase transition-colors text-center"
                  >
                    ROOM DETAILS
                  </Link>

                  <button
                    onClick={onOpenBooking}
                    className="bg-[#173C32] hover:bg-[#0B2922] text-[#F7F3EA] px-8 py-3 rounded-full text-xs font-semibold tracking-wider uppercase transition-all shadow-md flex items-center justify-center space-x-2"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>CHECK AVAILABILITY</span>
                  </button>
                </div>

              </div>
            </div>
          ))}
        </div>

        {/* FAQ Teaser */}
        <div className="bg-[#E9DFD0]/40 rounded-3xl p-8 text-center space-y-4 border border-[#B79A62]/30 max-w-3xl mx-auto">
          <HelpCircle className="w-8 h-8 text-[#B65F40] mx-auto" />
          <h3 className="font-serif text-2xl text-[#173C32] font-semibold">
            Have questions about your stay?
          </h3>
          <p className="text-xs text-[#24241F]/80 font-light">
            Check our comprehensive FAQ or contact our front desk for check-in procedures, travel assistance, or customized stay plans.
          </p>
          <div>
            <Link
              to="/faq"
              className="inline-flex items-center space-x-2 text-xs font-semibold tracking-widest uppercase text-[#173C32] hover:text-[#B65F40] underline"
            >
              <span>VIEW STAY FAQs</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}
