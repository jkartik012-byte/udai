import React, { useState } from 'react';
import { Calendar, Users, Home, CheckCircle2, MessageCircle, ArrowRight, ShieldCheck } from 'lucide-react';
import { ROOMS_DATA, RESORT_INFO } from '../data/resortData';

export default function AvailabilityPage() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    checkIn: '',
    checkOut: '',
    guests: '2 Guests',
    room: 'aravalli-view-suite',
    name: '',
    phone: '',
    email: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleNextStep = (e) => {
    e.preventDefault();
    if (step < 3) {
      setStep(step + 1);
    } else {
      setSubmitted(true);
    }
  };

  return (
    <div className="pt-28 pb-24 bg-[#F7F3EA] min-h-screen">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="text-center space-y-3">
          <span className="text-xs uppercase tracking-[0.3em] text-[#B65F40] font-semibold block">
            RESERVATION ENQUIRY
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl text-[#173C32] font-medium">
            Check Availability
          </h1>
          <p className="text-xs sm:text-sm text-[#24241F]/80 font-light">
            Plan your stay at Udai Nature Valley Resort, Udaipur. Direct inquiry with our front desk team.
          </p>
        </div>

        {/* Step Indicator Bar */}
        {!submitted && (
          <div className="flex items-center justify-between max-w-md mx-auto px-4">
            {[1, 2, 3].map((s) => (
              <div key={s} className="flex items-center space-x-2">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${
                    step === s
                      ? 'bg-[#173C32] text-white'
                      : step > s
                      ? 'bg-[#B65F40] text-white'
                      : 'bg-white text-[#24241F] border border-[#E9DFD0]'
                  }`}
                >
                  {s}
                </div>
                <span className="text-xs text-[#24241F] hidden sm:inline">
                  {s === 1 ? 'Dates' : s === 2 ? 'Guests & Room' : 'Contact Details'}
                </span>
              </div>
            ))}
          </div>
        )}

        {/* Main Card */}
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-[#B79A62]/30 shadow-2xl space-y-6">
          
          {submitted ? (
            <div className="text-center py-8 space-y-6 animate-fade-in">
              <div className="w-16 h-16 bg-[#173C32] text-white rounded-full flex items-center justify-center mx-auto shadow-lg">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h2 className="font-serif text-3xl text-[#173C32] font-semibold">
                Enquiry Received!
              </h2>
              <p className="text-xs text-[#24241F]/80 max-w-md mx-auto leading-relaxed">
                Thank you for inquiring about <strong>Udai Nature Valley Resort</strong>. Our reservations desk will verify room inventory for your dates and get back to you shortly.
              </p>

              <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
                <a
                  href={RESORT_INFO.whatsappPlaceholder}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#25D366] text-white px-6 py-3 rounded-full text-xs font-semibold tracking-wider flex items-center space-x-2 shadow-md"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Connect Instantly on WhatsApp</span>
                </a>
              </div>
            </div>
          ) : (
            <form onSubmit={handleNextStep} className="space-y-6">
              
              {/* Step 1: Dates */}
              {step === 1 && (
                <div className="space-y-4 animate-fade-in">
                  <h3 className="font-serif text-2xl text-[#173C32] font-medium border-b border-[#E9DFD0] pb-2">
                    Step 1: Select Stay Dates
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#173C32] mb-1">
                        Check-In Date *
                      </label>
                      <input
                        type="date"
                        required
                        value={formData.checkIn}
                        onChange={(e) => setFormData({ ...formData, checkIn: e.target.value })}
                        className="w-full bg-[#F7F3EA]/60 border border-[#E9DFD0] rounded-xl px-4 py-3 text-xs text-[#24241F] focus:outline-none focus:border-[#173C32]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#173C32] mb-1">
                        Check-Out Date *
                      </label>
                      <input
                        type="date"
                        required
                        value={formData.checkOut}
                        onChange={(e) => setFormData({ ...formData, checkOut: e.target.value })}
                        className="w-full bg-[#F7F3EA]/60 border border-[#E9DFD0] rounded-xl px-4 py-3 text-xs text-[#24241F] focus:outline-none focus:border-[#173C32]"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Step 2: Guests & Room */}
              {step === 2 && (
                <div className="space-y-4 animate-fade-in">
                  <h3 className="font-serif text-2xl text-[#173C32] font-medium border-b border-[#E9DFD0] pb-2">
                    Step 2: Guests & Room Type
                  </h3>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#173C32] mb-1">
                        Number of Guests
                      </label>
                      <select
                        value={formData.guests}
                        onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                        className="w-full bg-[#F7F3EA]/60 border border-[#E9DFD0] rounded-xl px-4 py-3 text-xs text-[#24241F] focus:outline-none focus:border-[#173C32]"
                      >
                        <option value="1 Guest">1 Adult</option>
                        <option value="2 Guests">2 Adults</option>
                        <option value="3 Guests">2 Adults + 1 Child</option>
                        <option value="4+ Guests">Family (4+ Guests)</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#173C32] mb-1">
                        Preferred Accommodation
                      </label>
                      <select
                        value={formData.room}
                        onChange={(e) => setFormData({ ...formData, room: e.target.value })}
                        className="w-full bg-[#F7F3EA]/60 border border-[#E9DFD0] rounded-xl px-4 py-3 text-xs text-[#24241F] focus:outline-none focus:border-[#173C32]"
                      >
                        {ROOMS_DATA.map((r) => (
                          <option key={r.id} value={r.id}>
                            {r.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 3: Contact Information */}
              {step === 3 && (
                <div className="space-y-4 animate-fade-in">
                  <h3 className="font-serif text-2xl text-[#173C32] font-medium border-b border-[#E9DFD0] pb-2">
                    Step 3: Contact Information
                  </h3>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#173C32] mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Your full name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-[#F7F3EA]/60 border border-[#E9DFD0] rounded-xl px-4 py-3 text-xs text-[#24241F] focus:outline-none focus:border-[#173C32]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#173C32] mb-1">
                        Phone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="Mobile number"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full bg-[#F7F3EA]/60 border border-[#E9DFD0] rounded-xl px-4 py-3 text-xs text-[#24241F] focus:outline-none focus:border-[#173C32]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#173C32] mb-1">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="name@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full bg-[#F7F3EA]/60 border border-[#E9DFD0] rounded-xl px-4 py-3 text-xs text-[#24241F] focus:outline-none focus:border-[#173C32]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#173C32] mb-1">
                      Special Request or Message
                    </label>
                    <textarea
                      rows={2}
                      placeholder="Any preferences..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full bg-[#F7F3EA]/60 border border-[#E9DFD0] rounded-xl px-4 py-3 text-xs text-[#24241F] focus:outline-none focus:border-[#173C32]"
                    />
                  </div>
                </div>
              )}

              {/* Navigation Buttons */}
              <div className="flex items-center justify-between pt-4 border-t border-[#E9DFD0]">
                {step > 1 ? (
                  <button
                    type="button"
                    onClick={() => setStep(step - 1)}
                    className="border border-[#173C32] text-[#173C32] px-6 py-3 rounded-full text-xs font-semibold tracking-wider uppercase hover:bg-[#173C32]/10"
                  >
                    Back
                  </button>
                ) : <div />}

                <button
                  type="submit"
                  className="bg-[#173C32] hover:bg-[#0B2922] text-[#F7F3EA] px-8 py-3.5 rounded-full text-xs font-semibold tracking-widest uppercase transition-all shadow-md flex items-center space-x-2"
                >
                  <span>{step === 3 ? 'SUBMIT RESERVATION ENQUIRY' : 'CONTINUE'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

            </form>
          )}

        </div>

      </div>
    </div>
  );
}
