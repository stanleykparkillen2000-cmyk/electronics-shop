import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight, Zap, Shield, Truck, RotateCcw } from 'lucide-react';

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="border-b border-border py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="space-y-6">
              <h1 className="text-5xl md:text-6xl font-bold leading-tight">
                Premium Electronics Delivered Across Rwanda
              </h1>
              <p className="text-xl text-muted-foreground">
                Discover the latest gadgets, phones, laptops, and accessories from top brands. Fast delivery to Kigali and all provinces.
              </p>
              <div className="flex gap-4">
                <Link href="/products">
                  <Button size="lg">
                    Shop Now <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/about">
                  <Button size="lg" variant="outline">
                    Learn More
                  </Button>
                </Link>
              </div>
            </div>
            <div className="bg-gradient-to-br from-primary/20 to-primary/5 rounded-lg h-96 flex items-center justify-center">
              <div className="text-6xl">📱💻</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 border-b border-border">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold mb-12 text-center">Why Choose Us</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Zap, title: 'Fast Delivery', description: 'Free delivery on orders over RWF 100,000' },
              { icon: Shield, title: 'Secure Payment', description: 'Pay with MTN MoMo, Airtel Money or card' },
              { icon: Truck, title: 'Easy Returns', description: '30-day money-back guarantee' },
              { icon: RotateCcw, title: '24/7 Support', description: 'Customer support available anytime' },
            ].map((feature, i) => {
              const Icon = feature.icon;
              return (
                <Card key={i}>
                  <CardHeader>
                    <Icon className="h-8 w-8 text-primary mb-2" />
                    <CardTitle>{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20 border-b border-border">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold mb-12">Popular Categories</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {['Phones', 'Laptops', 'Tablets', 'Gaming', 'Headphones'].map((category) => (
              <Link key={category} href={`/products?category=${category.toLowerCase()}`}>
                <Card className="hover:border-primary transition-colors cursor-pointer h-full">
                  <CardContent className="p-6 flex items-center justify-center h-full text-center">
                    <div>
                      <div className="text-3xl mb-2">📦</div>
                      <h3 className="font-semibold">{category}</h3>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary/5">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to upgrade your tech?</h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Browse our extensive collection of electronics and find exactly what you need.
          </p>
          <Link href="/products">
            <Button size="lg">Start Shopping</Button>
          </Link>
        </div>
      </section>
    </main>
  );
}
