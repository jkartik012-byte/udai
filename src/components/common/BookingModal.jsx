import React, { useState } from 'react';
import { X, Calendar, CheckCircle2, MessageCircle } from 'lucide-react';
import { RESORT_INFO, ROOMS_DATA } from '../../data/resortData';

export default function BookingModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  const [formData, setFormData] = useState({
    checkIn: '',
    checkOut: '',
    guests: '2 Guests',
    roomType: 'aravalli-view-suite',
    name: '',
    phone: '',
    email: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 800);
  };

  const handleReset = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-fade-in overflow-y-auto">
      <div className="bg-[#FDFBF7] text-[#1E2321] w-full max-w-xl rounded-2xl shadow-2xl border border-[#C5A059]/40 overflow-hidden relative my-8">
        
        {/* Modal Header */}
        <div className="bg-[#0F382C] text-[#FDFBF7] px-6 py-5 flex items-center justify-between">
          <div>
            <span className="text-[10px] uppercase tracking-[0.25em] text-[#C5A059] font-semibold">
              UDAI NATURE VALLEY RESORT
            </span>
            <h3 className="font-serif text-2xl text-white font-medium mt-0.5">
              Check Room Availability
            </h3>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors focus:outline-none"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8">
          {submitted ? (
            <div className="text-center py-8 space-y-4 animate-fade-in">
              <div className="w-16 h-16 bg-[#0F382C]/10 text-[#0F382C] rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-10 h-10 text-[#0F382C]" />
              </div>
              <h4 className="font-serif text-2xl font-semibold text-[#0F382C]">
                Enquiry Sent Successfully!
              </h4>
              <p className="text-xs text-[#1E2321]/80 max-w-md mx-auto leading-relaxed">
                Thank you for inquiring about <strong>Udai Nature Valley Resort</strong>. Our front desk team will contact you shortly to confirm live room availability and tariff options.
              </p>
              
              <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
                <a
                  href={RESORT_INFO.whatsappPlaceholder}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto bg-[#25D366] text-white px-6 py-3 rounded-full text-xs font-semibold tracking-wider flex items-center justify-center space-x-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Instant WhatsApp Confirmation</span>
                </a>
                <button
                  onClick={handleReset}
                  className="w-full sm:w-auto border border-[#0F382C] text-[#0F382C] px-6 py-3 rounded-full text-xs font-semibold tracking-wider hover:bg-[#0F382C]/10"
                >
                  Close Window
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              
              {/* Dates Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#0F382C] mb-1">
                    Check-In Date *
                  </label>
                  <div className="relative">
                    <input
                      type="date"
                      required
                      value={formData.checkIn}
                      onChange={(e) => setFormData({ ...formData, checkIn: e.target.value })}
                      className="w-full bg-white border border-[#F2E8DC] rounded-lg px-3 py-2.5 text-xs text-[#1E2321] focus:outline-none focus:border-[#0F382C]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#0F382C] mb-1">
                    Check-Out Date *
                  </label>
                  <div className="relative">
                    <input
                      type="date"
                      required
                      value={formData.checkOut}
                      onChange={(e) => setFormData({ ...formData, checkOut: e.target.value })}
                      className="w-full bg-white border border-[#F2E8DC] rounded-lg px-3 py-2.5 text-xs text-[#1E2321] focus:outline-none focus:border-[#0F382C]"
                    />
                  </div>
                </div>
              </div>

              {/* Guests & Room Type */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#0F382C] mb-1">
                    Guests *
                  </label>
                  <select
                    value={formData.guests}
                    onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                    className="w-full bg-white border border-[#F2E8DC] rounded-lg px-3 py-2.5 text-xs text-[#1E2321] focus:outline-none focus:border-[#0F382C]"
                  >
                    <option value="1 Guest">1 Adult</option>
                    <option value="2 Guests">2 Adults</option>
                    <option value="3 Guests">2 Adults + 1 Child</option>
                    <option value="4+ Guests">Family / Group (4+ Guests)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#0F382C] mb-1">
                    Preferred Accommodation
                  </label>
                  <select
                    value={formData.roomType}
                    onChange={(e) => setFormData({ ...formData, roomType: e.target.value })}
                    className="w-full bg-white border border-[#F2E8DC] rounded-lg px-3 py-2.5 text-xs text-[#1E2321] focus:outline-none focus:border-[#0F382C]"
                  >
                    {ROOMS_DATA.map((room) => (
                      <option key={room.id} value={room.id}>
                        {room.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Contact Information */}
              <div className="pt-2 space-y-3 border-t border-[#F2E8DC]">
                <span className="text-[11px] font-semibold tracking-wider text-[#C86446] uppercase block">
                  Contact Information
                </span>

                <div>
                  <input
                    type="text"
                    required
                    placeholder="Full Name *"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-white border border-[#F2E8DC] rounded-lg px-3.5 py-2.5 text-xs text-[#1E2321] focus:outline-none focus:border-[#0F382C]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="tel"
                    required
                    placeholder="Phone / WhatsApp Number *"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-white border border-[#F2E8DC] rounded-lg px-3.5 py-2.5 text-xs text-[#1E2321] focus:outline-none focus:border-[#0F382C]"
                  />
                  <input
                    type="email"
                    required
                    placeholder="Email Address *"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-white border border-[#F2E8DC] rounded-lg px-3.5 py-2.5 text-xs text-[#1E2321] focus:outline-none focus:border-[#0F382C]"
                  />
                </div>

                <div>
                  <textarea
                    rows={2}
                    placeholder="Special requests or questions..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-white border border-[#F2E8DC] rounded-lg px-3.5 py-2 text-xs text-[#1E2321] focus:outline-none focus:border-[#0F382C]"
                  />
                </div>
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#0F382C] hover:bg-[#121E1A] text-[#FDFBF7] py-3.5 rounded-xl text-xs font-semibold tracking-widest uppercase transition-all shadow-lg mt-4 disabled:opacity-50"
              >
                {loading ? 'Submitting Request...' : 'SEND AVAILABILITY ENQUIRY'}
              </button>

              <p className="text-[10px] text-center text-[#1E2321]/60 font-light">
                Direct booking inquiry with Udai Nature Valley Resort front desk. No instant charge.
              </p>
            </form>
          )}
        </div>

      </div>
    </div>
  );
}
