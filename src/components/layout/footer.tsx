'use client';

import React from 'react';
import Link from 'next/link';
import { Mail, MapPin, Phone } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

export function Footer() {
  return (
    <footer className="border-t border-border bg-muted/50">
      <div className="container mx-auto px-4 py-12">
        {/* Newsletter */}
        <div className="mb-12 rounded-lg bg-primary p-6 text-primary-foreground">
          <h3 className="text-2xl font-bold mb-4">Subscribe to Our Newsletter</h3>
          <p className="mb-6">Get the latest electronics updates and special offers delivered to your inbox.</p>
          <div className="flex gap-2">
            <Input placeholder="Enter your email" className="bg-white text-black" />
            <Button className="bg-white text-primary hover:bg-gray-100">Subscribe</Button>
          </div>
        </div>

        {/* Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Company */}
          <div>
            <h4 className="text-lg font-bold mb-4">ElectroShop</h4>
            <p className="text-sm text-muted-foreground mb-4">
              Your trusted source for premium electronics and gadgets.
            </p>
            <div className="flex flex-col gap-2 text-sm">
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                <span>123 Tech Street, City</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                <span>support@electroshop.com</span>
              </div>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h4 className="font-bold mb-4">Shop</h4>
            <nav className="flex flex-col gap-2 text-sm">
              <Link href="/products" className="hover:text-primary">
                All Products
              </Link>
              <Link href="/categories" className="hover:text-primary">
                Categories
              </Link>
              <Link href="/deals" className="hover:text-primary">
                Deals
              </Link>
              <Link href="/new" className="hover:text-primary">
                New Arrivals
              </Link>
            </nav>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-bold mb-4">Support</h4>
            <nav className="flex flex-col gap-2 text-sm">
              <Link href="/contact" className="hover:text-primary">
                Contact Us
              </Link>
              <Link href="/faq" className="hover:text-primary">
                FAQ
              </Link>
              <Link href="/shipping" className="hover:text-primary">
                Shipping Info
              </Link>
              <Link href="/returns" className="hover:text-primary">
                Returns
              </Link>
            </nav>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-bold mb-4">Legal</h4>
            <nav className="flex flex-col gap-2 text-sm">
              <Link href="/privacy" className="hover:text-primary">
                Privacy Policy
              </Link>
              <Link href="/terms" className="hover:text-primary">
                Terms of Service
              </Link>
              <Link href="/cookies" className="hover:text-primary">
                Cookie Policy
              </Link>
              <Link href="/sitemap" className="hover:text-primary">
                Sitemap
              </Link>
            </nav>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-border pt-8 flex flex-col md:flex-row items-center justify-between text-sm text-muted-foreground">
          <p>&copy; 2024 ElectroShop. All rights reserved.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <a href="#" className="hover:text-primary">
              Twitter
            </a>
            <a href="#" className="hover:text-primary">
              Facebook
            </a>
            <a href="#" className="hover:text-primary">
              Instagram
            </a>
            <a href="#" className="hover:text-primary">
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
