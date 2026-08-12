import React, { useState } from 'react';
import { Calendar, Users, Home, Search } from 'lucide-react';
import { ROOMS_DATA } from '../../data/resortData';

export default function BookingBar({ onOpenBooking }) {
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState('2 Guests');
  const [room, setRoom] = useState('aravalli-view-suite');

  const handleSearch = (e) => {
    e.preventDefault();
    onOpenBooking({ checkIn, checkOut, guests, room });
  };

  return (
    <div className="relative z-30 max-w-6xl mx-auto px-4 -mt-10 sm:-mt-16 mb-16">
      <div className="bg-[#FDFBF7] rounded-2xl p-4 sm:p-6 shadow-2xl border border-[#C5A059]/40 glass-panel">
        
        <form onSubmit={handleSearch} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4 items-end">
          
          {/* Check-In */}
          <div className="space-y-1">
            <label className="text-[10px] uppercase font-bold tracking-widest text-[#0F382C] flex items-center space-x-1">
              <Calendar className="w-3 h-3 text-[#C86446]" />
              <span>CHECK-IN</span>
            </label>
            <input
              type="date"
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
              className="w-full bg-white border border-[#F2E8DC] rounded-xl px-3 py-2.5 text-xs text-[#1E2321] focus:outline-none focus:border-[#0F382C]"
            />
          </div>

          {/* Check-Out */}
          <div className="space-y-1">
            <label className="text-[10px] uppercase font-bold tracking-widest text-[#0F382C] flex items-center space-x-1">
              <Calendar className="w-3 h-3 text-[#C86446]" />
              <span>CHECK-OUT</span>
            </label>
            <input
              type="date"
              value={checkOut}
              onChange={(e) => setCheckOut(e.target.value)}
              className="w-full bg-white border border-[#F2E8DC] rounded-xl px-3 py-2.5 text-xs text-[#1E2321] focus:outline-none focus:border-[#0F382C]"
            />
          </div>

          {/* Guests */}
          <div className="space-y-1">
            <label className="text-[10px] uppercase font-bold tracking-widest text-[#0F382C] flex items-center space-x-1">
              <Users className="w-3 h-3 text-[#C86446]" />
              <span>GUESTS</span>
            </label>
            <select
              value={guests}
              onChange={(e) => setGuests(e.target.value)}
              className="w-full bg-white border border-[#F2E8DC] rounded-xl px-3 py-2.5 text-xs text-[#1E2321] focus:outline-none focus:border-[#0F382C]"
            >
              <option value="1 Guest">1 Adult</option>
              <option value="2 Guests">2 Adults</option>
              <option value="3 Guests">2 Adults + 1 Child</option>
              <option value="4+ Guests">Family (4+ Guests)</option>
            </select>
          </div>

          {/* Rooms */}
          <div className="space-y-1">
            <label className="text-[10px] uppercase font-bold tracking-widest text-[#0F382C] flex items-center space-x-1">
              <Home className="w-3 h-3 text-[#C86446]" />
              <span>ROOM TYPE</span>
            </label>
            <select
              value={room}
              onChange={(e) => setRoom(e.target.value)}
              className="w-full bg-white border border-[#F2E8DC] rounded-xl px-3 py-2.5 text-xs text-[#1E2321] focus:outline-none focus:border-[#0F382C]"
            >
              {ROOMS_DATA.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.name}
                </option>
              ))}
            </select>
          </div>

          {/* CTA */}
          <div className="pt-1 sm:pt-0">
            <button
              type="submit"
              className="w-full bg-[#0F382C] hover:bg-[#121E1A] text-[#FDFBF7] py-3 rounded-xl text-xs font-semibold tracking-wider uppercase transition-all shadow-lg flex items-center justify-center space-x-2 active:scale-95"
            >
              <Search className="w-4 h-4 text-[#C5A059]" />
              <span>CHECK AVAILABILITY</span>
            </button>
          </div>

        </form>

      </div>
    </div>
  );
}
