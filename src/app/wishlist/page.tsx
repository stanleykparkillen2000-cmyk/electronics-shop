'use client';

import Link from 'next/link';
import { Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function WishlistPage() {
  return (
    <main className="min-h-screen bg-background flex items-center justify-center">
      <div className="text-center space-y-6 px-4">
        <Heart className="h-24 w-24 text-muted-foreground mx-auto" />
        <h1 className="text-3xl font-bold">Your Wishlist</h1>
        <p className="text-muted-foreground">Save your favourite products here.</p>
        <Link href="/products">
          <Button>Browse Products</Button>
        </Link>
      </div>
    </main>
  );
}
