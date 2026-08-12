import React from 'react';
import { Calendar, Send } from 'lucide-react';

export default function BookingCTA({ onOpenBooking }) {
  const scrollToEnquiry = () => {
    const el = document.getElementById('enquiry');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="cta" className="relative py-16 sm:py-28 overflow-hidden scroll-mt-16 w-full max-w-full">
      {/* Background Image */}
      <img
        src="/images/villa-heritage-yellow.jpg"
        alt="Udai Nature Valley Yellow Villa Lawn"
        className="absolute inset-0 w-full h-full object-cover"
      />
      
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0B2922]/95 via-[#0B2922]/85 to-[#173C32]/90" />

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white space-y-4 sm:space-y-6 box-border">
        <span className="text-[10px] sm:text-xs uppercase tracking-[0.2em] text-[#B79A62] font-semibold block">
          UDAI NATURE VALLEY RESORT · UDAIPUR
        </span>

        <h2 className="font-serif text-2xl sm:text-5xl md:text-6xl font-normal leading-tight text-white drop-shadow-lg break-words max-w-full px-1">
          Your Udaipur escape starts here.
        </h2>

        <p className="text-xs sm:text-base md:text-lg font-light text-white/85 max-w-xl mx-auto leading-relaxed px-2">
          Plan your stay at Udai Nature Valley Resort. Surrounded by green hills, warm architecture, and unhurried hospitality.
        </p>

        <div className="pt-2 sm:pt-6 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6 max-w-sm sm:max-w-none mx-auto">
          <button
            onClick={onOpenBooking}
            className="w-full sm:w-auto bg-[#B65F40] hover:bg-[#a05033] text-white px-6 sm:px-8 py-3.5 sm:py-4 rounded-full text-xs font-semibold tracking-wider uppercase transition-all shadow-xl flex items-center justify-center space-x-2 active:scale-95 box-border"
          >
            <Calendar className="w-4 h-4" />
            <span>CHECK AVAILABILITY</span>
          </button>

          <button
            onClick={scrollToEnquiry}
            className="w-full sm:w-auto border border-white/40 hover:border-white bg-black/30 hover:bg-white/10 text-white px-6 sm:px-8 py-3.5 sm:py-4 rounded-full text-xs font-semibold tracking-wider uppercase transition-all flex items-center justify-center space-x-2 active:scale-95 box-border"
          >
            <Send className="w-4 h-4" />
            <span>ENQUIRE NOW</span>
          </button>
        </div>
      </div>
    </section>
  );
}
