import { createClient } from '@/supabase/server';
import { generateOrderNumber } from '@/utils';
import type { Order } from '@/types';

export const orderService = {
  async createOrder(
    userId: string,
    items: Array<{
      product_id: string;
      product_name: string;
      brand: string;
      price: number;
      quantity: number;
    }>,
    totals: {
      subtotal: number;
      tax: number;
      shipping: number;
      discount?: number;
    },
    shippingAddressId: string | null,
    notes?: string,
    guestAddress?: Record<string, string>
  ) {
    const client = await createClient();

    const orderNumber = generateOrderNumber();
    const total = totals.subtotal + totals.tax + totals.shipping - (totals.discount || 0);

    const orderInsert: Record<string, unknown> = {
      order_number: orderNumber,
      user_id: userId,
      subtotal: totals.subtotal,
      tax: totals.tax,
      shipping: totals.shipping,
      discount: totals.discount || 0,
      total,
      notes: notes || (guestAddress ? JSON.stringify(guestAddress) : null),
      status: 'pending',
      payment_status: 'pending',
    };

    // Only set shipping_address_id if it's a valid non-null value
    if (shippingAddressId) {
      orderInsert.shipping_address_id = shippingAddressId;
    }

    // Create order
    const { data: orderData, error: orderError } = await client
      .from('orders')
      .insert(orderInsert)
      .select()
      .single();

    if (orderError) throw orderError;

    // Create order items
    const orderItems = items.map((item) => ({
      order_id: orderData.id,
      product_id: item.product_id,
      product_name: item.product_name,
      brand: item.brand,
      price: item.price,
      quantity: item.quantity,
      subtotal: item.price * item.quantity,
    }));

    const { data: itemsData, error: itemsError } = await client
      .from('order_items')
      .insert(orderItems)
      .select();

    if (itemsError) throw itemsError;

    // Create payment record
    await client.from('payments').insert({
      order_id: orderData.id,
      user_id: userId,
      amount: total,
      status: 'pending',
    });

    return {
      ...orderData,
      items: itemsData,
    };
  },

  async getOrderById(orderId: string) {
    const client = await createClient();

    const { data: order, error: orderError } = await client
      .from('orders')
      .select('*')
      .eq('id', orderId)
      .single();

    if (orderError) throw orderError;

    const { data: items } = await client.from('order_items').select('*').eq('order_id', orderId);

    const { data: address } = await client
      .from('addresses')
      .select('*')
      .eq('id', order.shipping_address_id)
      .single();

    return {
      ...order,
      items: items || [],
      shipping_address: address,
    };
  },

  async getUserOrders(userId: string) {
    const client = await createClient();

    const { data, error } = await client
      .from('orders')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data as Order[];
  },

  async updateOrderStatus(orderId: string, status: string) {
    const client = await createClient();

    const { data, error } = await client
      .from('orders')
      .update({ status })
      .eq('id', orderId)
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  async updatePaymentStatus(orderId: string, paymentStatus: string) {
    const client = await createClient();

    const { data, error } = await client
      .from('orders')
      .update({ payment_status: paymentStatus })
      .eq('id', orderId)
      .select()
      .single();

    if (error) throw error;
    return data;
  },
};
