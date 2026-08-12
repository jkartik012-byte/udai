import React, { useState } from 'react';
import { Maximize2, Camera } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/resortData';

export default function GalleryPage({ onOpenLightbox }) {
  const [filter, setFilter] = useState('ALL');

  const categories = ['ALL', 'RESORT', 'DINING', 'SURROUNDINGS'];

  const filteredItems = filter === 'ALL'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter((item) => item.category === filter);

  return (
    <div className="pt-28 pb-24 bg-[#F7F3EA] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-xs uppercase tracking-[0.3em] text-[#B65F40] font-semibold block">
            THE RESORT IN FRAMES
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl text-[#173C32] font-medium">
            Property Gallery
          </h1>
          <p className="text-sm sm:text-base text-[#24241F]/80 font-light">
            Real moments from Udai Nature Valley Resort, Udaipur. Click any frame to inspect in full screen.
          </p>
        </div>

        {/* Category Filter Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-5 py-2.5 rounded-full text-xs font-semibold tracking-widest uppercase transition-all ${
                filter === cat
                  ? 'bg-[#173C32] text-[#F7F3EA] shadow-md'
                  : 'bg-white text-[#24241F] border border-[#E9DFD0] hover:border-[#173C32]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Gallery Image Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, idx) => (
            <div
              key={item.id}
              onClick={() => onOpenLightbox(idx)}
              className="relative h-72 sm:h-80 rounded-2xl overflow-hidden shadow-lg cursor-pointer group bg-black"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90 group-hover:opacity-100"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />

              <div className="absolute bottom-5 left-5 right-5 text-white flex items-end justify-between">
                <div>
                  <span className="text-[9px] uppercase tracking-widest text-[#B79A62] font-semibold block">
                    {item.category}
                  </span>
                  <h3 className="font-serif text-xl text-white font-medium">
                    {item.title}
                  </h3>
                </div>

                <div className="w-9 h-9 rounded-full bg-white/20 group-hover:bg-[#B65F40] text-white flex items-center justify-center transition-colors backdrop-blur-md shrink-0">
                  <Maximize2 className="w-4 h-4" />
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
