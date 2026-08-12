import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Compass, Sun, Moon, MapPin } from 'lucide-react';
import { EXPERIENCES_DATA } from '../data/resortData';

export default function ExperiencesPage({ onOpenBooking }) {
  return (
    <div className="pt-28 pb-24 bg-[#F7F3EA] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-xs uppercase tracking-[0.3em] text-[#B65F40] font-semibold block">
            RESORT & NATURE MOMENTS
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl text-[#173C32] font-medium">
            Experiences at Udai Nature Valley
          </h1>
          <p className="text-sm sm:text-base text-[#24241F]/80 font-light leading-relaxed">
            Slow down your pace with mountain morning views, quiet evening breezes on our open lawn, and easy access to Udaipur's majestic lakes and heritage.
          </p>
        </div>

        {/* Detailed Experience Items */}
        <div className="space-y-16">
          {EXPERIENCES_DATA.map((exp, idx) => (
            <div
              key={exp.id}
              className={`bg-white rounded-3xl overflow-hidden border border-[#E9DFD0] shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center ${
                idx % 2 === 1 ? 'lg:flex-row-reverse' : ''
              }`}
            >
              <div className="lg:col-span-6 h-80 sm:h-[380px] overflow-hidden">
                <img
                  src={exp.image}
                  alt={exp.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>

              <div className="lg:col-span-6 p-8 sm:p-12 space-y-4">
                <span className="font-serif text-5xl font-light text-[#B79A62]">
                  {exp.number}
                </span>
                <span className="text-[10px] uppercase tracking-widest text-[#B65F40] font-semibold block">
                  {exp.subtitle}
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl text-[#173C32] font-medium">
                  {exp.title}
                </h2>
                <p className="text-xs sm:text-sm text-[#24241F]/80 leading-relaxed font-light">
                  {exp.description}
                </p>

                <div className="pt-4">
                  <button
                    onClick={onOpenBooking}
                    className="border border-[#173C32] text-[#173C32] hover:bg-[#173C32] hover:text-white px-6 py-2.5 rounded-full text-xs font-semibold tracking-wider uppercase transition-colors"
                  >
                    PLAN THIS EXPERIENCE
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Udaipur Connection Banner */}
        <div className="bg-[#173C32] text-[#F7F3EA] rounded-3xl p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl">
          <div className="space-y-2">
            <span className="text-[10px] uppercase tracking-widest text-[#B79A62] font-semibold">
              DESTINATION CONNECTION
            </span>
            <h3 className="font-serif text-3xl font-normal text-white">
              Explore Udaipur’s Iconic Sights
            </h3>
            <p className="text-xs text-white/80 font-light max-w-xl">
              Combine peaceful resort relaxation with day excursions to City Palace, Lake Pichola, Fateh Sagar, and Sajjangarh Monsoon Palace.
            </p>
          </div>

          <Link
            to="/udaipur"
            className="bg-[#B65F40] hover:bg-[#a05033] text-white px-8 py-4 rounded-full text-xs font-semibold tracking-[0.18em] uppercase transition-all shadow-lg shrink-0 flex items-center space-x-2"
          >
            <Compass className="w-4 h-4" />
            <span>EXPLORE UDAIPUR GUIDE</span>
          </Link>
        </div>

      </div>
    </div>
  );
}
