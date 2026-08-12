import React, { useState } from 'react';
import { ChevronDown, HelpCircle, MessageCircle } from 'lucide-react';
import { FAQ_DATA, RESORT_INFO } from '../data/resortData';

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState({});

  const toggleItem = (catIdx, itemIdx) => {
    const key = `${catIdx}-${itemIdx}`;
    setOpenIndex((prev) => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  return (
    <div className="pt-28 pb-24 bg-[#F7F3EA] min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Page Header */}
        <div className="text-center space-y-3">
          <span className="text-xs uppercase tracking-[0.3em] text-[#B65F40] font-semibold block">
            QUESTIONS & ANSWERS
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl text-[#173C32] font-medium">
            Frequently Asked Questions
          </h1>
          <p className="text-xs sm:text-sm text-[#24241F]/80 font-light">
            Everything you need to know about booking, staying, dining, and reaching Udai Nature Valley Resort.
          </p>
        </div>

        {/* Categories & Accordions */}
        <div className="space-y-10">
          {FAQ_DATA.map((cat, catIdx) => (
            <div key={catIdx} className="space-y-4">
              <h2 className="font-serif text-2xl text-[#173C32] font-semibold border-b border-[#B79A62]/30 pb-2">
                {cat.category}
              </h2>

              <div className="space-y-3">
                {cat.items.map((item, itemIdx) => {
                  const key = `${catIdx}-${itemIdx}`;
                  const isOpen = !!openIndex[key];

                  return (
                    <div
                      key={itemIdx}
                      className="bg-white rounded-2xl border border-[#E9DFD0] overflow-hidden shadow-sm transition-all"
                    >
                      <button
                        onClick={() => toggleItem(catIdx, itemIdx)}
                        className="w-full p-5 text-left flex items-center justify-between font-serif text-lg font-medium text-[#173C32] hover:text-[#B65F40] focus:outline-none"
                      >
                        <span>{item.question}</span>
                        <ChevronDown
                          className={`w-5 h-5 text-[#B65F40] transition-transform duration-300 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>

                      {isOpen && (
                        <div className="px-5 pb-5 pt-0 text-xs text-[#24241F]/80 leading-relaxed font-light border-t border-[#F7F3EA] animate-fade-in">
                          {item.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Still have questions banner */}
        <div className="bg-[#E9DFD0]/40 rounded-3xl p-8 text-center space-y-4 border border-[#B79A62]/30">
          <HelpCircle className="w-8 h-8 text-[#173C32] mx-auto" />
          <h3 className="font-serif text-2xl text-[#173C32] font-semibold">
            Still have a question?
          </h3>
          <p className="text-xs text-[#24241F]/80 font-light">
            Our front desk team is happy to answer any custom queries directly over WhatsApp or phone call.
          </p>
          <div>
            <a
              href={RESORT_INFO.whatsappPlaceholder}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 bg-[#25D366] text-white px-6 py-3 rounded-full text-xs font-semibold tracking-wider uppercase shadow-md"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Chat with Front Desk</span>
            </a>
          </div>
        </div>

      </div>
    </div>
  );
}
