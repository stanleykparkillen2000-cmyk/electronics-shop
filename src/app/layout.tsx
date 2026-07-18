import type { Metadata } from 'next';
import { Providers } from './providers';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import './globals.css';

export const metadata: Metadata = {
  title: 'TechRwanda — Premium Electronics Store',
  description: 'Discover the latest gadgets, phones, laptops, and accessories from top brands. Delivered across Rwanda.',
  keywords: 'electronics Rwanda, phones Kigali, laptops Rwanda, tablets, gaming, headphones, smart home',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <Providers>
          <div className="flex flex-col min-h-screen">
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </Providers>
      </body>
    </html>
  );
}
