import React from 'react';
import { ArrowRight, Mountain, HeartHandshake, Sparkles } from 'lucide-react';

export default function WelcomeStory() {
  const scrollToEnquiry = () => {
    const el = document.getElementById('enquiry');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="story" className="py-16 sm:py-24 bg-[#081C15] text-[#FFFDF7] overflow-hidden scroll-mt-24 border-b border-[#E5C158]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          
          {/* Text Content */}
          <div className="lg:col-span-6 space-y-5 sm:space-y-6">
            
            <div className="inline-flex items-center space-x-2 text-[10px] sm:text-xs uppercase tracking-[0.25em] text-[#E5C158] font-semibold">
              <Sparkles className="w-3.5 h-3.5 text-[#D95D39]" />
              <span>WELCOME TO UDAI NATURE VALLEY</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-5xl font-normal text-[#FFFDF7] leading-[1.15]">
              A <span className="font-accent italic text-[#E5C158]">quieter</span> side of Udaipur awaits.
            </h2>

            <p className="text-xs sm:text-base text-white/80 leading-relaxed font-light">
              Away from crowded city streets, <strong className="text-[#E5C158] font-medium">Udai Nature Valley Resort</strong> offers a tranquil sanctuary framed by the ancient green contours of Rajasthan's Aravalli range. Here, warm yellow Mewar architecture blends harmoniously with sprawling garden lawns and mountain vistas.
            </p>

            <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-light">
              Whether you are sitting on the porch watching the sunrise over green peaks or dining out under gentle night skies, our retreat is designed to slow down time and provide genuine comfort.
            </p>

            {/* Feature Badges */}
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/10">
              <div className="flex items-start space-x-2.5 sm:space-x-3">
                <Mountain className="w-5 h-5 text-[#E5C158] shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-serif text-sm sm:text-base text-white font-semibold">Aravalli Vistas</h3>
                  <p className="text-[10px] sm:text-[11px] text-white/60">Panoramas of green peaks</p>
                </div>
              </div>

              <div className="flex items-start space-x-2.5 sm:space-x-3">
                <HeartHandshake className="w-5 h-5 text-[#D95D39] shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-serif text-sm sm:text-base text-white font-semibold">Mewari Warmth</h3>
                  <p className="text-[10px] sm:text-[11px] text-white/60">Attentive service</p>
                </div>
              </div>
            </div>

            {/* Story CTA Link */}
            <div className="pt-2">
              <button
                onClick={scrollToEnquiry}
                className="inline-flex items-center space-x-2 text-xs font-semibold tracking-[0.2em] uppercase text-[#E5C158] hover:text-[#D95D39] transition-colors group focus:outline-none"
              >
                <span>PLAN YOUR RETREAT</span>
                <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

          </div>

          {/* Arched Architectural Photo Composition */}
          <div className="lg:col-span-6 relative mt-6 lg:mt-0">
            <div className="relative z-10 arch-frame overflow-hidden shadow-2xl border-2 border-[#E5C158]/50 p-2 bg-[#050E0B]">
              <img
                src="/images/villa-heritage-yellow.jpg"
                alt="Udai Nature Valley Yellow Heritage Villa"
                className="w-full h-[300px] sm:h-[460px] object-cover arch-frame"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050E0B] via-transparent to-transparent opacity-60" />
            </div>

            <div className="absolute -bottom-6 -left-4 sm:-left-8 z-20 w-3/5 rounded-2xl overflow-hidden shadow-2xl border-2 border-[#E5C158]/50 hidden sm:block">
              <img
                src="/images/reception-entrance.jpg"
                alt="Warm Illuminated Entrance"
                className="w-full h-44 object-cover"
              />
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
