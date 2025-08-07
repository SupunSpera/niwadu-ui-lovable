import React from 'react';
import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import DestinationsSection from '@/components/DestinationsSection';
import NiwaduDealsSection from '@/components/NiwaduDealsSection';
import TourPackagesSection from '@/components/TourPackagesSection';
import ActivitiesSection from '@/components/ActivitiesSection';
import EventsSection from '@/components/EventsSection';
import ArticlesSection from '@/components/ArticlesSection';
import NewsletterSection from '@/components/NewsletterSection';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <HeroSection />
      <DestinationsSection />
      <NiwaduDealsSection />
      <TourPackagesSection />
      <ActivitiesSection />
      <EventsSection />
      <ArticlesSection />
      <NewsletterSection />
      <Footer />
    </div>
  );
};

export default Index;
