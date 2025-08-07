import React from 'react';
import { ArrowRight, MapPin, Wifi, Car, Utensils, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import luxuryHotel from '@/assets/luxury-hotel.jpg';

const hotelDeals = [
  {
    id: 1,
    name: 'Ocean Paradise Resort',
    location: 'Bentota Beach',
    image: luxuryHotel,
    originalPrice: 180,
    dealPrice: 126,
    discount: '30% OFF',
    rating: 4.8,
    reviews: 324,
    amenities: ['Free WiFi', 'Pool', 'Restaurant', 'Parking'],
    badge: 'Limited Time',
    description: 'Luxury beachfront resort with infinity pool and spa services'
  },
  {
    id: 2,
    name: 'Hill Country Retreat',
    location: 'Nuwara Eliya',
    image: luxuryHotel,
    originalPrice: 120,
    dealPrice: 84,
    discount: '30% OFF',
    rating: 4.6,
    reviews: 189,
    amenities: ['Free WiFi', 'Restaurant', 'Garden', 'Tea Tours'],
    badge: 'Best Value',
    description: 'Cozy mountain retreat surrounded by tea plantations'
  },
  {
    id: 3,
    name: 'Cultural Heritage Hotel',
    location: 'Kandy City',
    image: luxuryHotel,
    originalPrice: 95,
    dealPrice: 71,
    discount: '25% OFF',
    rating: 4.7,
    reviews: 256,
    amenities: ['Free WiFi', 'Restaurant', 'Cultural Shows', 'Temple Tours'],
    badge: 'Popular',
    description: 'Traditional hotel near the Temple of the Tooth'
  }
];

const amenityIcons = {
  'Free WiFi': Wifi,
  'Pool': '🏊',
  'Restaurant': Utensils,
  'Parking': Car,
  'Garden': '🌺',
  'Tea Tours': '🫖',
  'Cultural Shows': '🎭',
  'Temple Tours': '🏛️'
};

const HotelDealsSection = () => {
  return (
    <section className="py-16 bg-accent">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Exclusive Hotel Deals
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Save big on your next staycation with our handpicked hotel partners across Sri Lanka
          </p>
        </div>

        {/* Hotel Deals Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {hotelDeals.map((hotel) => (
            <Card key={hotel.id} className="group cursor-pointer overflow-hidden hover:shadow-warm transition-all duration-300 hover:-translate-y-2 bg-background">
              <div className="relative overflow-hidden">
                <img
                  src={hotel.image}
                  alt={hotel.name}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                
                {/* Badge */}
                <div className="absolute top-4 left-4">
                  <Badge className="bg-secondary text-secondary-foreground font-semibold">
                    {hotel.badge}
                  </Badge>
                </div>
                
                {/* Discount Badge */}
                <div className="absolute top-4 right-4">
                  <Badge className="bg-accent-solid text-background font-bold">
                    {hotel.discount}
                  </Badge>
                </div>

                <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              
              <CardContent className="p-6">
                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                  <MapPin className="h-4 w-4" />
                  {hotel.location}
                </div>
                
                <h3 className="text-xl font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                  {hotel.name}
                </h3>
                
                <p className="text-muted-foreground mb-4 text-sm">
                  {hotel.description}
                </p>

                {/* Rating */}
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-secondary text-secondary" />
                    <span className="font-medium">{hotel.rating}</span>
                  </div>
                  <span className="text-sm text-muted-foreground">
                    ({hotel.reviews} reviews)
                  </span>
                </div>

                {/* Amenities */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {hotel.amenities.slice(0, 3).map((amenity) => (
                    <Badge key={amenity} variant="outline" className="text-xs">
                      {amenity}
                    </Badge>
                  ))}
                  {hotel.amenities.length > 3 && (
                    <Badge variant="outline" className="text-xs">
                      +{hotel.amenities.length - 3} more
                    </Badge>
                  )}
                </div>
                
                {/* Price and CTA */}
                <div className="flex items-center justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-2xl font-bold text-primary">
                        ${hotel.dealPrice}
                      </span>
                      <span className="text-sm text-muted-foreground line-through">
                        ${hotel.originalPrice}
                      </span>
                    </div>
                    <span className="text-sm text-muted-foreground">per night</span>
                  </div>
                  
                  <Button variant="secondary" size="sm" className="group-hover:bg-primary group-hover:text-primary-foreground">
                    Book Now
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <Button variant="cta" size="lg">
            View All Hotel Deals
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default HotelDealsSection;