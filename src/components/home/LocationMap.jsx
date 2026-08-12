import React from 'react';
import { MapPin, Phone, Mail, Navigation, ExternalLink, MessageCircle } from 'lucide-react';
import { RESORT_INFO } from '../../data/resortData';

export default function LocationMap() {
  return (
    <section id="map" className="py-12 sm:py-24 bg-[#F2E8DC]/60 border-y border-[#C5A059]/30 scroll-mt-16 w-full max-w-full overflow-hidden">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 box-border">
        
        {/* Section Header */}
        <div className="mb-8 sm:mb-12 text-center sm:text-left">
          <span className="text-[10px] sm:text-xs uppercase tracking-[0.2em] text-[#C86446] font-semibold block mb-1">
            FIND US
          </span>
          <h2 className="font-serif text-2xl sm:text-4xl md:text-5xl text-[#0F382C] font-medium leading-tight break-words">
            Find your way to Udai Nature Valley.
          </h2>
        </div>

        {/* Content Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch w-full max-w-full">
          
          {/* Left Column */}
          <div className="lg:col-span-5 bg-[#FDFBF7] rounded-2xl p-4 sm:p-8 border border-[#C5A059]/25 shadow-lg flex flex-col justify-between space-y-6 w-full max-w-full box-border overflow-hidden">
            <div className="space-y-4">
              <div>
                <span className="text-[9px] uppercase tracking-widest text-[#C5A059] font-semibold block">
                  UDAIPUR · RAJASTHAN
                </span>
                <h3 className="font-serif text-xl sm:text-3xl text-[#0F382C] font-medium mt-1 break-words">
                  Udai Nature Valley Resort
                </h3>
                <p className="text-xs text-[#1E2321]/80 font-light mt-1.5 leading-relaxed">
                  Surrounded by quiet green hills and open countryside, located within convenient driving distance from central Udaipur.
                </p>
              </div>

              <div className="space-y-2 text-xs text-[#1E2321]">
                <div className="flex items-start space-x-2.5">
                  <MapPin className="w-4 h-4 text-[#C86446] shrink-0 mt-0.5" />
                  <span className="break-words">{RESORT_INFO.addressPlaceholder}</span>
                </div>
                <div className="flex items-center space-x-2.5">
                  <Phone className="w-4 h-4 text-[#0F382C] shrink-0" />
                  <span className="break-all">{RESORT_INFO.phonePlaceholder}</span>
                </div>
                <div className="flex items-center space-x-2.5">
                  <Mail className="w-4 h-4 text-[#0F382C] shrink-0" />
                  <span className="break-all">{RESORT_INFO.emailPlaceholder}</span>
                </div>
              </div>
            </div>

            {/* Buttons */}
            <div className="space-y-2 pt-3 border-t border-[#F2E8DC]">
              <a
                href="https://maps.google.com/?q=Udaipur+Rajasthan+India"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-[#0F382C] hover:bg-[#121E1A] text-[#FDFBF7] py-3 rounded-full text-xs font-semibold tracking-wider uppercase flex items-center justify-center space-x-2 transition-all shadow-md active:scale-95 box-border"
              >
                <Navigation className="w-4 h-4 text-[#C5A059]" />
                <span>GET DIRECTIONS</span>
              </a>

              <div className="flex flex-col sm:flex-row gap-2">
                <a
                  href={`tel:${RESORT_INFO.phonePlaceholder}`}
                  className="w-full border border-[#0F382C] text-[#0F382C] hover:bg-[#0F382C] hover:text-[#FDFBF7] py-2.5 rounded-full text-[11px] font-semibold tracking-wider uppercase flex items-center justify-center space-x-1.5 transition-all box-border"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>CALL RESORT</span>
                </a>
                <a
                  href={RESORT_INFO.whatsappPlaceholder}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-[#25D366] text-white hover:bg-[#20ba5a] py-2.5 rounded-full text-[11px] font-semibold tracking-wider uppercase flex items-center justify-center space-x-1.5 transition-all shadow-sm box-border"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>WHATSAPP</span>
                </a>
              </div>
            </div>

          </div>

          {/* Right Column: Styled Map */}
          <div className="lg:col-span-7 bg-[#121E1A] rounded-2xl overflow-hidden border border-[#C5A059]/30 min-h-[320px] sm:min-h-[400px] relative shadow-xl flex flex-col justify-between p-4 sm:p-6 w-full max-w-full box-border">
            
            <div className="absolute inset-0 opacity-40 bg-[radial-gradient(#C5A059_1px,transparent_1px)] [background-size:20px_20px]" />
            
            <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
              <span className="bg-[#0F382C]/90 border border-[#C5A059]/40 text-white text-[9px] uppercase tracking-widest font-semibold px-2.5 py-1 rounded-full backdrop-blur-sm">
                ARAVALLI VALLEY MAP
              </span>
              <a
                href="https://maps.google.com/?q=Udaipur+Rajasthan+India"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[11px] text-[#C5A059] hover:text-white flex items-center space-x-1 font-medium transition-colors"
              >
                <span>Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="relative z-10 my-auto text-center space-y-2.5 py-4">
              <div className="w-12 h-12 bg-[#C86446] text-white rounded-full flex items-center justify-center mx-auto shadow-2xl ring-6 ring-[#C86446]/20 animate-bounce">
                <MapPin className="w-6 h-6" />
              </div>
              <div className="bg-[#FDFBF7] text-[#1E2321] max-w-[280px] sm:max-w-sm mx-auto p-3.5 rounded-xl shadow-2xl border border-[#C5A059]/35 box-border">
                <h4 className="font-serif text-base sm:text-lg font-semibold text-[#0F382C] break-words">
                  Udai Nature Valley Resort
                </h4>
                <p className="text-[10px] text-[#1E2321]/80 mt-0.5">
                  Surrounded by mountains & green landscape
                </p>
                <span className="text-[9px] text-[#C86446] font-semibold tracking-wider uppercase block mt-1">
                  Udaipur · Rajasthan
                </span>
              </div>
            </div>

            <div className="relative z-10 flex items-center justify-between text-[10px] text-white/70 pt-2 border-t border-white/10">
              <span>Aravalli Valley Location</span>
              <span>Udaipur, Rajasthan</span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
