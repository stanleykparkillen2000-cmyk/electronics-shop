import { NextResponse } from 'next/server';
import { createClient } from '@/supabase/server';
import { createAdminClient } from '@/supabase/admin';

export async function GET() {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });

    const admin = createAdminClient();

    const [
      { count: totalOrders },
      { count: totalProducts },
      { count: totalCustomers },
      { data: revenueData },
    ] = await Promise.all([
      admin.from('orders').select('*', { count: 'exact', head: true }),
      admin.from('products').select('*', { count: 'exact', head: true }),
      admin.from('profiles').select('*', { count: 'exact', head: true }),
      admin.from('orders').select('total, created_at').eq('payment_status', 'completed'),
    ]);

    const totalRevenue = (revenueData || []).reduce((sum, o) => sum + (o.total || 0), 0);
    const avgOrderValue = totalOrders ? totalRevenue / totalOrders : 0;

    // Monthly sales (last 6 months)
    const monthlySales: Record<string, number> = {};
    (revenueData || []).forEach((order) => {
      const month = new Date(order.created_at).toLocaleString('default', { month: 'short', year: '2-digit' });
      monthlySales[month] = (monthlySales[month] || 0) + (order.total || 0);
    });

    return NextResponse.json({
      success: true,
      data: {
        total_revenue: totalRevenue,
        total_orders: totalOrders || 0,
        total_customers: totalCustomers || 0,
        total_products: totalProducts || 0,
        average_order_value: avgOrderValue,
        monthly_sales: Object.entries(monthlySales).map(([month, sales]) => ({ month, sales })),
      },
    });
  } catch {
    return NextResponse.json({ success: false, error: 'Failed to fetch stats' }, { status: 500 });
  }
}
