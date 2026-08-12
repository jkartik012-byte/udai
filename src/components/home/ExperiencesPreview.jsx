import React from 'react';
import { ArrowRight } from 'lucide-react';
import { EXPERIENCES_DATA } from '../../data/resortData';

export default function ExperiencesPreview({ onOpenBooking }) {
  return (
    <section id="experiences" className="py-16 sm:py-24 bg-[#E9DFD0]/30 border-y border-[#B79A62]/20 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 space-y-2 sm:space-y-3">
          <span className="text-[10px] sm:text-xs uppercase tracking-[0.25em] text-[#B65F40] font-semibold block">
            EXPERIENCES
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl text-[#173C32] font-medium">
            More than a stay.
          </h2>
          <p className="text-xs sm:text-sm text-[#24241F]/80 font-light">
            Unwind with morning hill vistas, evening garden lawns, and authentic regional dining.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 lg:gap-12">
          {EXPERIENCES_DATA.map((exp) => (
            <div
              key={exp.id}
              className="bg-[#F7F3EA] rounded-2xl overflow-hidden border border-[#B79A62]/20 shadow-lg flex flex-col sm:flex-row group"
            >
              <div className="sm:w-1/2 relative h-48 sm:h-auto overflow-hidden">
                <img
                  src={exp.image}
                  alt={exp.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>

              <div className="sm:w-1/2 p-6 flex flex-col justify-between space-y-3">
                <div>
                  <span className="font-serif text-3xl sm:text-4xl font-light text-[#B79A62]">
                    {exp.number}
                  </span>
                  <span className="text-[9px] uppercase tracking-widest text-[#B65F40] font-semibold block mt-0.5">
                    {exp.subtitle}
                  </span>
                  <h3 className="font-serif text-xl sm:text-2xl text-[#173C32] font-medium mt-1">
                    {exp.title}
                  </h3>
                  <p className="text-xs text-[#24241F]/80 leading-relaxed font-light mt-1">
                    {exp.description}
                  </p>
                </div>

                <button
                  onClick={onOpenBooking}
                  className="text-[11px] font-semibold tracking-widest uppercase text-[#173C32] group-hover:text-[#B65F40] flex items-center space-x-1.5 transition-colors pt-2 focus:outline-none"
                >
                  <span>PLAN THIS EXPERIENCE</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
