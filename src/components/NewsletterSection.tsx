import React, { useState } from 'react';
import { Mail, ArrowRight, Gift, MapPin, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';

const NewsletterSection = () => {
  const [email, setEmail] = useState('');
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      toast({
        title: "Welcome to Niwadu!",
        description: "Thank you for subscribing. You'll receive our best travel deals soon!",
      });
      setEmail('');
    }
  };

  return (
    <section className="py-16 bg-tropical relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-20 h-20 bg-secondary-light rounded-full animate-float"></div>
        <div className="absolute top-32 right-20 w-16 h-16 bg-primary-light rounded-full animate-float" style={{ animationDelay: '1s' }}></div>
        <div className="absolute bottom-20 left-1/4 w-12 h-12 bg-secondary rounded-full animate-float" style={{ animationDelay: '2s' }}></div>
        <div className="absolute bottom-32 right-1/3 w-24 h-24 bg-primary-light rounded-full animate-float" style={{ animationDelay: '0.5s' }}></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Icon */}
          <div className="inline-flex items-center justify-center w-16 h-16 bg-secondary rounded-full mb-6 animate-bounce">
            <Mail className="h-8 w-8 text-secondary-foreground" />
          </div>

          {/* Heading */}
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-primary-foreground mb-4">
            Get the Best Travel Deals in Sri Lanka
          </h2>
          
          <p className="text-xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
            Join thousands of travelers and be the first to know about exclusive offers, 
            hidden gems, and local experiences.
          </p>

          {/* Benefits */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
            <div className="flex items-center justify-center gap-3 bg-background/10 backdrop-blur-sm rounded-lg p-4">
              <Gift className="h-6 w-6 text-secondary-light" />
              <span className="text-primary-foreground font-medium">Exclusive Deals</span>
            </div>
            <div className="flex items-center justify-center gap-3 bg-background/10 backdrop-blur-sm rounded-lg p-4">
              <MapPin className="h-6 w-6 text-secondary-light" />
              <span className="text-primary-foreground font-medium">Hidden Gems</span>
            </div>
            <div className="flex items-center justify-center gap-3 bg-background/10 backdrop-blur-sm rounded-lg p-4">
              <Calendar className="h-6 w-6 text-secondary-light" />
              <span className="text-primary-foreground font-medium">Event Updates</span>
            </div>
          </div>

          {/* Newsletter Form */}
          <form onSubmit={handleSubmit} className="max-w-lg mx-auto">
            <div className="flex flex-col sm:flex-row gap-4">
              <Input
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 h-14 text-lg bg-background/90 backdrop-blur-sm border-primary-foreground/20 text-foreground placeholder:text-muted-foreground"
                required
              />
              <Button 
                type="submit" 
                variant="secondary" 
                size="lg" 
                className="h-14 px-8 text-lg font-semibold hover:shadow-warm hover:scale-105 transition-all duration-300"
              >
                Subscribe
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
          </form>

          {/* Trust Indicators */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-6 text-primary-foreground/80">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-accent-solid rounded-full"></div>
              <span className="text-sm">No spam, ever</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-accent-solid rounded-full"></div>
              <span className="text-sm">Unsubscribe anytime</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-accent-solid rounded-full"></div>
              <span className="text-sm">Weekly updates</span>
            </div>
          </div>

          {/* Social Proof */}
          <div className="mt-6">
            <p className="text-primary-foreground/70 text-sm">
              Join <span className="font-semibold text-secondary-light">15,000+</span> travelers already subscribed
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NewsletterSection;