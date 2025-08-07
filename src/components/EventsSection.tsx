import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Calendar, MapPin, Clock } from 'lucide-react';

const events = [
  {
    id: 1,
    name: "Esala Perahera",
    date: "July 25-Aug 3, 2024",
    image: "https://images.unsplash.com/photo-1426604966848-d7adac402bff",
    location: "Kandy",
    description: "Grand cultural procession with elephants and dancers",
    type: "Cultural Festival",
    timeLeft: "2 months"
  },
  {
    id: 2,
    name: "Galle Literary Festival",
    date: "January 18-22, 2024",
    image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
    location: "Galle Fort",
    description: "International literature and arts festival",
    type: "Literature",
    timeLeft: "6 months"
  },
  {
    id: 3,
    name: "Navam Perahera",
    date: "February 14-16, 2024",
    image: "https://images.unsplash.com/photo-1433086966358-54859d0ed716",
    location: "Colombo",
    description: "Buddhist festival with illuminated procession",
    type: "Religious Festival",
    timeLeft: "7 months"
  },
  {
    id: 4,
    name: "Colombo Fashion Week",
    date: "March 20-24, 2024",
    image: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21",
    location: "Colombo",
    description: "Premier fashion event showcasing local designers",
    type: "Fashion",
    timeLeft: "8 months"
  },
  {
    id: 5,
    name: "Kite Festival",
    date: "August 15-17, 2024",
    image: "https://images.unsplash.com/photo-1501854140801-50d01698950b",
    location: "Bentota",
    description: "Colorful kite flying festival by the beach",
    type: "Cultural Event",
    timeLeft: "3 months"
  },
  {
    id: 6,
    name: "Vel Festival",
    date: "September 5-7, 2024",
    image: "https://images.unsplash.com/photo-1615729947596-a598e5de0ab3",
    location: "Colombo",
    description: "Hindu religious festival with grand procession",
    type: "Religious Festival",
    timeLeft: "4 months"
  }
];

const EventsSection = () => {
  return (
    <section id="events" className="py-16 px-4 bg-gradient-to-b from-background to-muted/30">
      <div className="container mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl md:text-4xl font-bold text-primary">
            Events
          </h2>
        </div>

        <div className="flex overflow-x-auto gap-6 pb-4 scrollbar-hide">
          {events.map((event) => (
            <Card key={event.id} className="min-w-[300px] hover:shadow-xl transition-all duration-300 hover:scale-105 bg-card/50 backdrop-blur-sm border-primary/10">
              <CardContent className="p-0">
                <div className="relative">
                  <img 
                    src={event.image} 
                    alt={event.name}
                    className="w-full h-44 object-cover rounded-t-lg"
                  />
                  <div className="absolute top-4 right-4 bg-accent text-white px-3 py-1 rounded-full text-xs font-semibold">
                    {event.type}
                  </div>
                  <div className="absolute bottom-4 left-4 bg-black/70 text-white px-3 py-1 rounded-full text-xs">
                    📅 {event.timeLeft}
                  </div>
                </div>
                
                <div className="p-5">
                  <h3 className="text-lg font-bold mb-2 text-foreground line-clamp-1">{event.name}</h3>
                  
                  <div className="flex items-center gap-2 text-muted-foreground mb-2">
                    <Calendar className="w-4 h-4" />
                    <span className="text-sm">{event.date}</span>
                  </div>

                  <div className="flex items-center gap-2 text-muted-foreground mb-3">
                    <MapPin className="w-4 h-4" />
                    <span className="text-sm">{event.location}</span>
                  </div>

                  <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                    {event.description}
                  </p>

                  <div className="flex gap-2">
                    <Button variant="default" size="sm" className="flex-1 bg-primary hover:bg-primary/90">
                      View Details
                    </Button>
                    <Button variant="outline" size="sm" className="border-primary/20 hover:border-primary/40 hover:bg-primary/5">
                      📍
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
          
          <div className="min-w-[200px] flex items-center justify-center">
            <Button variant="outline" className="h-32 w-32 rounded-full flex flex-col items-center gap-2 border-primary/20 hover:border-primary/40 hover:bg-primary/5">
              <span className="text-sm font-medium">View More</span>
              <span className="text-xs text-muted-foreground">Events</span>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EventsSection;