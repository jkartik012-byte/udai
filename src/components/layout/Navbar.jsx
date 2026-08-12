import React, { useState, useEffect } from 'react';
import { Menu, X, Calendar, Phone, MessageCircle, Sparkles } from 'lucide-react';
import { RESORT_INFO } from '../../data/resortData';
import NewsTicker from '../common/NewsTicker';

export default function Navbar({ onOpenBooking }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'THE RESORT', target: 'story' },
    { name: 'STAY', target: 'stay' },
    { name: 'DINING', target: 'dining' },
    { name: 'EXPERIENCES', target: 'experiences' },
    { name: 'GALLERY', target: 'gallery' },
    { name: 'UDAIPUR', target: 'udaipur' },
    { name: 'REVIEWS', target: 'reviews' },
    { name: 'CONTACT', target: 'map' },
  ];

  const scrollToSection = (targetId) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navbarBg = scrolled
    ? 'bg-[#081C15]/95 backdrop-blur-md text-[#FFFDF7] shadow-2xl border-b border-[#E5C158]/35 py-3'
    : 'bg-gradient-to-b from-black/90 via-black/50 to-transparent text-white py-4 sm:py-5';

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      
      {/* Top News Ticker */}
      <NewsTicker />

      {/* Main Navbar Bar */}
      <div className={`transition-all duration-300 ${navbarBg}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          
          {/* Brand Logo */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex flex-col text-left group focus:outline-none"
          >
            <span className="font-serif text-2xl sm:text-3xl font-semibold tracking-tight text-[#FFFDF7] group-hover:text-[#E5C158] transition-colors leading-tight">
              Udai Nature Valley
            </span>
            <span className="text-[9px] sm:text-[10px] tracking-[0.3em] uppercase opacity-90 font-sans font-semibold text-[#E5C158] flex items-center space-x-1">
              <span>RESORT · UDAIPUR</span>
            </span>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-7">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => scrollToSection(link.target)}
                className="text-[11px] font-semibold tracking-[0.2em] transition-all relative py-1 text-white/90 hover:text-[#E5C158] focus:outline-none"
              >
                {link.name}
              </button>
            ))}
          </nav>

          {/* Primary CTA Button */}
          <div className="hidden sm:flex items-center space-x-4">
            <button
              onClick={onOpenBooking}
              className="bg-[#D95D39] hover:bg-[#c04d2c] text-white px-5 py-2.5 rounded-full text-xs font-semibold tracking-[0.15em] transition-all transform hover:-translate-y-0.5 shadow-lg border border-[#E5C158]/30"
            >
              CHECK AVAILABILITY
            </button>
          </div>

          {/* Mobile Hamburger Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Menu"
            className="lg:hidden p-2 rounded-full border border-[#E5C158]/30 bg-black/40 text-[#E5C158] backdrop-blur-md focus:outline-none"
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6 text-white" />
            ) : (
              <Menu className="w-6 h-6 text-[#E5C158]" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Fullscreen Animated Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 top-0 bg-[#050E0B] text-[#FFFDF7] z-50 lg:hidden flex flex-col justify-between px-6 pt-20 pb-8 animate-fade-in overflow-y-auto">
          
          <div className="absolute top-5 right-6">
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="w-10 h-10 rounded-full bg-white/10 text-white flex items-center justify-center border border-white/20"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="space-y-6">
            <div className="text-[10px] uppercase tracking-[0.3em] text-[#E5C158] font-semibold border-b border-white/10 pb-2 flex items-center justify-between">
              <span>UDAI NATURE VALLEY RESORT</span>
              <Sparkles className="w-3.5 h-3.5 text-[#E5C158]" />
            </div>
            
            <div className="flex flex-col space-y-4">
              {navLinks.map((link, idx) => (
                <button
                  key={link.name}
                  onClick={() => scrollToSection(link.target)}
                  className="font-serif text-2xl sm:text-3xl text-left text-white/90 hover:text-[#E5C158] transition-colors py-1 flex items-center justify-between border-b border-white/5"
                >
                  <span>{link.name}</span>
                  <span className="text-xs text-[#E5C158] font-mono">0{idx + 1}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Drawer Actions */}
          <div className="space-y-4 pt-6 border-t border-white/10">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenBooking();
              }}
              className="w-full bg-[#D95D39] hover:bg-[#c04d2c] text-white py-4 rounded-full text-xs font-semibold tracking-[0.2em] uppercase flex items-center justify-center space-x-2 shadow-xl border border-[#E5C158]/40"
            >
              <Calendar className="w-4 h-4" />
              <span>CHECK AVAILABILITY</span>
            </button>

            <div className="grid grid-cols-2 gap-3 pt-2">
              <a
                href={RESORT_INFO.whatsappPlaceholder}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#25D366] text-white py-2.5 rounded-full text-[11px] font-semibold tracking-wider uppercase flex items-center justify-center space-x-1.5"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>WhatsApp</span>
              </a>
              <a
                href={`tel:${RESORT_INFO.phonePlaceholder}`}
                className="border border-white/30 text-white py-2.5 rounded-full text-[11px] font-semibold tracking-wider uppercase flex items-center justify-center space-x-1.5"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Call Resort</span>
              </a>
            </div>
          </div>

        </div>
      )}
    </header>
  );
}
