import React from 'react';
import { Sparkles } from 'lucide-react';

export default function NewsTicker() {
  const tickerItems = [
    "UDAI NATURE VALLEY RESORT, UDAIPUR",
    "SPECIAL ARAVALLI NATURE RETREAT OFFERS",
    "ARAVALLI HILL VIEW SUITES & HERITAGE VILLAS AVAILABLE",
    "DIRECT WHATSAPP RESERVATIONS DESK OPEN",
    "AUTHENTIC MEWARI & RAJASTHANI LAWN DINING",
    "PEACEFUL NATURE RETREAT SURROUNDED BY GREEN PEAKS"
  ];

  return (
    <div className="bg-[#050E0B] text-[#E5C158] border-b border-[#E5C158]/30 py-2 overflow-hidden text-[10px] uppercase font-bold tracking-[0.2em] relative z-50">
      <div className="animate-marquee flex whitespace-nowrap space-x-8">
        {[...tickerItems, ...tickerItems].map((item, index) => (
          <div key={index} className="flex items-center space-x-3 shrink-0">
            <Sparkles className="w-3 h-3 text-[#D95D39]" />
            <span className="text-[#FFFDF7]">{item}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
