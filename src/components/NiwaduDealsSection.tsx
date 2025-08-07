import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { MapPin, Star, Wifi, Car, Coffee, Waves } from 'lucide-react';

const deals = [
  {
    id: 1,
    hotelName: "Shangri-La Colombo",
    location: "Colombo 02",
    originalPrice: "$450",
    discountedPrice: "$315",
    discount: "30% OFF",
    image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
    rating: 4.8,
    reviews: 1240,
    amenities: [Wifi, Car, Coffee],
    offer: "Free breakfast + Spa credit"
  },
  {
    id: 2,
    hotelName: "Cinnamon Grand",
    location: "Colombo 03",
    originalPrice: "$380",
    discountedPrice: "$266",
    discount: "30% OFF",
    image: "https://images.unsplash.com/photo-1433086966358-54859d0ed716",
    rating: 4.7,
    reviews: 980,
    amenities: [Wifi, Waves, Coffee],
    offer: "Pool access + Late checkout"
  },
  {
    id: 3,
    hotelName: "Galle Face Hotel",
    location: "Colombo 03",
    originalPrice: "$320",
    discountedPrice: "$256",
    discount: "20% OFF",
    image: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21",
    rating: 4.6,
    reviews: 750,
    amenities: [Wifi, Car, Waves],
    offer: "Heritage experience package"
  },
  {
    id: 4,
    hotelName: "Grand Oriental Hotel",
    location: "Colombo 01",
    originalPrice: "$280",
    discountedPrice: "$196",
    discount: "30% OFF",
    image: "https://images.unsplash.com/photo-1615729947596-a598e5de0ab3",
    rating: 4.5,
    reviews: 650,
    amenities: [Wifi, Coffee, Car],
    offer: "City tour + Welcome drink"
  },
  {
    id: 5,
    hotelName: "Marino Beach Colombo",
    location: "Colombo 15",
    originalPrice: "$350",
    discountedPrice: "$245",
    discount: "30% OFF",
    image: "https://images.unsplash.com/photo-1501854140801-50d01698950b",
    rating: 4.7,
    reviews: 890,
    amenities: [Wifi, Waves, Coffee],
    offer: "Beach access + Sunset dinner"
  }
];

const totalDeals = 25;
const totalHotels = 10;

const NiwaduDealsSection = () => {
  return (
    <section className="py-16 px-4 bg-gradient-to-b from-muted/30 to-background">
      <div className="container mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-primary">
              Niwadu Deals
            </h2>
            <p className="text-muted-foreground mt-2">
              {totalDeals} deals from {totalHotels} hotels
            </p>
          </div>
        </div>

        <div className="flex overflow-x-auto gap-6 pb-4 scrollbar-hide">
          {deals.map((deal) => (
            <Card key={deal.id} className="min-w-[320px] hover:shadow-xl transition-all duration-300 hover:scale-105 bg-card/50 backdrop-blur-sm border-primary/10">
              <CardContent className="p-0">
                <div className="relative">
                  <img 
                    src={deal.image} 
                    alt={deal.hotelName}
                    className="w-full h-48 object-cover rounded-t-lg"
                  />
                  <Badge className="absolute top-4 right-4 bg-destructive hover:bg-destructive">
                    {deal.discount}
                  </Badge>
                  <div className="absolute bottom-4 left-4 bg-black/70 text-white px-2 py-1 rounded text-sm flex items-center gap-1">
                    <Star className="w-3 h-3 fill-current" />
                    {deal.rating} ({deal.reviews})
                  </div>
                </div>
                
                <div className="p-5">
                  <h3 className="text-lg font-bold mb-1 text-foreground">{deal.hotelName}</h3>
                  
                  <div className="flex items-center gap-1 text-muted-foreground mb-3">
                    <MapPin className="w-4 h-4" />
                    <span className="text-sm">{deal.location}</span>
                  </div>

                  <div className="flex items-center gap-3 mb-3">
                    {deal.amenities.map((Amenity, index) => (
                      <Amenity key={index} className="w-4 h-4 text-primary" />
                    ))}
                  </div>

                  <div className="bg-primary/5 border border-primary/20 rounded-lg p-3 mb-4">
                    <p className="text-sm text-primary font-medium">{deal.offer}</p>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex flex-col">
                      <div className="flex items-center gap-2">
                        <span className="text-sm text-muted-foreground line-through">
                          {deal.originalPrice}
                        </span>
                        <span className="text-xl font-bold text-primary">
                          {deal.discountedPrice}
                        </span>
                      </div>
                      <span className="text-xs text-muted-foreground">per night</span>
                    </div>
                    <Button variant="default" size="sm" className="bg-primary hover:bg-primary/90">
                      Book Now
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
          
          <div className="min-w-[200px] flex items-center justify-center">
            <Button variant="outline" className="h-32 w-32 rounded-full flex flex-col items-center gap-2 border-primary/20 hover:border-primary/40 hover:bg-primary/5">
              <span className="text-sm font-medium">View More</span>
              <span className="text-xs text-muted-foreground">Deals</span>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NiwaduDealsSection;