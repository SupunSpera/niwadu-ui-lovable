import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Waves, Mountain, Camera, TreePine, Compass, Bike } from 'lucide-react';

const activities = [
  {
    id: 1,
    name: "Surfing",
    icon: Waves,
    description: "Ride the waves at Arugam Bay",
    type: "Water Sports",
    difficulty: "Beginner to Pro",
    image: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21"
  },
  {
    id: 2,
    name: "Hiking",
    icon: Mountain,
    description: "Trek through misty mountains",
    type: "Adventure",
    difficulty: "Moderate",
    image: "https://images.unsplash.com/photo-1501854140801-50d01698950b"
  },
  {
    id: 3,
    name: "Wildlife Photography",
    icon: Camera,
    description: "Capture elephants and leopards",
    type: "Wildlife",
    difficulty: "All Levels",
    image: "https://images.unsplash.com/photo-1472396961693-142e6e269027"
  },
  {
    id: 4,
    name: "Tea Plantation Tours",
    icon: TreePine,
    description: "Explore Ceylon tea gardens",
    type: "Cultural",
    difficulty: "Easy",
    image: "https://images.unsplash.com/photo-1523712999610-f77fbcfc3843"
  },
  {
    id: 5,
    name: "Cave Exploration",
    icon: Compass,
    description: "Discover ancient cave temples",
    type: "Adventure",
    difficulty: "Moderate",
    image: "https://images.unsplash.com/photo-1433086966358-54859d0ed716"
  },
  {
    id: 6,
    name: "Cycling",
    icon: Bike,
    description: "Bike through scenic routes",
    type: "Adventure",
    difficulty: "Easy to Hard",
    image: "https://images.unsplash.com/photo-1615729947596-a598e5de0ab3"
  }
];

const ActivitiesSection = () => {
  return (
    <section id="activities" className="py-16 px-4 bg-gradient-to-b from-muted/30 to-background">
      <div className="container mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl md:text-4xl font-bold text-primary">
            Activities
          </h2>
        </div>

        <div className="flex overflow-x-auto gap-6 pb-4 scrollbar-hide">
          {activities.map((activity) => {
            const IconComponent = activity.icon;
            return (
              <Card key={activity.id} className="min-w-[280px] hover:shadow-xl transition-all duration-300 hover:scale-105 bg-card/50 backdrop-blur-sm border-primary/10">
                <CardContent className="p-0">
                  <div className="relative">
                    <img 
                      src={activity.image} 
                      alt={activity.name}
                      className="w-full h-40 object-cover rounded-t-lg"
                    />
                    <div className="absolute top-4 left-4 bg-primary/90 text-white p-2 rounded-full">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <div className="absolute top-4 right-4 bg-accent text-white px-3 py-1 rounded-full text-xs font-semibold">
                      {activity.type}
                    </div>
                  </div>
                  
                  <div className="p-5">
                    <h3 className="text-lg font-bold mb-2 text-foreground">{activity.name}</h3>
                    
                    <p className="text-muted-foreground text-sm mb-3 line-clamp-2">
                      {activity.description}
                    </p>

                    <div className="flex items-center justify-between text-xs text-muted-foreground mb-4">
                      <span className="bg-muted px-2 py-1 rounded">
                        {activity.difficulty}
                      </span>
                    </div>

                    <Button variant="default" size="sm" className="w-full bg-primary hover:bg-primary/90">
                      Learn More
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
          
          <div className="min-w-[200px] flex items-center justify-center">
            <Button variant="outline" className="h-32 w-32 rounded-full flex flex-col items-center gap-2 border-primary/20 hover:border-primary/40 hover:bg-primary/5">
              <span className="text-sm font-medium">View More</span>
              <span className="text-xs text-muted-foreground">Activities</span>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ActivitiesSection;