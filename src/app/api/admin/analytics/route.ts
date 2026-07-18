import { NextResponse } from 'next/server';
import { createClient } from '@/supabase/server';
import { createAdminClient } from '@/supabase/admin';

export async function GET() {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });

    const admin = createAdminClient();
    const { data: orders } = await admin
      .from('orders')
      .select('total, created_at, status')
      .order('created_at', { ascending: true });

    const analytics: Record<string, { revenue: number; orders: number }> = {};
    (orders || []).forEach((order) => {
      const date = new Date(order.created_at).toISOString().split('T')[0];
      if (!analytics[date]) analytics[date] = { revenue: 0, orders: 0 };
      analytics[date].orders += 1;
      if (order.status !== 'cancelled') analytics[date].revenue += order.total || 0;
    });

    const data = Object.entries(analytics).map(([date, vals]) => ({ date, ...vals }));
    return NextResponse.json({ success: true, data });
  } catch {
    return NextResponse.json({ success: false, error: 'Failed to fetch analytics' }, { status: 500 });
  }
}
