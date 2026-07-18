'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { DollarSign, ShoppingBag, Users, Package } from 'lucide-react';
import { formatPrice } from '@/utils';

interface Stats {
  total_revenue: number;
  total_orders: number;
  total_customers: number;
  total_products: number;
  average_order_value: number;
  monthly_sales: Array<{ month: string; sales: number }>;
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetch('/api/admin/stats')
      .then((r) => r.json())
      .then((d) => { if (d.success) setStats(d.data); })
      .catch(() => {})
      .finally(() => setIsLoading(false));
  }, []);

  const statCards = stats
    ? [
        { title: 'Total Revenue', value: formatPrice(stats.total_revenue), icon: DollarSign, color: 'text-green-600' },
        { title: 'Total Orders', value: stats.total_orders.toString(), icon: ShoppingBag, color: 'text-blue-600' },
        { title: 'Customers', value: stats.total_customers.toString(), icon: Users, color: 'text-purple-600' },
        { title: 'Products', value: stats.total_products.toString(), icon: Package, color: 'text-orange-600' },
      ]
    : [];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground">Welcome back, Admin</p>
      </div>

      {isLoading ? (
        <div className="flex justify-center py-20">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary" />
        </div>
      ) : (
        <>
          {/* Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {statCards.map(({ title, value, icon: Icon, color }) => (
              <Card key={title}>
                <CardContent className="p-6 flex items-center gap-4">
                  <div className={`p-3 rounded-full bg-muted ${color}`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">{title}</p>
                    <p className="text-2xl font-bold">{value}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Revenue Chart */}
          {stats && stats.monthly_sales.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>Monthly Revenue</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={stats.monthly_sales}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis tickFormatter={(v) => formatPrice(Number(v))} />
                    <Tooltip formatter={(v) => formatPrice(Number(v))} />
                    <Bar dataKey="sales" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          )}

          {stats && (
            <Card>
              <CardContent className="p-6">
                <p className="text-sm text-muted-foreground">Average Order Value</p>
                <p className="text-3xl font-bold">{formatPrice(stats.average_order_value)}</p>
              </CardContent>
            </Card>
          )}
        </>
      )}
    </div>
  );
}
