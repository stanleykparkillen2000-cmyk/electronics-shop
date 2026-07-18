import { Card, CardContent } from '@/components/ui/card';
import { Shield, Truck, RotateCcw, Headphones, Award, Users, Globe, Zap } from 'lucide-react';

export const metadata = { title: 'About Us — TechRwanda' };

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-background">
      {/* Hero */}
      <section className="bg-primary/5 border-b border-border py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6">About TechRwanda</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            We are Rwanda&apos;s trusted destination for premium electronics. Since 2020, we have been
            connecting Rwandan customers with the latest technology from the world&apos;s top brands,
            right here in Kigali.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 border-b border-border">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { icon: Users, value: '10,000+', label: 'Happy Customers' },
              { icon: Globe, value: '5', label: 'Provinces Served' },
              { icon: Award, value: '100+', label: 'Premium Brands' },
              { icon: Zap, value: '2,000+', label: 'Products Available' },
            ].map(({ icon: Icon, value, label }) => (
              <div key={label} className="space-y-2">
                <Icon className="h-8 w-8 text-primary mx-auto" />
                <p className="text-3xl font-bold">{value}</p>
                <p className="text-muted-foreground">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-16 border-b border-border">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6">Our Mission</h2>
              <p className="text-muted-foreground mb-4">
                At TechRwanda, our mission is to make cutting-edge technology accessible to every Rwandan.
                We believe that great electronics should not be a luxury — they should be available
                to anyone who wants to enhance their life through technology.
              </p>
              <p className="text-muted-foreground">
                We carefully curate our product selection, working directly with manufacturers and
                authorized distributors to ensure every product we sell is genuine, high-quality,
                and backed by proper warranty support. We support payment via MTN MoMo, Airtel Money, and card.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: Shield, title: 'Authentic Products', desc: '100% genuine items from authorized sources' },
                { icon: Truck, title: 'Fast Delivery', desc: 'Free delivery on orders over RWF 100,000' },
                { icon: RotateCcw, title: 'Easy Returns', desc: '30-day hassle-free return policy' },
                { icon: Headphones, title: '24/7 Support', desc: 'Expert help whenever you need it' },
              ].map(({ icon: Icon, title, desc }) => (
                <Card key={title}>
                  <CardContent className="p-4">
                    <Icon className="h-6 w-6 text-primary mb-2" />
                    <h3 className="font-semibold mb-1">{title}</h3>
                    <p className="text-xs text-muted-foreground">{desc}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">Our Values</h2>
          <p className="text-muted-foreground mb-12 max-w-2xl mx-auto">
            Everything we do is guided by our core values of integrity, innovation, and customer-first thinking.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: 'Integrity', desc: 'We are honest and transparent in everything we do. No hidden fees, no fake reviews, no compromises on quality.' },
              { title: 'Innovation', desc: 'We stay ahead of technology trends to bring Rwandans the latest and greatest products.' },
              { title: 'Customer First', desc: 'Every decision we make starts with one question: how does this benefit our customers in Rwanda?' },
            ].map(({ title, desc }) => (
              <Card key={title}>
                <CardContent className="p-8">
                  <h3 className="text-xl font-bold mb-4">{title}</h3>
                  <p className="text-muted-foreground">{desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
