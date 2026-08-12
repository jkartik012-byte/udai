import React from 'react';
import { Maximize2, Sparkles } from 'lucide-react';
import { GALLERY_ITEMS } from '../../data/resortData';

export default function AutoMarqueeGallery({ onOpenLightbox }) {
  const doubleGallery = [...GALLERY_ITEMS, ...GALLERY_ITEMS];

  return (
    <section className="py-16 bg-[#050E0B] border-y border-[#E5C158]/30 overflow-hidden relative">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8 text-center space-y-2">
        <div className="inline-flex items-center space-x-2 text-[10px] uppercase tracking-[0.25em] text-[#E5C158] font-semibold">
          <Sparkles className="w-3.5 h-3.5 text-[#D95D39]" />
          <span>LIVE AUTO-SCROLLING GALLERY</span>
        </div>
        <h2 className="font-serif text-3xl sm:text-5xl text-[#FFFDF7] font-normal">
          The Resort in Continuous Motion
        </h2>
        <p className="text-xs text-white/70 font-light">
          Hover to pause motion • Tap any image frame to expand in full-screen lightbox
        </p>
      </div>

      {/* Infinite Horizontal Marquee Track */}
      <div className="overflow-hidden py-4">
        <div className="animate-marquee flex space-x-6">
          {doubleGallery.map((item, idx) => (
            <div
              key={idx}
              onClick={() => onOpenLightbox(idx % GALLERY_ITEMS.length)}
              className="w-72 sm:w-80 h-72 sm:h-80 shrink-0 relative rounded-t-[100px] rounded-b-2xl overflow-hidden border-2 border-[#E5C158]/40 shadow-2xl cursor-pointer group bg-black"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-90 group-hover:opacity-100"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050E0B] via-transparent to-transparent opacity-70 group-hover:opacity-90 transition-opacity" />

              <div className="absolute bottom-4 left-4 right-4 text-white flex items-end justify-between z-10">
                <div>
                  <span className="text-[9px] uppercase tracking-widest text-[#E5C158] font-semibold block">
                    {item.category}
                  </span>
                  <h3 className="font-serif text-lg text-white font-medium">
                    {item.title}
                  </h3>
                </div>

                <div className="w-8 h-8 rounded-full bg-white/20 group-hover:bg-[#D95D39] text-white flex items-center justify-center transition-colors backdrop-blur-md">
                  <Maximize2 className="w-4 h-4" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

    </section>
  );
}
