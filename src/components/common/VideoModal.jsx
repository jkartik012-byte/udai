import React from 'react';
import { X, Play } from 'lucide-react';
import { RESORT_INFO } from '../../data/resortData';

export default function VideoModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8 animate-fade-in">
      <div className="bg-[#0B2922] border border-[#B79A62]/30 text-white w-full max-w-4xl rounded-2xl overflow-hidden shadow-2xl relative">
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between">
          <div>
            <span className="text-[10px] uppercase tracking-widest text-[#B79A62] font-semibold">
              RESORT FILM
            </span>
            <h4 className="font-serif text-xl text-white">
              Udai Nature Valley Resort Experience
            </h4>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors focus:outline-none"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Video Player Placeholder Area */}
        <div className="relative aspect-video bg-black flex items-center justify-center overflow-hidden">
          <img
            src="/images/resort-scenic-hills.jpg"
            alt="Resort Film Poster"
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B2922] via-transparent to-transparent" />

          <div className="absolute text-center px-6 max-w-lg space-y-3">
            <div className="w-16 h-16 rounded-full bg-[#B65F40] text-white flex items-center justify-center mx-auto shadow-2xl animate-pulse">
              <Play className="w-8 h-8 fill-current ml-1" />
            </div>
            <h3 className="font-serif text-2xl text-white font-medium">
              Discover Udai Nature Valley
            </h3>
            <p className="text-xs text-white/80 font-light leading-relaxed">
              A visual journey through the Aravalli hills, green lawns, Mewar yellow architecture, and warm dining moments.
            </p>
            <span className="inline-block text-[10px] uppercase tracking-widest text-[#B79A62] border border-[#B79A62]/40 px-3 py-1 rounded-full">
              Full Video Stream Coming Soon
            </span>
          </div>
        </div>

      </div>
    </div>
  );
}
