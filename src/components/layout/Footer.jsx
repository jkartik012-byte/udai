import React from 'react';
import { MapPin, Phone, Mail, ArrowUpRight, MessageCircle } from 'lucide-react';
import { RESORT_INFO } from '../../data/resortData';

const InstagramIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>
);

export default function Footer({ onOpenBooking }) {
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#121E1A] text-[#FDFBF7] pt-16 sm:pt-20 pb-12 border-t border-[#C5A059]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Statement Banner */}
        <div className="pb-12 sm:pb-16 border-b border-white/10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="text-[10px] sm:text-xs uppercase tracking-[0.25em] text-[#C5A059] font-semibold">
              UDAIPUR · RAJASTHAN
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-normal mt-2 text-white leading-tight">
              Udai Nature Valley Resort
            </h2>
            <p className="font-accent text-xl sm:text-3xl text-[#C5A059] italic mt-1 font-normal">
              Come for Udaipur. Stay for the quiet.
            </p>
          </div>

          <div>
            <button
              onClick={onOpenBooking}
              className="w-full sm:w-auto inline-flex items-center justify-center space-x-3 bg-[#C86446] hover:bg-[#b05337] text-white px-8 py-4 rounded-full text-xs font-semibold tracking-widest uppercase transition-all shadow-lg active:scale-95"
            >
              <span>BOOK YOUR STAY</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Links Grid */}
        <div className="py-12 sm:py-16 grid grid-cols-2 md:grid-cols-2 lg:grid-cols-5 gap-8 sm:gap-10">
          
          {/* Brand Info */}
          <div className="col-span-2 lg:col-span-2 space-y-3 sm:space-y-4 pr-0 lg:pr-8">
            <h3 className="font-serif text-2xl text-white">Udai Nature Valley Resort</h3>
            <p className="text-xs text-white/70 leading-relaxed font-light">
              A nature-led boutique retreat nestled amidst the green Aravalli range in Udaipur, Rajasthan. Offering peaceful accommodations, garden lawn dining, and authentic hospitality.
            </p>
            <div className="pt-2 flex items-center space-x-3">
              <a
                href={RESORT_INFO.whatsappPlaceholder}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-[#25D366] transition-colors"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
              <a
                href="#instagram"
                onClick={(e) => e.preventDefault()}
                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-[#C86446] transition-colors"
                aria-label="Instagram"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* STAY */}
          <div className="space-y-2.5">
            <h4 className="text-[10px] uppercase tracking-widest text-[#C5A059] font-semibold">STAY</h4>
            <ul className="space-y-2 text-xs text-white/70">
              <li>
                <button onClick={() => scrollToSection('stay')} className="hover:text-white transition-colors text-left">
                  Accommodations
                </button>
              </li>
              <li>
                <button onClick={onOpenBooking} className="hover:text-white transition-colors text-left">
                  Check Availability
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('enquiry')} className="hover:text-white transition-colors text-left">
                  Reservation Enquiry
                </button>
              </li>
            </ul>
          </div>

          {/* DISCOVER */}
          <div className="space-y-2.5">
            <h4 className="text-[10px] uppercase tracking-widest text-[#C5A059] font-semibold">DISCOVER</h4>
            <ul className="space-y-2 text-xs text-white/70">
              <li>
                <button onClick={() => scrollToSection('experiences')} className="hover:text-white transition-colors text-left">
                  Resort Experiences
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('dining')} className="hover:text-white transition-colors text-left">
                  Dining & Cuisine
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('gallery')} className="hover:text-white transition-colors text-left">
                  Property Gallery
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('udaipur')} className="hover:text-white transition-colors text-left">
                  Explore Udaipur
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('reviews')} className="hover:text-white transition-colors text-left">
                  Guest Reviews
                </button>
              </li>
            </ul>
          </div>

          {/* GET IN TOUCH */}
          <div className="col-span-2 sm:col-span-1 space-y-2.5">
            <h4 className="text-[10px] uppercase tracking-widest text-[#C5A059] font-semibold">GET IN TOUCH</h4>
            <div className="space-y-2 text-xs text-white/70">
              <p className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 text-[#C5A059] shrink-0 mt-0.5" />
                <span>Udaipur, Rajasthan, India</span>
              </p>
              <p className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-[#C5A059] shrink-0" />
                <span>{RESORT_INFO.phonePlaceholder}</span>
              </p>
              <p className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-[#C5A059] shrink-0" />
                <span>{RESORT_INFO.emailPlaceholder}</span>
              </p>
            </div>
          </div>

        </div>

        {/* Legal & Copyright */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-[11px] text-white/50 space-y-3 sm:space-y-0">
          <p>© {new Date().getFullYear()} Udai Nature Valley Resort. All rights reserved.</p>
          <div className="flex space-x-4">
            <button onClick={() => scrollToSection('map')} className="hover:text-white transition-colors">
              Location
            </button>
            <button onClick={() => scrollToSection('enquiry')} className="hover:text-white transition-colors">
              Contact & Enquire
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
