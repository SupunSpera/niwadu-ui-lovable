import React from 'react';
import { ArrowRight, MapPin, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import teaPlantation from '@/assets/tea-plantation.jpg';
import temple from '@/assets/temple.jpg';
import heroBeach from '@/assets/hero-beach.jpg';

const destinations = [
  {
    id: 1,
    name: 'Ella Tea Country',
    location: 'Hill Country',
    image: 'https://images.unsplash.com/photo-1523712999610-f77fbcfc3843',
    rating: 4.8,
    description: 'Rolling tea plantations and breathtaking mountain views',
    price: 'From $89/night'
  },
  {
    id: 2,
    name: 'Ancient Temples',
    location: 'Kandy & Dambulla',
    image: 'https://images.unsplash.com/photo-1426604966848-d7adac402bff',
    rating: 4.9,
    description: 'Explore sacred temples and rich cultural heritage',
    price: 'From $65/night'
  },
  {
    id: 3,
    name: 'Golden Beaches',
    location: 'South Coast',
    image: 'https://images.unsplash.com/photo-1500375592092-40eb2168fd21',
    rating: 4.7,
    description: 'Pristine beaches with crystal clear waters',
    price: 'From $120/night'
  },
  {
    id: 4,
    name: 'Mountain Wildlife',
    location: 'Yala National Park',
    image: 'https://images.unsplash.com/photo-1472396961693-142e6e269027',
    rating: 4.6,
    description: 'Spot leopards, elephants and diverse wildlife',
    price: 'From $95/night'
  }
];

const DestinationsSection = () => {
  return (
    <section id="destinations" className="py-16 px-4 bg-gradient-to-b from-muted/30 to-background">
      <div className="container mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl md:text-4xl font-bold text-primary">
            Destinations
          </h2>
        </div>

        <div className="flex overflow-x-auto gap-6 pb-4 scrollbar-hide">
          {destinations.map((destination) => (
            <Card 
              key={destination.id} 
              className="min-w-[280px] hover:shadow-xl transition-all duration-300 hover:scale-105 bg-card/50 backdrop-blur-sm border-primary/10"
            >
              <div className="relative">
                <img 
                  src={destination.image} 
                  alt={destination.name}
                  className="w-full h-48 object-cover rounded-t-lg"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent rounded-t-lg" />
                <div className="absolute bottom-4 left-4 text-white">
                  <p className="text-sm opacity-90">{destination.location}</p>
                  <h3 className="text-lg font-bold">{destination.name}</h3>
                </div>
                <div className="absolute top-4 right-4 bg-white/90 text-orange-600 px-2 py-1 rounded-full text-sm font-bold flex items-center gap-1">
                  ⭐ {destination.rating}
                </div>
              </div>
              
              <CardContent className="p-5">
                <p className="text-muted-foreground mb-4 line-clamp-2 text-sm">
                  {destination.description}
                </p>
                
                <div className="flex items-center justify-between">
                  <div className="text-xl font-bold text-primary">
                    {destination.price}
                  </div>
                  <Button variant="default" size="sm" className="bg-primary hover:bg-primary/90">
                    View More
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
          
          <div className="min-w-[200px] flex items-center justify-center">
            <Button variant="outline" className="h-32 w-32 rounded-full flex flex-col items-center gap-2 border-primary/20 hover:border-primary/40 hover:bg-primary/5">
              <span className="text-sm font-medium">View More</span>
              <span className="text-xs text-muted-foreground">Destinations</span>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DestinationsSection;