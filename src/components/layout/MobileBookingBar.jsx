import React from 'react';
import { Calendar } from 'lucide-react';

export default function MobileBookingBar({ onOpenBooking }) {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-30 bg-[#F7F3EA]/95 backdrop-blur-md border-t border-[#B79A62]/30 px-4 py-3 sm:hidden shadow-2xl flex items-center justify-between">
      <div className="flex flex-col">
        <span className="text-[10px] font-semibold tracking-wider text-[#B65F40] uppercase">
          Udai Nature Valley
        </span>
        <span className="text-xs font-serif font-semibold text-[#173C32]">
          Aravalli Retreat
        </span>
      </div>

      <button
        onClick={onOpenBooking}
        className="bg-[#173C32] hover:bg-[#0B2922] text-[#F7F3EA] px-5 py-2.5 rounded-full text-xs font-semibold tracking-wider uppercase flex items-center space-x-2 shadow-md"
      >
        <Calendar className="w-3.5 h-3.5" />
        <span>CHECK AVAILABILITY</span>
      </button>
    </div>
  );
}
