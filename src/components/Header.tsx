import React, { useState } from 'react';
import { Search, Menu, X, User, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50 border-b border-border shadow-card">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <h1 className="text-2xl font-bold bg-tropical bg-clip-text text-transparent">
              Niwadu
            </h1>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="/" className="text-foreground hover:text-primary transition-colors">
              Home
            </a>
            
            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center text-foreground hover:text-primary transition-colors">
                Destination
                <ChevronDown className="ml-1 h-4 w-4" />
              </DropdownMenuTrigger>
              <DropdownMenuContent className="bg-background border-border">
                <DropdownMenuItem>Colombo</DropdownMenuItem>
                <DropdownMenuItem>Kandy</DropdownMenuItem>
                <DropdownMenuItem>Galle</DropdownMenuItem>
                <DropdownMenuItem>Ella</DropdownMenuItem>
                <DropdownMenuItem>Sigiriya</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <a href="#tour-packages" className="text-foreground hover:text-primary transition-colors">
              Tour Packages
            </a>
            <a href="#activities" className="text-foreground hover:text-primary transition-colors">
              Activities
            </a>
            <a href="#events" className="text-foreground hover:text-primary transition-colors">
              Events
            </a>
          </nav>

          {/* Search and Auth */}
          <div className="hidden md:flex items-center space-x-4">
            <Button variant="ghost" size="sm">
              <Search className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="sm">
              <User className="h-4 w-4 mr-2" />
              Sign In
            </Button>
            <Button size="sm">Register</Button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-border animate-fade-in">
            <div className="flex flex-col space-y-4">
              <a href="/" className="text-foreground hover:text-primary transition-colors">
                Home
              </a>
              <a href="#destinations" className="text-foreground hover:text-primary transition-colors">
                Destination
              </a>
              <a href="#tour-packages" className="text-foreground hover:text-primary transition-colors">
                Tour Packages
              </a>
              <a href="#activities" className="text-foreground hover:text-primary transition-colors">
                Activities
              </a>
              <a href="#events" className="text-foreground hover:text-primary transition-colors">
                Events
              </a>
              <div className="pt-4 border-t border-border">
                <Button variant="outline" size="sm" className="w-full mb-2">
                  <User className="h-4 w-4 mr-2" />
                  Sign In
                </Button>
                <Button size="sm" className="w-full">
                  Register
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;