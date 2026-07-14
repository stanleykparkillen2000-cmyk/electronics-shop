import { createClient } from '@/supabase/server';
import type { CartItem } from '@/types';

export const cartService = {
  async getOrCreateCart(userId: string) {
    const client = await createClient();

    let cart = await client
      .from('shopping_cart')
      .select('*')
      .eq('user_id', userId)
      .single();

    if (cart.error && cart.error.code === 'PGRST116') {
      // Cart doesn't exist, create it
      const { data, error } = await client
        .from('shopping_cart')
        .insert({ user_id: userId })
        .select()
        .single();

      if (error) throw error;
      return data;
    }

    if (cart.error) throw cart.error;
    return cart.data;
  },

  async getCartItems(userId: string) {
    const client = await createClient();

    const cart = await this.getOrCreateCart(userId);

    const { data, error } = await client
      .from('cart_items')
      .select('*, product_id, quantity')
      .eq('cart_id', cart.id);

    if (error) throw error;
    return data;
  },

  async addToCart(userId: string, productId: string, quantity: number) {
    const client = await createClient();

    const cart = await this.getOrCreateCart(userId);

    // Check if product already exists in cart
    const { data: existing } = await client
      .from('cart_items')
      .select('*')
      .eq('cart_id', cart.id)
      .eq('product_id', productId)
      .single();

    if (existing) {
      // Update quantity
      const { data, error } = await client
        .from('cart_items')
        .update({ quantity: existing.quantity + quantity })
        .eq('id', existing.id)
        .select()
        .single();

      if (error) throw error;
      return data;
    }

    // Add new item
    const { data, error } = await client
      .from('cart_items')
      .insert({
        cart_id: cart.id,
        product_id: productId,
        quantity,
      })
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  async updateCartItemQuantity(cartItemId: string, quantity: number) {
    const client = await createClient();

    if (quantity <= 0) {
      // Remove item if quantity is 0 or less
      return this.removeFromCart(cartItemId);
    }

    const { data, error } = await client
      .from('cart_items')
      .update({ quantity })
      .eq('id', cartItemId)
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  async removeFromCart(cartItemId: string) {
    const client = await createClient();

    const { error } = await client.from('cart_items').delete().eq('id', cartItemId);

    if (error) throw error;
  },

  async clearCart(userId: string) {
    const client = await createClient();

    const cart = await this.getOrCreateCart(userId);

    const { error } = await client.from('cart_items').delete().eq('cart_id', cart.id);

    if (error) throw error;
  },

  async getCartTotal(userId: string) {
    const client = await createClient();

    const { data, error } = await client.rpc('calculate_cart_total', { user_id: userId });

    if (error) throw error;
    return data;
  },
};
