import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Mountain, ShieldCheck, HeartHandshake } from 'lucide-react';

export default function OurStoryPage({ onOpenBooking }) {
  return (
    <div className="pt-28 pb-24 bg-[#F7F3EA] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-xs uppercase tracking-[0.3em] text-[#B65F40] font-semibold block">
            ABOUT THE RESORT
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl text-[#173C32] font-medium">
            Our Story & Philosophy
          </h1>
          <p className="text-sm sm:text-base text-[#24241F]/80 font-serif italic">
            "Nature outside. Stillness within."
          </p>
        </div>

        {/* Narrative & Photography Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-6 space-y-6">
            <h2 className="font-serif text-3xl sm:text-4xl text-[#173C32] font-medium leading-tight">
              A Quiet Oasis Surrounded by Rajasthan's Ancient Hills
            </h2>
            
            <p className="text-xs sm:text-sm text-[#24241F]/80 leading-relaxed font-light">
              <strong>Udai Nature Valley Resort</strong> was conceived as a boutique nature retreat where guests visiting Udaipur can experience both the rich heritage of Rajasthan and the serene stillness of the Aravalli countryside.
            </p>

            <p className="text-xs sm:text-sm text-[#24241F]/80 leading-relaxed font-light">
              Featuring warm yellow Mewari architecture, traditional jharokha-inspired window outlines, and open green lawns, our property offers spacious outdoor and indoor settings for rest, dining, and family gatherings.
            </p>

            <div className="pt-4 grid grid-cols-2 gap-4 border-t border-[#E9DFD0]">
              <div className="space-y-1">
                <span className="font-serif text-3xl text-[#B79A62]">Nature-First</span>
                <p className="text-[11px] text-[#24241F]/70">Green hills and open lawns</p>
              </div>
              <div className="space-y-1">
                <span className="font-serif text-3xl text-[#B79A62]">Warm Mewar</span>
                <p className="text-[11px] text-[#24241F]/70">Authentic hospitality & dining</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 relative">
            <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
              <img
                src="/images/resort-scenic-hills.jpg"
                alt="Udai Nature Valley Resort Property View"
                className="w-full h-[400px] object-cover"
              />
            </div>
          </div>

        </div>

        {/* Property Features Showcase */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-3xl border border-[#E9DFD0] shadow-md space-y-3">
            <Mountain className="w-8 h-8 text-[#173C32]" />
            <h3 className="font-serif text-xl font-semibold text-[#173C32]">The Aravalli Backdrop</h3>
            <p className="text-xs text-[#24241F]/70 leading-relaxed font-light">
              Surrounded by green mountain crests that provide refreshing morning air and sunset views.
            </p>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-[#E9DFD0] shadow-md space-y-3">
            <HeartHandshake className="w-8 h-8 text-[#B65F40]" />
            <h3 className="font-serif text-xl font-semibold text-[#173C32]">Personalized Hospitality</h3>
            <p className="text-xs text-[#24241F]/70 leading-relaxed font-light">
              Our front desk and service staff take personal care to make every stay warm and comfortable.
            </p>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-[#E9DFD0] shadow-md space-y-3">
            <ShieldCheck className="w-8 h-8 text-[#B79A62]" />
            <h3 className="font-serif text-xl font-semibold text-[#173C32]">Peaceful Security</h3>
            <p className="text-xs text-[#24241F]/70 leading-relaxed font-light">
              A private resort environment ideal for quiet couples retreats and family holidays.
            </p>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center pt-8">
          <button
            onClick={onOpenBooking}
            className="bg-[#173C32] hover:bg-[#0B2922] text-[#F7F3EA] px-8 py-4 rounded-full text-xs font-semibold tracking-[0.18em] uppercase transition-all shadow-xl"
          >
            CHECK ROOM AVAILABILITY
          </button>
        </div>

      </div>
    </div>
  );
}
