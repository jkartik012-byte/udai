import React, { useState, useEffect } from 'react';
import { Play, ArrowRight, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { HERO_SLIDES } from '../../data/resortData';

export default function CinematicHero({ onOpenBooking, onOpenVideo }) {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const scrollToStory = () => {
    const el = document.getElementById('story');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="relative min-h-[92vh] sm:min-h-screen flex items-center justify-center overflow-hidden pt-16 sm:pt-20 w-full max-w-full">
      
      {/* Background Image Carousel */}
      {HERO_SLIDES.map((item, index) => (
        <div
          key={item.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
          }`}
        >
          <img
            src={item.image}
            alt={item.title}
            className="w-full h-full object-cover animate-slow-zoom"
          />
          {/* Dual Vignette Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/55 to-black/75" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#121E1A] via-transparent to-black/60" />
        </div>
      ))}

      {/* Hero Content Layer */}
      <div className="relative z-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white space-y-4 sm:space-y-6 py-8 sm:py-12 box-border">
        
        {/* Location Badge */}
        <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md px-3.5 py-1 rounded-full border border-[#C5A059]/40 text-[9px] sm:text-[11px] font-semibold tracking-widest uppercase text-[#C5A059]">
          <Sparkles className="w-3 h-3 text-[#C5A059]" />
          <span>UDAIPUR · RAJASTHAN</span>
        </div>

        {/* Brand Name Title */}
        <h2 className="text-[11px] sm:text-base font-sans font-semibold tracking-[0.25em] uppercase text-white/90 break-words px-1">
          UDAI NATURE VALLEY RESORT
        </h2>

        {/* Headline with Playfair Display & Italic Flourish */}
        <h1 className="font-serif text-3xl sm:text-6xl md:text-7xl font-semibold leading-tight tracking-tight text-white max-w-4xl mx-auto drop-shadow-md break-words px-1">
          Find Your <span className="font-accent italic text-[#C5A059] font-normal">Quiet</span> Among the Aravallis.
        </h1>

        {/* Supporting Line */}
        <p className="text-xs sm:text-base md:text-lg font-light text-white/85 max-w-2xl mx-auto leading-relaxed px-2">
          A peaceful retreat surrounded by nature, warm architecture and the quieter rhythm of Udaipur.
        </p>

        {/* CTA Buttons */}
        <div className="pt-2 sm:pt-6 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6 max-w-xs sm:max-w-none mx-auto">
          <button
            onClick={onOpenBooking}
            className="w-full sm:w-auto bg-[#C86446] hover:bg-[#b05337] text-white px-7 sm:px-8 py-3.5 sm:py-4 rounded-full text-xs font-semibold tracking-wider uppercase transition-all shadow-xl active:scale-95 box-border"
          >
            CHECK AVAILABILITY
          </button>

          <button
            onClick={scrollToStory}
            className="w-full sm:w-auto border border-white/40 hover:border-white bg-black/30 hover:bg-white/10 text-white px-7 sm:px-8 py-3.5 sm:py-4 rounded-full text-xs font-semibold tracking-wider uppercase transition-all flex items-center justify-center space-x-2 active:scale-95 box-border"
          >
            <span>EXPLORE THE RESORT</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Play Film Button */}
        <div className="pt-4 sm:pt-6 pb-4">
          <button
            onClick={onOpenVideo}
            className="inline-flex items-center space-x-2.5 text-xs tracking-widest text-white/90 hover:text-white group focus:outline-none"
          >
            <span className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white/20 group-hover:bg-[#C86446] flex items-center justify-center transition-colors shadow-lg border border-white/30">
              <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
            </span>
            <span className="uppercase font-semibold tracking-wider text-[10px] sm:text-xs">PLAY RESORT FILM</span>
          </button>
        </div>

      </div>

      {/* Slide Indicators */}
      <div className="absolute bottom-4 sm:bottom-10 left-0 right-0 z-20 flex items-center justify-between px-4 sm:px-16 pointer-events-none">
        <div className="flex space-x-1.5 pointer-events-auto">
          {HERO_SLIDES.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentSlide(i)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === currentSlide ? 'w-6 bg-[#C5A059]' : 'w-1.5 bg-white/40'
              }`}
              aria-label={`Slide ${i + 1}`}
            />
          ))}
        </div>

        <div className="flex space-x-1.5 pointer-events-auto">
          <button
            onClick={() => setCurrentSlide((prev) => (prev === 0 ? HERO_SLIDES.length - 1 : prev - 1))}
            className="w-7 h-7 sm:w-9 sm:h-9 rounded-full bg-black/40 hover:bg-black/80 text-white border border-white/20 flex items-center justify-center transition-colors"
            aria-label="Previous Slide"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={() => setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length)}
            className="w-7 h-7 sm:w-9 sm:h-9 rounded-full bg-black/40 hover:bg-black/80 text-white border border-white/20 flex items-center justify-center transition-colors"
            aria-label="Next Slide"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

    </section>
  );
}
