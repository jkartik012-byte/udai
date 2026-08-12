import React from 'react';

export default function SignatureGraphic() {
  return (
    <section id="signature" className="py-16 sm:py-24 bg-[#121E1A] text-[#FDFBF7] relative overflow-hidden scroll-mt-20">
      
      {/* Background SVG Contours */}
      <svg
        className="absolute inset-0 w-full h-full opacity-15 stroke-[#C5A059] pointer-events-none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M-200 100 C 300 400, 600 -100, 1400 300" fill="none" strokeWidth="2" />
        <path d="M-100 300 C 400 600, 700 100, 1500 500" fill="none" strokeWidth="1.5" />
        <path d="M-300 500 C 200 100, 800 700, 1600 200" fill="none" strokeWidth="1" />
      </svg>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Text */}
          <div className="lg:col-span-6 space-y-4 sm:space-y-6 text-center lg:text-left">
            <span className="text-[10px] sm:text-xs uppercase tracking-[0.3em] text-[#C5A059] font-semibold block">
              SIGNATURE ARCHITECTURE & NATURE
            </span>

            <h2 className="font-serif text-3xl sm:text-6xl font-normal leading-[1.1] text-white">
              Nature outside.<br />
              <span className="font-accent italic text-[#C5A059]">Stillness</span> within.
            </h2>

            <p className="text-xs sm:text-base text-white/80 leading-relaxed font-light max-w-xl mx-auto lg:mx-0">
              Framed by traditional Mewari architectural lines and surrounded by mountain slopes, <strong>Udai Nature Valley Resort</strong> connects modern boutique living with the timeless quiet of Udaipur's countryside.
            </p>

            <div className="pt-2 flex items-center justify-center lg:justify-start space-x-6">
              <div className="flex flex-col">
                <span className="font-serif text-2xl sm:text-3xl font-light text-[#C5A059]">Aravalli</span>
                <span className="text-[9px] uppercase tracking-widest text-white/60">Valley Setting</span>
              </div>
              <div className="w-[1px] h-8 bg-white/20" />
              <div className="flex flex-col">
                <span className="font-serif text-2xl sm:text-3xl font-light text-[#C5A059]">Mewari</span>
                <span className="text-[9px] uppercase tracking-widest text-white/60">Architecture</span>
              </div>
            </div>

          </div>

          {/* Jharokha Arch Image Frame */}
          <div className="lg:col-span-6 flex justify-center">
            <div className="relative w-full max-w-xs sm:max-w-md aspect-[3/4] p-3 sm:p-4 border border-[#C5A059]/40 rounded-t-full shadow-2xl bg-black/40">
              
              <div className="w-full h-full rounded-t-full overflow-hidden relative shadow-inner">
                <img
                  src="/images/resort-scenic-hills.jpg"
                  alt="Aravalli Hills Landscape View"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#121E1A] via-transparent to-transparent opacity-80" />
                
                <div className="absolute bottom-5 left-4 right-4 text-center">
                  <span className="text-[9px] uppercase tracking-[0.2em] text-[#C5A059] font-semibold block">
                    UDAIPUR · RAJASTHAN
                  </span>
                  <span className="font-serif text-base sm:text-xl text-white font-medium block mt-0.5">
                    Udai Nature Valley Resort
                  </span>
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
