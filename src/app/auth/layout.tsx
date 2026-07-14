import type { ReactNode } from 'react';

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="bg-card/80 backdrop-blur-sm border border-border rounded-lg shadow-lg p-8">
          {children}
        </div>
      </div>
    </div>
  );
}
