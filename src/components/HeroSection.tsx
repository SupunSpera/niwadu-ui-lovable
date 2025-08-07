import React, { useState, useEffect, Suspense } from 'react';
import { ArrowRight, MapPin, Calendar, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { BeachScene } from '@/components/3d/BeachScene';
import { SigiriyaScene } from '@/components/3d/SigiriyaScene';
import { NineArchBridgeScene } from '@/components/3d/NineArchBridgeScene';
import { KandyTempleScene } from '@/components/3d/KandyTempleScene';
import { AdamsPeakScene } from '@/components/3d/AdamsPeakScene';
import { YalaSafariScene } from '@/components/3d/YalaSafariScene';
import { GalleFortScene } from '@/components/3d/GalleFortScene';
import heroBeach from '@/assets/hero-beach.jpg';
import sigiriya from '@/assets/sigiriya.jpg';
import nineArchBridge from '@/assets/nine-arch-bridge.jpg';
import kandyTemple from '@/assets/kandy-temple.jpg';

const heroSlides = [
  {
    id: 1,
    image: heroBeach,
    scene: BeachScene,
    title: "Discover Paradise in",
    subtitle: "Sri Lanka",
    description: "From pristine beaches to ancient temples, find your perfect getaway with exclusive deals and local experiences.",
    cta1: "Explore Beaches",
    cta2: "Book Staycation",
    location: "Southern Coast"
  },
  {
    id: 2,
    image: sigiriya,
    scene: SigiriyaScene,
    title: "Climb Ancient",
    subtitle: "Sigiriya Rock",
    description: "Experience the magnificent Lion Rock fortress, a UNESCO World Heritage site with breathtaking views and ancient frescoes.",
    cta1: "Explore Heritage",
    cta2: "Book Tour",
    location: "Cultural Triangle"
  },
  {
    id: 3,
    image: nineArchBridge,
    scene: NineArchBridgeScene,
    title: "Journey Through",
    subtitle: "Tea Country",
    description: "Ride the scenic train through emerald tea plantations and witness the iconic Nine Arch Bridge in Ella.",
    cta1: "Explore Hills",
    cta2: "Book Train Ride",
    location: "Hill Country"
  },
  {
    id: 4,
    image: kandyTemple,
    scene: KandyTempleScene,
    title: "Sacred City of",
    subtitle: "Kandy",
    description: "Visit the Temple of the Tooth and immerse yourself in Sri Lanka's rich Buddhist heritage and royal history.",
    cta1: "Explore Culture",
    cta2: "Book Temple Tour",
    location: "Central Province"
  },
  {
    id: 5,
    image: "https://images.unsplash.com/photo-1501854140801-50d01698950b",
    scene: AdamsPeakScene,
    title: "Sacred Pilgrimage to",
    subtitle: "Adam's Peak",
    description: "Climb the holy mountain under starlit skies and witness the breathtaking sunrise from Sri Pada's sacred summit.",
    cta1: "Plan Pilgrimage",
    cta2: "Book Guide",
    location: "Ratnapura District"
  },
  {
    id: 6,
    image: "https://images.unsplash.com/photo-1472396961693-142e6e269027",
    scene: YalaSafariScene,
    title: "Wildlife Safari in",
    subtitle: "Yala National Park",
    description: "Encounter leopards, elephants, and exotic birds in their natural habitat at Sri Lanka's most famous national park.",
    cta1: "Book Safari",
    cta2: "View Wildlife",
    location: "Southern Province"
  },
  {
    id: 7,
    image: "https://images.unsplash.com/photo-1433086966358-54859d0ed716",
    scene: GalleFortScene,
    title: "Historic Dutch",
    subtitle: "Galle Fort",
    description: "Stroll through cobblestone streets of this UNESCO World Heritage fortress city with stunning ocean views.",
    cta1: "Explore Fort",
    cta2: "Book Walking Tour",
    location: "Southern Coast"
  }
];

const HeroSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  // Auto-slide functionality
  useEffect(() => {
    if (!isAutoPlaying) return;
    
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [isAutoPlaying]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    setIsAutoPlaying(false);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
    setIsAutoPlaying(false);
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
    setIsAutoPlaying(false);
  };

  const currentSlideData = heroSlides[currentSlide];

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Images with 3D Scenes */}
      {heroSlides.map((slide, index) => {
        const SceneComponent = slide.scene;
        return (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              index === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
          >
            {/* Background Image */}
            <div 
              className="absolute inset-0 bg-cover bg-center bg-no-repeat"
              style={{ backgroundImage: `url(${slide.image})` }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-primary/50 via-primary/30 to-secondary/40"></div>
            </div>
            
          </div>
        );
      })}

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 transform -translate-y-1/2 z-20 bg-background/20 backdrop-blur-sm hover:bg-background/30 rounded-full p-3 transition-all duration-300 hover:scale-110"
      >
        <ChevronLeft className="h-6 w-6 text-primary-foreground" />
      </button>
      
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 transform -translate-y-1/2 z-20 bg-background/20 backdrop-blur-sm hover:bg-background/30 rounded-full p-3 transition-all duration-300 hover:scale-110"
      >
        <ChevronRight className="h-6 w-6 text-primary-foreground" />
      </button>

      {/* Content */}
      <div className="relative z-10 text-center max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Location Badge */}
        <div className="inline-flex items-center gap-2 bg-background/10 backdrop-blur-sm rounded-full px-4 py-2 mb-6 animate-fade-in">
          <MapPin className="h-4 w-4 text-primary-foreground" />
          <span className="text-primary-foreground/90 text-sm">{currentSlideData.location}</span>
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-primary-foreground mb-6 animate-fade-in">
          {currentSlideData.title}
          <span className="block text-primary-foreground">
            {currentSlideData.subtitle}
          </span>
        </h1>
        
        <p className="text-xl sm:text-2xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto animate-fade-in">
          {currentSlideData.description}
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-scale-in">
          <Button variant="default" size="lg" className="text-lg px-8 py-4 bg-primary hover:bg-primary/90">
            <MapPin className="mr-2 h-5 w-5" />
            {currentSlideData.cta1}
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
          
          <Button variant="outline" size="lg" className="text-lg px-8 py-4 bg-background/10 border-primary-foreground/30 text-primary-foreground hover:bg-background/20">
            <Calendar className="mr-2 h-5 w-5" />
            {currentSlideData.cta2}
          </Button>
        </div>
      </div>

      {/* Slide Indicators */}
      <div className="absolute bottom-20 left-1/2 transform -translate-x-1/2 z-20">
        <div className="flex gap-3">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentSlide
                  ? 'bg-secondary w-8'
                  : 'bg-primary-foreground/40 hover:bg-primary-foreground/60'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Auto-play indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20">
        <div className="flex items-center gap-2 bg-background/10 backdrop-blur-sm rounded-full px-3 py-1">
          <div className={`w-2 h-2 rounded-full ${isAutoPlaying ? 'bg-accent animate-pulse' : 'bg-primary-foreground/40'}`}></div>
          <span className="text-xs text-primary-foreground/70">
            {isAutoPlaying ? 'Auto-playing' : 'Manual mode'}
          </span>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="absolute bottom-0 left-0 w-full h-1 bg-primary-foreground/20 z-20">
        <div 
          className="h-full bg-secondary transition-all duration-1000 ease-linear"
          style={{ 
            width: isAutoPlaying ? '100%' : `${((currentSlide + 1) / heroSlides.length) * 100}%`,
          }}
        ></div>
      </div>
    </section>
  );
};

export default HeroSection;