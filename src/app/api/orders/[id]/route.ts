import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/supabase/server';
import { orderService } from '@/services/order';

export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });

    const { id } = await params;
    const order = await orderService.getOrderById(id);
    return NextResponse.json({ success: true, data: order });
  } catch {
    return NextResponse.json({ success: false, error: 'Order not found' }, { status: 404 });
  }
}
