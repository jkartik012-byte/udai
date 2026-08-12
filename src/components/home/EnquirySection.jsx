import React, { useState } from 'react';
import { Send, CheckCircle2, AlertCircle, MessageCircle, Sparkles } from 'lucide-react';
import { ROOMS_DATA, RESORT_INFO } from '../../data/resortData';

export default function EnquirySection() {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    checkIn: '',
    checkOut: '',
    guests: '2 Guests',
    room: 'aravalli-view-suite',
    contactMethod: 'WhatsApp',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.fullName || !formData.phone || !formData.email) {
      setError('Please fill in all required contact fields.');
      return;
    }
    setError('');
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 800);
  };

  return (
    <section id="enquiry" className="py-12 sm:py-24 bg-[#081C15] text-[#FFFDF7] scroll-mt-24 w-full max-w-full overflow-hidden border-t border-[#E5C158]/20">
      <div className="max-w-4xl mx-auto px-3 sm:px-6 lg:px-8 box-border">
        
        <div className="bg-[#050E0B] rounded-2xl sm:rounded-3xl p-4 sm:p-8 md:p-12 border-2 border-[#E5C158]/40 shadow-2xl space-y-6 sm:space-y-8 w-full max-w-full box-border overflow-hidden">
          
          {/* Section Header */}
          <div className="text-center space-y-2 sm:space-y-3 px-1">
            <div className="inline-flex items-center space-x-2 text-[10px] sm:text-xs uppercase tracking-[0.2em] text-[#E5C158] font-semibold">
              <Sparkles className="w-3.5 h-3.5 text-[#D95D39]" />
              <span>PLAN YOUR STAY</span>
            </div>
            <h2 className="font-serif text-2xl sm:text-4xl md:text-5xl text-[#FFFDF7] font-medium leading-tight break-words max-w-full">
              Let's plan your time at Udai Nature Valley.
            </h2>
            <p className="text-xs sm:text-sm text-white/80 font-light max-w-lg mx-auto leading-relaxed">
              Fill in your preferred dates and details below. Our front desk team will contact you directly to confirm live room availability.
            </p>
          </div>

          {submitted ? (
            <div className="text-center py-8 space-y-4 animate-fade-in bg-[#081C15] rounded-xl p-4 sm:p-8 border border-[#E5C158]/40">
              <div className="w-14 h-14 bg-[#D95D39] text-white rounded-full flex items-center justify-center mx-auto shadow-lg">
                <CheckCircle2 className="w-8 h-8 text-[#FFFDF7]" />
              </div>
              <h3 className="font-serif text-xl sm:text-3xl text-white font-semibold break-words">
                Thank You, {formData.fullName}!
              </h3>
              <p className="text-xs text-white/80 max-w-md mx-auto leading-relaxed">
                Your enquiry for <strong className="text-[#E5C158]">Udai Nature Valley Resort</strong> has been logged. We will reach out to you via <strong>{formData.contactMethod}</strong> shortly.
              </p>
              
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                <a
                  href={RESORT_INFO.whatsappPlaceholder}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto bg-[#25D366] text-white px-6 py-3 rounded-full text-xs font-semibold tracking-wider flex items-center justify-center space-x-2 shadow-md"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Chat directly on WhatsApp</span>
                </a>
                <button
                  onClick={() => setSubmitted(false)}
                  className="w-full sm:w-auto border border-[#E5C158] text-[#E5C158] px-6 py-3 rounded-full text-xs font-semibold tracking-wider hover:bg-[#E5C158]/10"
                >
                  Submit Another Enquiry
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6 w-full max-w-full text-white">
              
              {error && (
                <div className="bg-red-900/40 text-red-200 p-3 rounded-xl text-xs flex items-center space-x-2 border border-red-500/40">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              {/* Personal Details */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#E5C158] mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Enter your name"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="w-full bg-[#081C15] border border-[#E5C158]/30 rounded-xl px-3.5 py-2.5 sm:py-3 text-xs text-white focus:outline-none focus:border-[#E5C158] transition-all box-border"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#E5C158] mb-1">
                    Phone / WhatsApp *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="Mobile number"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-[#081C15] border border-[#E5C158]/30 rounded-xl px-3.5 py-2.5 sm:py-3 text-xs text-white focus:outline-none focus:border-[#E5C158] transition-all box-border"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#E5C158] mb-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="name@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-[#081C15] border border-[#E5C158]/30 rounded-xl px-3.5 py-2.5 sm:py-3 text-xs text-white focus:outline-none focus:border-[#E5C158] transition-all box-border"
                  />
                </div>
              </div>

              {/* Dates & Capacity */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#E5C158] mb-1">
                    Check-In Date
                  </label>
                  <input
                    type="date"
                    value={formData.checkIn}
                    onChange={(e) => setFormData({ ...formData, checkIn: e.target.value })}
                    className="w-full bg-[#081C15] border border-[#E5C158]/30 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-[#E5C158] transition-all box-border"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#E5C158] mb-1">
                    Check-Out Date
                  </label>
                  <input
                    type="date"
                    value={formData.checkOut}
                    onChange={(e) => setFormData({ ...formData, checkOut: e.target.value })}
                    className="w-full bg-[#081C15] border border-[#E5C158]/30 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-[#E5C158] transition-all box-border"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#E5C158] mb-1">
                    Guests
                  </label>
                  <select
                    value={formData.guests}
                    onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                    className="w-full bg-[#081C15] border border-[#E5C158]/30 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-[#E5C158] transition-all box-border"
                  >
                    <option value="1 Guest">1 Adult</option>
                    <option value="2 Guests">2 Adults</option>
                    <option value="3 Guests">2 Adults + 1 Child</option>
                    <option value="4+ Guests">Family / Group (4+)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#E5C158] mb-1">
                    Preferred Room
                  </label>
                  <select
                    value={formData.room}
                    onChange={(e) => setFormData({ ...formData, room: e.target.value })}
                    className="w-full bg-[#081C15] border border-[#E5C158]/30 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-[#E5C158] transition-all box-border"
                  >
                    {ROOMS_DATA.map((r) => (
                      <option key={r.id} value={r.id}>
                        {r.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Preferred Contact Method */}
              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#E5C158] mb-2">
                  Preferred Contact Method
                </label>
                <div className="flex flex-wrap gap-3 sm:gap-4 text-xs text-white">
                  {['WhatsApp', 'Phone Call', 'Email'].map((method) => (
                    <label key={method} className="flex items-center space-x-2 cursor-pointer bg-[#081C15] px-3 py-1.5 rounded-lg border border-[#E5C158]/30">
                      <input
                        type="radio"
                        name="contactMethod"
                        value={method}
                        checked={formData.contactMethod === method}
                        onChange={(e) => setFormData({ ...formData, contactMethod: e.target.value })}
                        className="text-[#D95D39] focus:ring-[#D95D39]"
                      />
                      <span>{method}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Message */}
              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#E5C158] mb-1">
                  Message / Special Requests
                </label>
                <textarea
                  rows={3}
                  placeholder="Tell us about your trip plans or preferences..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full bg-[#081C15] border border-[#E5C158]/30 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-[#E5C158] transition-all box-border"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#D95D39] hover:bg-[#c04d2c] text-white py-3.5 sm:py-4 rounded-xl text-xs font-semibold tracking-wider uppercase transition-all shadow-xl flex items-center justify-center space-x-2 border border-[#E5C158]/40 disabled:opacity-50 active:scale-95"
              >
                <Send className="w-4 h-4 text-[#FFFDF7]" />
                <span>{loading ? 'SENDING ENQUIRY...' : 'SEND ENQUIRY'}</span>
              </button>

            </form>
          )}

        </div>

      </div>
    </section>
  );
}
