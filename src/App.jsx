import React, { useState } from 'react';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import FloatingWhatsApp from './components/layout/FloatingWhatsApp';
import MobileBookingBar from './components/layout/MobileBookingBar';

import BookingModal from './components/common/BookingModal';
import VideoModal from './components/common/VideoModal';
import LightboxModal from './components/common/LightboxModal';

import HomePage from './pages/HomePage';
import { GALLERY_ITEMS } from './data/resortData';

export default function App() {
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [videoModalOpen, setVideoModalOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const handleOpenBooking = () => setBookingModalOpen(true);
  const handleCloseBooking = () => setBookingModalOpen(false);

  const handleOpenVideo = () => setVideoModalOpen(true);
  const handleCloseVideo = () => setVideoModalOpen(false);

  const handleOpenLightbox = (index) => setLightboxIndex(index);
  const handleCloseLightbox = () => setLightboxIndex(null);

  const handlePrevLightbox = () => {
    setLightboxIndex((prev) => (prev === 0 ? GALLERY_ITEMS.length - 1 : prev - 1));
  };

  const handleNextLightbox = () => {
    setLightboxIndex((prev) => (prev + 1) % GALLERY_ITEMS.length);
  };

  return (
    <div className="min-h-screen flex flex-col justify-between selection:bg-[#173C32] selection:text-[#F7F3EA] bg-[#F7F3EA] text-[#24241F]">
      
      {/* Sticky Global Navigation */}
      <Navbar onOpenBooking={handleOpenBooking} />

      {/* Main Single-Page Prototype Content */}
      <main className="flex-grow">
        <HomePage
          onOpenBooking={handleOpenBooking}
          onOpenVideo={handleOpenVideo}
          onOpenLightbox={handleOpenLightbox}
        />
      </main>

      {/* Global Footer */}
      <Footer onOpenBooking={handleOpenBooking} />

      {/* Floating Utilities */}
      <FloatingWhatsApp />
      <MobileBookingBar onOpenBooking={handleOpenBooking} />

      {/* Interactive Modals */}
      <BookingModal isOpen={bookingModalOpen} onClose={handleCloseBooking} />
      <VideoModal isOpen={videoModalOpen} onClose={handleCloseVideo} />
      <LightboxModal
        images={GALLERY_ITEMS}
        activeIndex={lightboxIndex}
        onClose={handleCloseLightbox}
        onPrev={handlePrevLightbox}
        onNext={handleNextLightbox}
      />

    </div>
  );
}
