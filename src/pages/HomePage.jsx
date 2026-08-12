import React from 'react';
import CinematicHero from '../components/home/CinematicHero';
import BookingBar from '../components/home/BookingBar';
import WelcomeStory from '../components/home/WelcomeStory';
import WhyResort from '../components/home/WhyResort';
import StayPreview from '../components/home/StayPreview';
import ScenicBreak from '../components/home/ScenicBreak';
import ExperiencesPreview from '../components/home/ExperiencesPreview';
import DiningPreview from '../components/home/DiningPreview';
import SignatureGraphic from '../components/home/SignatureGraphic';
import AutoMarqueeGallery from '../components/home/AutoMarqueeGallery';
import GalleryPreview from '../components/home/GalleryPreview';
import ReviewsCarousel from '../components/home/ReviewsCarousel';
import ExploreUdaipurPreview from '../components/home/ExploreUdaipurPreview';
import BookingCTA from '../components/home/BookingCTA';
import LocationMap from '../components/home/LocationMap';
import EnquirySection from '../components/home/EnquirySection';
import SocialStrip from '../components/home/SocialStrip';

export default function HomePage({ onOpenBooking, onOpenVideo, onOpenLightbox }) {
  return (
    <div className="space-y-0 bg-[#081C15]">
      {/* Hero Section */}
      <CinematicHero onOpenBooking={onOpenBooking} onOpenVideo={onOpenVideo} />

      {/* Floating Availability Bar */}
      <BookingBar onOpenBooking={onOpenBooking} />

      {/* Welcome Story */}
      <WelcomeStory />

      {/* Why Udai Nature Valley */}
      <WhyResort />

      {/* Stay */}
      <StayPreview onOpenBooking={onOpenBooking} />

      {/* Scenic Break */}
      <ScenicBreak />

      {/* Experiences */}
      <ExperiencesPreview />

      {/* Dining */}
      <DiningPreview onOpenBooking={onOpenBooking} />

      {/* Signature Aravalli Graphic */}
      <SignatureGraphic />

      {/* Live Auto-Scrolling Horizontal Marquee Gallery */}
      <AutoMarqueeGallery onOpenLightbox={onOpenLightbox} />

      {/* Gallery Filterable Grid */}
      <GalleryPreview onOpenLightbox={onOpenLightbox} />

      {/* Guest Reviews */}
      <ReviewsCarousel />

      {/* Explore Udaipur */}
      <ExploreUdaipurPreview />

      {/* Booking CTA */}
      <BookingCTA onOpenBooking={onOpenBooking} />

      {/* Location Map */}
      <LocationMap />

      {/* Enquiry Form */}
      <EnquirySection />

      {/* Social Photography Strip */}
      <SocialStrip />
    </div>
  );
}
