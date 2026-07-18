'use client';

import { Button } from '@/components/ui/button';

export default function Error({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <main className="min-h-screen flex items-center justify-center bg-background">
      <div className="text-center space-y-6 px-4">
        <h1 className="text-6xl font-bold text-destructive">500</h1>
        <h2 className="text-3xl font-semibold">Something went wrong</h2>
        <p className="text-muted-foreground max-w-md mx-auto">{error.message || 'An unexpected error occurred.'}</p>
        <Button onClick={reset}>Try Again</Button>
      </div>
    </main>
  );
}
