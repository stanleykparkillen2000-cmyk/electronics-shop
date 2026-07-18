import Link from 'next/link';
import { CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default async function OrderConfirmationPage({
  searchParams,
}: {
  searchParams: Promise<{ order?: string }>;
}) {
  const { order } = await searchParams;

  return (
    <main className="min-h-screen bg-background flex items-center justify-center">
      <div className="text-center space-y-6 px-4 max-w-lg">
        <CheckCircle className="h-24 w-24 text-green-500 mx-auto" />
        <h1 className="text-4xl font-bold">Order Confirmed!</h1>
        <p className="text-muted-foreground text-lg">
          Thank you for your purchase. Your order has been placed successfully.
        </p>
        <div className="bg-card border border-border rounded-lg p-6 text-left space-y-3">
          {order && (
            <div className="flex justify-between">
              <span className="text-muted-foreground">Order Number</span>
              <span className="font-semibold">{order}</span>
            </div>
          )}
          <div className="flex justify-between">
            <span className="text-muted-foreground">Status</span>
            <span className="font-semibold text-green-600">Confirmed</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Payment</span>
            <span className="font-semibold">Simulated (Demo)</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Estimated Delivery</span>
            <span className="font-semibold">1–3 Business Days</span>
          </div>
        </div>
        <p className="text-sm text-muted-foreground">
          A confirmation email has been sent to your registered email address.
        </p>
        <div className="flex gap-4 justify-center">
          <Link href="/orders">
            <Button>View Orders</Button>
          </Link>
          <Link href="/products">
            <Button variant="outline">Continue Shopping</Button>
          </Link>
        </div>
      </div>
    </main>
  );
}
