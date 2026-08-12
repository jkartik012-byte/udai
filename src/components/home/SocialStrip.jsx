import React from 'react';

const InstagramIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>
);

export default function SocialStrip() {
  const images = [
    "/images/resort-scenic-hills.jpg",
    "/images/villa-heritage-yellow.jpg",
    "/images/dining-indoor.jpg",
    "/images/reception-entrance.jpg",
    "/images/resort-lawn-night.jpg"
  ];

  return (
    <section className="py-16 bg-[#E9DFD0]/30 border-t border-[#B79A62]/20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8 text-center space-y-2">
        <span className="text-xs uppercase tracking-[0.25em] text-[#B65F40] font-semibold block">
          INSTAGRAM & MOMENTS
        </span>
        <h2 className="font-serif text-3xl font-medium text-[#173C32]">
          From Udai Nature Valley
        </h2>
      </div>

      {/* Photography Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {images.map((img, idx) => (
          <div key={idx} className="relative h-44 rounded-xl overflow-hidden group shadow-sm bg-black">
            <img
              src={img}
              alt={`Resort moment ${idx + 1}`}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 opacity-90 group-hover:opacity-100"
            />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white">
              <InstagramIcon className="w-6 h-6" />
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 text-center">
        <a
          href="#instagram"
          onClick={(e) => e.preventDefault()}
          className="inline-flex items-center space-x-2 text-xs font-semibold tracking-widest uppercase text-[#173C32] hover:text-[#B65F40] transition-colors"
        >
          <InstagramIcon className="w-4 h-4 text-[#B65F40]" />
          <span>FOLLOW ON INSTAGRAM</span>
        </a>
      </div>
    </section>
  );
}
