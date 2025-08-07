import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Calendar, MapPin, Clock } from 'lucide-react';

const tourPackages = [
  {
    id: 1,
    destination: "Cultural Triangle",
    duration: "4D/3N",
    price: "$299",
    image: "https://images.unsplash.com/photo-1426604966848-d7adac402bff",
    highlights: ["Sigiriya", "Polonnaruwa", "Dambulla"],
    rating: 4.8
  },
  {
    id: 2,
    destination: "Hill Country Explorer",
    duration: "5D/4N", 
    price: "$399",
    image: "https://images.unsplash.com/photo-1523712999610-f77fbcfc3843",
    highlights: ["Kandy", "Ella", "Nuwara Eliya"],
    rating: 4.9
  },
  {
    id: 3,
    destination: "Southern Coast",
    duration: "3D/2N",
    price: "$249",
    image: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21",
    highlights: ["Galle", "Mirissa", "Unawatuna"],
    rating: 4.7
  },
  {
    id: 4,
    destination: "Wildlife Safari",
    duration: "4D/3N",
    price: "$459",
    image: "https://images.unsplash.com/photo-1472396961693-142e6e269027", 
    highlights: ["Yala", "Udawalawe", "Minneriya"],
    rating: 4.8
  },
  {
    id: 5,
    destination: "Tea Country Trek",
    duration: "6D/5N",
    price: "$549",
    image: "https://images.unsplash.com/photo-1501854140801-50d01698950b",
    highlights: ["Ella", "Haputale", "Bandarawela"],
    rating: 4.9
  }
];

const TourPackagesSection = () => {
  return (
    <section id="tour-packages" className="py-16 px-4 bg-gradient-to-b from-background to-muted/30">
      <div className="container mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl md:text-4xl font-bold text-primary">
            Tour Packages
          </h2>
        </div>

        <div className="flex overflow-x-auto gap-6 pb-4 scrollbar-hide">
          {tourPackages.map((pkg) => (
            <Card key={pkg.id} className="min-w-[300px] hover:shadow-xl transition-all duration-300 hover:scale-105 bg-card/50 backdrop-blur-sm border-primary/10">
              <CardContent className="p-0">
                <div className="relative">
                  <img 
                    src={pkg.image} 
                    alt={pkg.destination}
                    className="w-full h-48 object-cover rounded-t-lg"
                  />
                  <div className="absolute top-4 right-4 bg-accent text-white px-3 py-1 rounded-full text-sm font-semibold">
                    {pkg.duration}
                  </div>
                  <div className="absolute bottom-4 left-4 bg-black/60 text-white px-3 py-1 rounded-full text-sm">
                    ⭐ {pkg.rating}
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2 text-foreground">{pkg.destination}</h3>
                  
                  <div className="flex items-center gap-2 text-muted-foreground mb-3">
                    <Clock className="w-4 h-4" />
                    <span className="text-sm">{pkg.duration}</span>
                  </div>

                  <div className="flex flex-wrap gap-1 mb-4">
                    {pkg.highlights.map((highlight, index) => (
                      <span key={index} className="bg-primary/10 text-primary px-2 py-1 rounded text-xs">
                        {highlight}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="text-2xl font-bold text-primary">
                      {pkg.price}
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
              <span className="text-xs text-muted-foreground">Packages</span>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TourPackagesSection;