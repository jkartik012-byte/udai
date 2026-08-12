import React from 'react';
import LocationMap from '../components/home/LocationMap';
import EnquirySection from '../components/home/EnquirySection';

export default function ContactPage() {
  return (
    <div className="pt-24 min-h-screen bg-[#F7F3EA]">
      {/* Page Header */}
      <div className="pt-8 pb-4 text-center max-w-3xl mx-auto px-4 space-y-3">
        <span className="text-xs uppercase tracking-[0.3em] text-[#B65F40] font-semibold block">
          RESERVATIONS & LOCATION
        </span>
        <h1 className="font-serif text-4xl sm:text-6xl text-[#173C32] font-medium">
          Contact Udai Nature Valley
        </h1>
        <p className="text-sm sm:text-base text-[#24241F]/80 font-light">
          We look forward to welcoming you to Udaipur. Get in touch with our front desk or plan your stay below.
        </p>
      </div>

      {/* Map Component */}
      <LocationMap />

      {/* Standalone Enquiry Form */}
      <EnquirySection />
    </div>
  );
}
