import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/supabase/server';
import { orderService } from '@/services/order';

export async function GET() {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });

    const orders = await orderService.getUserOrders(user.id);
    return NextResponse.json({ success: true, data: orders });
  } catch {
    return NextResponse.json({ success: false, error: 'Failed to fetch orders' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });

    const body = await request.json();
    const { items, totals, shippingAddressId, notes, guestAddress } = body;

    if (!items || !Array.isArray(items) || items.length === 0) {
      return NextResponse.json({ success: false, error: 'No items provided' }, { status: 400 });
    }

    const order = await orderService.createOrder(
      user.id,
      items,
      totals,
      shippingAddressId || null,
      notes,
      guestAddress
    );
    return NextResponse.json({ success: true, data: order }, { status: 201 });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to create order';
    console.error('Order creation error:', error);
    return NextResponse.json({ success: false, error: message }, { status: 400 });
  }
}
