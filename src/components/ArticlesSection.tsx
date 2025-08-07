import React from 'react';
import { ArrowRight, Calendar, Clock, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import teaPlantation from '@/assets/tea-plantation.jpg';
import temple from '@/assets/temple.jpg';
import heroBeach from '@/assets/hero-beach.jpg';

const articles = [
  {
    id: 1,
    title: '10 Hidden Gems in Sri Lanka You Must Visit',
    excerpt: 'Discover lesser-known destinations that offer authentic experiences away from the crowds.',
    image: teaPlantation,
    author: 'Sarah Johnson',
    date: '2 days ago',
    readTime: '5 min read',
    category: 'Destinations',
    featured: true
  },
  {
    id: 2,
    title: 'The Ultimate Guide to Sri Lankan Tea Plantations',
    excerpt: 'Everything you need to know about visiting the beautiful hill country tea estates.',
    image: temple,
    author: 'Michael Chen',
    date: '5 days ago',
    readTime: '8 min read',
    category: 'Culture',
    featured: false
  },
  {
    id: 3,
    title: 'Best Beach Activities for Families in Sri Lanka',
    excerpt: 'Fun-filled activities and safe beaches perfect for family vacations.',
    image: heroBeach,
    author: 'Emily Rodriguez',
    date: '1 week ago',
    readTime: '6 min read',
    category: 'Family Travel',
    featured: false
  }
];

const ArticlesSection = () => {
  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Travel Articles & Tips
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Get inspired with our expert travel guides, local insights, and insider tips
          </p>
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {articles.map((article, index) => (
            <Card 
              key={article.id} 
              className={`group cursor-pointer overflow-hidden hover:shadow-card transition-all duration-300 hover:-translate-y-2 ${
                article.featured && index === 0 ? 'lg:col-span-2 lg:row-span-2' : ''
              }`}
            >
              <div className="relative overflow-hidden">
                <img
                  src={article.image}
                  alt={article.title}
                  className={`w-full object-cover group-hover:scale-110 transition-transform duration-300 ${
                    article.featured && index === 0 ? 'h-80' : 'h-48'
                  }`}
                />
                
                {/* Category Badge */}
                <div className="absolute top-4 left-4">
                  <Badge className="bg-primary text-primary-foreground">
                    {article.category}
                  </Badge>
                </div>

                {/* Featured Badge */}
                {article.featured && (
                  <div className="absolute top-4 right-4">
                    <Badge className="bg-secondary text-secondary-foreground font-semibold">
                      Featured
                    </Badge>
                  </div>
                )}

                <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              
              <CardContent className={`p-6 ${article.featured && index === 0 ? 'lg:p-8' : ''}`}>
                <h3 className={`font-semibold text-foreground mb-3 group-hover:text-primary transition-colors line-clamp-2 ${
                  article.featured && index === 0 ? 'text-2xl lg:text-3xl' : 'text-xl'
                }`}>
                  {article.title}
                </h3>
                
                <p className={`text-muted-foreground mb-4 line-clamp-3 ${
                  article.featured && index === 0 ? 'text-lg' : ''
                }`}>
                  {article.excerpt}
                </p>

                {/* Article Meta */}
                <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                  <div className="flex items-center gap-1">
                    <User className="h-4 w-4" />
                    {article.author}
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    {article.date}
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    {article.readTime}
                  </div>
                </div>
                
                <Button variant="ghost" size="sm" className="group-hover:bg-primary group-hover:text-primary-foreground p-0">
                  Read More
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <Button variant="cta" size="lg">
            Browse All Articles
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ArticlesSection;