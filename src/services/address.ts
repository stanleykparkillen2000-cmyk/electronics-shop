import { createClient } from '@/supabase/server';
import type { Address } from '@/types';

export const addressService = {
  async createAddress(userId: string, address: Omit<Address, 'id' | 'created_at' | 'updated_at'>) {
    const client = await createClient();

    // If this is marked as default, unset other defaults
    if (address.is_default) {
      await client
        .from('addresses')
        .update({ is_default: false })
        .eq('user_id', userId)
        .eq('is_default', true);
    }

    const { data, error } = await client
      .from('addresses')
      .insert({
        ...address,
        user_id: userId,
      })
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  async getAddresses(userId: string) {
    const client = await createClient();

    const { data, error } = await client
      .from('addresses')
      .select('*')
      .eq('user_id', userId)
      .order('is_default', { ascending: false });

    if (error) throw error;
    return data as Address[];
  },

  async getAddressById(addressId: string) {
    const client = await createClient();

    const { data, error } = await client
      .from('addresses')
      .select('*')
      .eq('id', addressId)
      .single();

    if (error) throw error;
    return data as Address;
  },

  async updateAddress(addressId: string, updates: Partial<Address>) {
    const client = await createClient();

    const { data: currentAddress } = await client
      .from('addresses')
      .select('user_id')
      .eq('id', addressId)
      .single();

    // If setting as default, unset others
    if (updates.is_default && currentAddress) {
      await client
        .from('addresses')
        .update({ is_default: false })
        .eq('user_id', currentAddress.user_id)
        .eq('is_default', true);
    }

    const { data, error } = await client
      .from('addresses')
      .update(updates)
      .eq('id', addressId)
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  async deleteAddress(addressId: string) {
    const client = await createClient();

    const { error } = await client.from('addresses').delete().eq('id', addressId);

    if (error) throw error;
  },

  async getDefaultAddress(userId: string) {
    const client = await createClient();

    const { data, error } = await client
      .from('addresses')
      .select('*')
      .eq('user_id', userId)
      .eq('is_default', true)
      .single();

    if (error && error.code !== 'PGRST116') throw error;
    return data;
  },
};
