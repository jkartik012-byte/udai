import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { CheckCircle2, Calendar, ArrowLeft, ArrowRight, ShieldCheck } from 'lucide-react';
import { ROOMS_DATA } from '../data/resortData';

export default function RoomDetailPage({ onOpenBooking }) {
  const { roomSlug } = useParams();

  const room = ROOMS_DATA.find((r) => r.slug === roomSlug) || ROOMS_DATA[0];
  const relatedRooms = ROOMS_DATA.filter((r) => r.id !== room.id);

  return (
    <div className="pt-28 pb-24 bg-[#F7F3EA] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Back Link */}
        <div>
          <Link
            to="/stay"
            className="inline-flex items-center space-x-2 text-xs font-semibold tracking-widest uppercase text-[#173C32] hover:text-[#B65F40] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>BACK TO ALL ACCOMMODATIONS</span>
          </Link>
        </div>

        {/* Room Title Header */}
        <div className="space-y-2">
          <span className="text-xs uppercase tracking-[0.25em] text-[#B65F40] font-semibold block">
            UDAI NATURE VALLEY RESORT
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl text-[#173C32] font-medium">
            {room.name}
          </h1>
          <p className="text-sm sm:text-base text-[#24241F]/80 font-serif italic">
            "{room.tagline}"
          </p>
        </div>

        {/* Image Gallery Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 rounded-3xl overflow-hidden shadow-2xl h-[420px] sm:h-[500px]">
            <img
              src={room.image}
              alt={room.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-4 rounded-3xl overflow-hidden shadow-xl h-[420px] sm:h-[500px]">
            <img
              src={room.secondaryImage}
              alt={`${room.name} view`}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Room Info Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          <div className="lg:col-span-8 space-y-8">
            <div>
              <h3 className="font-serif text-2xl text-[#173C32] font-semibold mb-3">
                About this sanctuary
              </h3>
              <p className="text-xs sm:text-sm text-[#24241F]/80 leading-relaxed font-light">
                {room.description}
              </p>
            </div>

            <div className="space-y-4 pt-6 border-t border-[#E9DFD0]">
              <h3 className="font-serif text-2xl text-[#173C32] font-semibold">
                Verified Amenities & Services
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-[#24241F]">
                {room.amenities.map((item, i) => (
                  <div key={i} className="flex items-center space-x-2 bg-white p-3 rounded-xl border border-[#E9DFD0]">
                    <CheckCircle2 className="w-4 h-4 text-[#173C32] shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-6 bg-[#E9DFD0]/40 rounded-2xl border border-[#B79A62]/30 space-y-2">
              <span className="text-[10px] uppercase tracking-widest text-[#B65F40] font-semibold">
                RECOMMENDED FOR
              </span>
              <p className="font-serif text-lg text-[#173C32] font-medium">{room.idealFor}</p>
            </div>
          </div>

          {/* Sticky Booking Action Card */}
          <div className="lg:col-span-4 bg-white p-8 rounded-3xl border border-[#B79A62]/30 shadow-xl space-y-6 sticky top-28">
            <div className="border-b border-[#E9DFD0] pb-4">
              <span className="text-[10px] uppercase tracking-widest text-[#B79A62] font-semibold block">
                DIRECT RESERVATION ENQUIRY
              </span>
              <h3 className="font-serif text-2xl text-[#173C32] font-medium mt-1">
                Plan Your Stay
              </h3>
            </div>

            <p className="text-xs text-[#24241F]/70 font-light">
              Submit your preferred dates to receive live availability and tariffs directly from Udai Nature Valley Resort.
            </p>

            <button
              onClick={onOpenBooking}
              className="w-full bg-[#173C32] hover:bg-[#0B2922] text-[#F7F3EA] py-4 rounded-xl text-xs font-semibold tracking-[0.2em] uppercase transition-all shadow-lg flex items-center justify-center space-x-2"
            >
              <Calendar className="w-4 h-4" />
              <span>CHECK AVAILABILITY</span>
            </button>

            <div className="text-[10px] text-center text-[#24241F]/60 flex items-center justify-center space-x-1">
              <ShieldCheck className="w-3.5 h-3.5 text-[#173C32]" />
              <span>Direct resort front-desk contact</span>
            </div>
          </div>

        </div>

        {/* Related Rooms */}
        <div className="pt-12 border-t border-[#E9DFD0] space-y-6">
          <h3 className="font-serif text-2xl text-[#173C32] font-semibold">
            Other Accommodation Options
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {relatedRooms.map((rel) => (
              <Link
                key={rel.id}
                to={`/stay/${rel.slug}`}
                className="bg-white rounded-2xl overflow-hidden border border-[#E9DFD0] p-4 flex items-center space-x-4 hover:shadow-lg transition-all group"
              >
                <img
                  src={rel.image}
                  alt={rel.name}
                  className="w-24 h-24 object-cover rounded-xl shrink-0 group-hover:scale-105 transition-transform"
                />
                <div>
                  <h4 className="font-serif text-lg font-semibold text-[#173C32] group-hover:text-[#B65F40] transition-colors">
                    {rel.name}
                  </h4>
                  <p className="text-xs text-[#24241F]/70 line-clamp-1 mt-0.5">{rel.tagline}</p>
                  <span className="text-[10px] font-semibold text-[#173C32] uppercase tracking-wider block mt-2">
                    EXPLORE ROOM →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
