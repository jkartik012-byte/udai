import React from 'react';
import { Star, Quote, Calendar } from 'lucide-react';
import { GUEST_REVIEWS } from '../data/resortData';

export default function ReviewsPage({ onOpenBooking }) {
  return (
    <div className="pt-28 pb-24 bg-[#F7F3EA] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-xs uppercase tracking-[0.3em] text-[#B65F40] font-semibold block">
            GUEST TESTIMONIALS
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl text-[#173C32] font-medium">
            Guest Stories & Reviews
          </h1>
          <p className="text-sm sm:text-base text-[#24241F]/80 font-light">
            Read authentic feedback from guests who spent time at Udai Nature Valley Resort, Udaipur.
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {GUEST_REVIEWS.map((rev) => (
            <div
              key={rev.id}
              className="bg-white p-8 rounded-3xl border border-[#E9DFD0] shadow-lg flex flex-col justify-between space-y-6 relative"
            >
              <Quote className="w-10 h-10 text-[#B79A62]/20 absolute top-6 right-6" />

              <div className="space-y-4 relative z-10">
                <div className="flex space-x-1 text-[#B79A62]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>

                <blockquote className="font-serif text-lg text-[#173C32] italic font-normal leading-relaxed">
                  "{rev.quote}"
                </blockquote>
              </div>

              <div className="pt-4 border-t border-[#E9DFD0]">
                <h4 className="font-serif text-lg text-[#173C32] font-semibold">{rev.author}</h4>
                <p className="text-xs text-[#24241F]/70">{rev.location}</p>
                <span className="text-[10px] text-[#B65F40] uppercase font-semibold tracking-wider block mt-1">
                  {rev.stayType}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center bg-[#E9DFD0]/40 rounded-3xl p-8 border border-[#B79A62]/30 max-w-2xl mx-auto space-y-4">
          <h3 className="font-serif text-2xl text-[#173C32] font-semibold">
            Ready to create your own Udaipur memories?
          </h3>
          <button
            onClick={onOpenBooking}
            className="bg-[#173C32] hover:bg-[#0B2922] text-[#F7F3EA] px-8 py-3.5 rounded-full text-xs font-semibold tracking-widest uppercase transition-all shadow-lg inline-flex items-center space-x-2"
          >
            <Calendar className="w-4 h-4" />
            <span>PLAN YOUR STAY</span>
          </button>
        </div>

      </div>
    </div>
  );
}
