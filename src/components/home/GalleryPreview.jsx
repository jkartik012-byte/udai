import React, { useState } from 'react';
import { Maximize2, Camera } from 'lucide-react';
import { GALLERY_ITEMS } from '../../data/resortData';

export default function GalleryPreview({ onOpenLightbox }) {
  const [filter, setFilter] = useState('ALL');

  const categories = ['ALL', 'RESORT', 'DINING', 'SURROUNDINGS'];

  const filteredItems = filter === 'ALL'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter((item) => item.category === filter);

  return (
    <section id="gallery" className="py-16 sm:py-24 bg-[#F7F3EA] scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14 space-y-2 sm:space-y-3">
          <span className="text-[10px] sm:text-xs uppercase tracking-[0.25em] text-[#B65F40] font-semibold block">
            THE RESORT IN FRAMES
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl text-[#173C32] font-medium">
            A glimpse of Udai Nature Valley.
          </h2>
          <p className="text-xs sm:text-sm text-[#24241F]/80 font-light">
            Real photography from Udai Nature Valley Resort. Tap any frame to open in full screen.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-8 sm:mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 sm:px-5 sm:py-2.5 rounded-full text-[10px] sm:text-xs font-semibold tracking-widest uppercase transition-all ${
                filter === cat
                  ? 'bg-[#173C32] text-[#F7F3EA] shadow-md'
                  : 'bg-white text-[#24241F] border border-[#E9DFD0] hover:border-[#173C32]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {filteredItems.map((item, index) => (
            <div
              key={item.id}
              onClick={() => onOpenLightbox(index)}
              className="relative h-64 sm:h-80 rounded-2xl overflow-hidden shadow-md cursor-pointer group bg-black"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90 group-hover:opacity-100"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />

              <div className="absolute bottom-4 left-4 right-4 text-white flex items-end justify-between z-10">
                <div>
                  <span className="text-[9px] uppercase tracking-widest text-[#B79A62] font-semibold block">
                    {item.category}
                  </span>
                  <h3 className="font-serif text-lg sm:text-xl font-medium mt-0.5 text-white">
                    {item.title}
                  </h3>
                </div>

                <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/20 group-hover:bg-[#B65F40] text-white flex items-center justify-center transition-colors backdrop-blur-md shrink-0">
                  <Maximize2 className="w-3.5 h-3.5" />
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
