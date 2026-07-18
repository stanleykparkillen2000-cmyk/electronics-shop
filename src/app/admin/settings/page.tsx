'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Switch } from '@/components/ui/switch';
import { toast } from 'sonner';

export default function AdminSettingsPage() {
  return (
    <div className="space-y-6 max-w-2xl">
      <h1 className="text-3xl font-bold">Settings</h1>

      <Card>
        <CardHeader><CardTitle>Store Information</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>Store Name</Label>
            <Input defaultValue="TechRwanda" />
          </div>
          <div className="space-y-2">
            <Label>Support Email</Label>
            <Input defaultValue="support@techrwanda.rw" type="email" />
          </div>
          <div className="space-y-2">
            <Label>Support Phone</Label>
            <Input defaultValue="+250 788 123 456" />
          </div>
          <Button onClick={() => toast.success('Settings saved')}>Save Changes</Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle>Order Settings</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>VAT Rate (%)</Label>
            <Input defaultValue="18" type="number" />
          </div>
          <div className="space-y-2">
            <Label>Shipping Cost (RWF)</Label>
            <Input defaultValue="5000" type="number" />
          </div>
          <div className="space-y-2">
            <Label>Free Shipping Threshold (RWF)</Label>
            <Input defaultValue="100000" type="number" />
          </div>
          <Button onClick={() => toast.success('Order settings saved')}>Save Changes</Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle>Notifications</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          {[
            { label: 'New Order Notifications', defaultChecked: true },
            { label: 'Low Stock Alerts', defaultChecked: true },
            { label: 'Customer Registration Alerts', defaultChecked: false },
          ].map(({ label, defaultChecked }) => (
            <div key={label} className="flex items-center justify-between">
              <Label>{label}</Label>
              <Switch defaultChecked={defaultChecked} />
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
