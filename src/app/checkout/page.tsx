'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { CheckoutSchema, type CheckoutInput } from '@/utils/validation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Separator } from '@/components/ui/separator';
import { useCartStore } from '@/store/cart';
import { formatPrice } from '@/utils';
import { toast } from 'sonner';
import Link from 'next/link';
import { ShoppingBag } from 'lucide-react';

export default function CheckoutPage() {
  const router = useRouter();
  const { items, getSubtotal, getTax, getShipping, getTotal, clearCart } = useCartStore();
  const [isLoading, setIsLoading] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm<CheckoutInput>({
    resolver: zodResolver(CheckoutSchema),
  });

  const subtotal = getSubtotal();
  const tax = getTax();
  const shipping = getShipping();
  const total = getTotal();

  if (items.length === 0) {
    return (
      <main className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center space-y-4">
          <ShoppingBag className="h-16 w-16 text-muted-foreground mx-auto" />
          <h1 className="text-2xl font-bold">Your cart is empty</h1>
          <Link href="/products"><Button>Browse Products</Button></Link>
        </div>
      </main>
    );
  }

  const onSubmit = async (data: CheckoutInput) => {
    setIsLoading(true);
    try {
      // Save address first
      const addressRes = await fetch('/api/addresses', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          full_name: data.full_name,
          email: data.email,
          phone: data.phone,
          street_address: data.street_address,
          city: data.city,
          state: data.state,
          postal_code: data.postal_code,
          country: data.country,
          is_default: true,
        }),
      });

      const addressData = await addressRes.json();

      if (!addressData.success) {
        // Guest checkout — create order without address ID
        const orderRes = await fetch('/api/orders', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            items: items.map((item) => ({
              product_id: item.product_id,
              product_name: item.name,
              brand: '',
              price: item.discount_price ?? item.price,
              quantity: item.quantity,
            })),
            totals: { subtotal, tax, shipping },
            shippingAddressId: null,
            notes: data.notes,
            guestAddress: data,
          }),
        });
        const orderData = await orderRes.json();
        if (orderData.success) {
          clearCart();
          router.push(`/order-confirmation?order=${orderData.data.order_number}`);
          return;
        }
      }

      const orderRes = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items: items.map((item) => ({
            product_id: item.product_id,
            product_name: item.name,
            brand: '',
            price: item.discount_price ?? item.price,
            quantity: item.quantity,
          })),
          totals: { subtotal, tax, shipping },
          shippingAddressId: addressData.data?.id || null,
          notes: data.notes,
        }),
      });

      const orderData = await orderRes.json();
      if (orderData.success) {
        clearCart();
        router.push(`/order-confirmation?order=${orderData.data.order_number}`);
      } else {
        toast.error(orderData.error || 'Failed to place order');
      }
    } catch {
      toast.error('Failed to place order. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-8">Checkout</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Checkout Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div className="bg-card border border-border rounded-lg p-6">
                <h2 className="text-xl font-bold mb-6">Shipping Information</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2 space-y-2">
                    <Label htmlFor="full_name">Full Name *</Label>
                    <Input id="full_name" placeholder="John Doe" {...register('full_name')} />
                    {errors.full_name && <p className="text-sm text-destructive">{errors.full_name.message}</p>}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email *</Label>
                    <Input id="email" type="email" placeholder="you@example.com" {...register('email')} />
                    {errors.email && <p className="text-sm text-destructive">{errors.email.message}</p>}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone *</Label>
                    <Input id="phone" placeholder="+250 7XX XXX XXX" {...register('phone')} />
                    {errors.phone && <p className="text-sm text-destructive">{errors.phone.message}</p>}
                  </div>
                  <div className="sm:col-span-2 space-y-2">
                    <Label htmlFor="street_address">Street Address *</Label>
                    <Input id="street_address" placeholder="123 Main St" {...register('street_address')} />
                    {errors.street_address && <p className="text-sm text-destructive">{errors.street_address.message}</p>}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="city">City *</Label>
                    <Input id="city" placeholder="e.g. Kigali" {...register('city')} />
                    {errors.city && <p className="text-sm text-destructive">{errors.city.message}</p>}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="state">District *</Label>
                    <Input id="state" placeholder="e.g. Gasabo" {...register('state')} />
                    {errors.state && <p className="text-sm text-destructive">{errors.state.message}</p>}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="postal_code">Postal Code</Label>
                    <Input id="postal_code" placeholder="Optional" {...register('postal_code')} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="country">Country *</Label>
                    <Input id="country" defaultValue="Rwanda" {...register('country')} />
                    {errors.country && <p className="text-sm text-destructive">{errors.country.message}</p>}
                  </div>
                  <div className="sm:col-span-2 space-y-2">
                    <Label htmlFor="notes">Order Notes (optional)</Label>
                    <Textarea id="notes" placeholder="Any special instructions..." {...register('notes')} />
                  </div>
                </div>
              </div>

              {/* Payment Notice */}
              <div className="bg-card border border-border rounded-lg p-6">
                <h2 className="text-xl font-bold mb-4">Payment</h2>
                <div className="bg-muted rounded-lg p-4 text-sm text-muted-foreground">
                  <p className="font-medium text-foreground mb-1">Simulated Payment</p>
                  <p>This is a demo store. No real payment is required. In production, payments would be processed via MTN MoMo, Airtel Money, or card. Your order will be placed immediately upon submission.</p>
                </div>
              </div>

              <Button type="submit" className="w-full" size="lg" disabled={isLoading}>
                {isLoading ? 'Placing Order...' : `Place Order — ${formatPrice(total)}`}
              </Button>
            </form>
          </div>

          {/* Order Summary */}
          <div>
            <div className="bg-card border border-border rounded-lg p-6 sticky top-4">
              <h2 className="text-xl font-bold mb-4">Order Summary</h2>
              <div className="space-y-3 mb-4">
                {items.map((item) => (
                  <div key={item.product_id} className="flex justify-between text-sm">
                    <span className="truncate flex-1 mr-2">{item.name} × {item.quantity}</span>
                    <span className="shrink-0">{formatPrice((item.discount_price ?? item.price) * item.quantity)}</span>
                  </div>
                ))}
              </div>
              <Separator className="my-4" />
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Tax</span>
                  <span>{formatPrice(tax)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Shipping</span>
                  <span>{shipping === 0 ? 'Free' : formatPrice(shipping)}</span>
                </div>
              </div>
              <Separator className="my-4" />
              <p className="text-xs text-muted-foreground mb-4">Free delivery on orders over RWF 100,000. VAT (18%) included.</p>
              <div className="flex justify-between font-bold text-lg">
                <span>Total</span>
                <span>{formatPrice(total)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
