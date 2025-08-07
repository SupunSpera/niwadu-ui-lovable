import React from 'react';
import { Facebook, Instagram, Youtube, Twitter, Mail, Phone, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Footer = () => {
  return (
    <footer className="bg-foreground text-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Company Info */}
            <div className="space-y-4">
              <h3 className="text-2xl font-bold bg-tropical bg-clip-text text-transparent">
                Niwadu
              </h3>
              <p className="text-background/80 text-sm leading-relaxed">
                Your gateway to discovering the paradise of Sri Lanka. From pristine beaches to ancient temples, 
                we help you create unforgettable memories.
              </p>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm text-background/70">
                  <Mail className="h-4 w-4" />
                  hello@niwadu.com
                </div>
                <div className="flex items-center gap-2 text-sm text-background/70">
                  <Phone className="h-4 w-4" />
                  +94 11 234 5678
                </div>
                <div className="flex items-center gap-2 text-sm text-background/70">
                  <MapPin className="h-4 w-4" />
                  Colombo, Sri Lanka
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div className="space-y-4">
              <h4 className="text-lg font-semibold text-background">Quick Links</h4>
              <ul className="space-y-2">
                {['About Us', 'How It Works', 'Contact', 'Help Center', 'Careers'].map((link) => (
                  <li key={link}>
                    <a 
                      href="#" 
                      className="text-background/70 hover:text-background hover:text-primary transition-colors text-sm"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Destinations */}
            <div className="space-y-4">
              <h4 className="text-lg font-semibold text-background">Popular Destinations</h4>
              <ul className="space-y-2">
                {['Colombo', 'Kandy', 'Galle', 'Ella', 'Sigiriya', 'Bentota'].map((destination) => (
                  <li key={destination}>
                    <a 
                      href="#" 
                      className="text-background/70 hover:text-background hover:text-primary transition-colors text-sm"
                    >
                      {destination}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Legal & Social */}
            <div className="space-y-4">
              <h4 className="text-lg font-semibold text-background">Legal</h4>
              <ul className="space-y-2">
                {['Terms of Service', 'Privacy Policy', 'Cookie Policy', 'Refund Policy'].map((link) => (
                  <li key={link}>
                    <a 
                      href="#" 
                      className="text-background/70 hover:text-background hover:text-primary transition-colors text-sm"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
              
              {/* Social Media */}
              <div className="space-y-3 pt-4">
                <h5 className="text-sm font-medium text-background">Follow Us</h5>
                <div className="flex gap-3">
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="h-9 w-9 p-0 hover:bg-primary hover:text-primary-foreground transition-colors"
                  >
                    <Facebook className="h-4 w-4" />
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="h-9 w-9 p-0 hover:bg-primary hover:text-primary-foreground transition-colors"
                  >
                    <Instagram className="h-4 w-4" />
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="h-9 w-9 p-0 hover:bg-primary hover:text-primary-foreground transition-colors"
                  >
                    <Youtube className="h-4 w-4" />
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="h-9 w-9 p-0 hover:bg-primary hover:text-primary-foreground transition-colors"
                  >
                    <Twitter className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-background/20 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-background/60 text-sm text-center sm:text-left">
              © 2024 Niwadu.com. All rights reserved. Made with ❤️ in Sri Lanka
            </p>
            <div className="flex items-center gap-6 text-sm text-background/60">
              <span>🌟 Trusted by 15,000+ travelers</span>
              <span>🔒 Secure payments</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;