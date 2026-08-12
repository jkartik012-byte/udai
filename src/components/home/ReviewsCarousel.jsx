import React, { useState } from 'react';
import { Quote, ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { GUEST_REVIEWS } from '../../data/resortData';

export default function ReviewsCarousel({ onOpenBooking }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const review = GUEST_REVIEWS[currentIndex];

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? GUEST_REVIEWS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % GUEST_REVIEWS.length);
  };

  return (
    <section id="reviews" className="py-16 sm:py-24 bg-[#E9DFD0]/40 border-y border-[#B79A62]/20 scroll-mt-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12 space-y-2">
          <span className="text-[10px] sm:text-xs uppercase tracking-[0.25em] text-[#B65F40] font-semibold block">
            GUEST STORIES
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#173C32] font-medium">
            Memories they took home.
          </h2>
        </div>

        {/* Card */}
        <div className="bg-[#F7F3EA] rounded-3xl p-6 sm:p-12 border border-[#B79A62]/30 shadow-xl relative overflow-hidden">
          
          <Quote className="w-12 h-12 sm:w-16 sm:h-16 text-[#B79A62]/20 absolute top-6 left-6 -z-0" />

          <div className="relative z-10 space-y-4 sm:space-y-6">
            
            {/* Stars */}
            <div className="flex space-x-1 text-[#B79A62]">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-current" />
              ))}
            </div>

            {/* Quote Body */}
            <blockquote className="font-serif text-lg sm:text-2xl text-[#173C32] leading-relaxed italic font-normal">
              "{review.quote}"
            </blockquote>

            {/* Author */}
            <div className="pt-4 border-t border-[#E9DFD0] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <h3 className="font-serif text-lg sm:text-xl text-[#173C32] font-semibold">
                  {review.author}
                </h3>
                <p className="text-xs text-[#24241F]/70 font-light mt-0.5">
                  {review.location} · <span className="text-[#B65F40] font-medium">{review.stayType}</span>
                </p>
              </div>

              {/* Controls */}
              <div className="flex items-center space-x-3 self-end sm:self-auto">
                <button
                  onClick={handlePrev}
                  className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-[#173C32]/30 hover:bg-[#173C32] hover:text-[#F7F3EA] text-[#173C32] flex items-center justify-center transition-colors"
                  aria-label="Previous Review"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <span className="text-xs font-mono text-[#24241F]/60">
                  0{currentIndex + 1} / 0{GUEST_REVIEWS.length}
                </span>
                <button
                  onClick={handleNext}
                  className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-[#173C32]/30 hover:bg-[#173C32] hover:text-[#F7F3EA] text-[#173C32] flex items-center justify-center transition-colors"
                  aria-label="Next Review"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
