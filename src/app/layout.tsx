'use client';

import React from 'react';
import { Providers } from './providers';
import './globals.css';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="description" content="Modern Electronics Shop - Premium electronics store" />
        <title>Electronics Shop</title>
      </head>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
