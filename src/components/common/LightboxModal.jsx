import React, { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

export default function LightboxModal({ images, activeIndex, onClose, onPrev, onNext }) {
  if (activeIndex === null || !images || images.length === 0) return null;

  const currentImage = images[activeIndex];
  const totalCount = images.length;
  const currentFormattedIndex = String(activeIndex + 1).padStart(2, '0');
  const totalFormattedCount = String(totalCount).padStart(2, '0');

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose, onPrev, onNext]);

  return (
    <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex flex-col justify-between p-4 sm:p-8 animate-fade-in">
      
      {/* Top Header Bar */}
      <div className="flex items-center justify-between text-white z-10">
        <div className="flex flex-col">
          <span className="text-xs font-semibold tracking-widest text-[#B79A62] uppercase">
            UDAI NATURE VALLEY RESORT
          </span>
          <span className="text-sm font-serif text-white/90">
            {currentImage.title || 'Property Gallery'}
          </span>
        </div>

        {/* Counter & Close */}
        <div className="flex items-center space-x-6">
          <span className="text-xs font-mono font-medium text-white/70 tracking-widest">
            {currentFormattedIndex} / {totalFormattedCount}
          </span>
          <button
            onClick={onClose}
            className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors focus:outline-none"
            aria-label="Close Lightbox"
          >
            <X className="w-6 h-6" />
          </button>
        </div>
      </div>

      {/* Main Image Display Area */}
      <div className="relative flex-1 flex items-center justify-center my-4 overflow-hidden">
        
        {/* Previous Button */}
        <button
          onClick={onPrev}
          className="absolute left-2 sm:left-4 z-10 w-12 h-12 rounded-full bg-black/50 hover:bg-black/80 text-white border border-white/20 flex items-center justify-center transition-all transform hover:scale-105 focus:outline-none"
          aria-label="Previous Image"
        >
          <ChevronLeft className="w-7 h-7" />
        </button>

        {/* Image */}
        <img
          src={currentImage.image}
          alt={currentImage.title || 'Resort Photo'}
          className="max-h-[80vh] max-w-full object-contain rounded-lg shadow-2xl transition-all duration-300"
        />

        {/* Next Button */}
        <button
          onClick={onNext}
          className="absolute right-2 sm:right-4 z-10 w-12 h-12 rounded-full bg-black/50 hover:bg-black/80 text-white border border-white/20 flex items-center justify-center transition-all transform hover:scale-105 focus:outline-none"
          aria-label="Next Image"
        >
          <ChevronRight className="w-7 h-7" />
        </button>
      </div>

      {/* Footer Caption */}
      <div className="text-center text-xs text-white/60 tracking-wider font-light z-10">
        Use arrow keys on keyboard or controls to navigate
      </div>

    </div>
  );
}
