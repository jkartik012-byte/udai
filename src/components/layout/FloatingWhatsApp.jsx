import React, { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { RESORT_INFO } from '../../data/resortData';

export default function FloatingWhatsApp() {
  const [hovered, setHovered] = useState(false);

  return (
    <div className="fixed bottom-20 sm:bottom-8 right-6 z-40 flex items-center">
      {/* Hover Tooltip */}
      {hovered && (
        <div className="mr-3 bg-[#0B2922] text-[#F7F3EA] text-xs font-semibold px-3 py-1.5 rounded-md shadow-lg border border-[#B79A62]/30 animate-fade-in whitespace-nowrap">
          Chat with us on WhatsApp
        </div>
      )}

      <a
        href={RESORT_INFO.whatsappPlaceholder}
        target="_blank"
        rel="noopener noreferrer"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        aria-label="Chat on WhatsApp with Udai Nature Valley Resort"
        className="w-14 h-14 bg-[#25D366] hover:bg-[#20ba5a] text-white rounded-full flex items-center justify-center shadow-xl transition-all duration-300 transform hover:scale-110 active:scale-95 group focus:outline-none focus:ring-4 focus:ring-[#25D366]/40"
      >
        <MessageCircle className="w-7 h-7 fill-current group-hover:rotate-12 transition-transform" />
      </a>
    </div>
  );
}
