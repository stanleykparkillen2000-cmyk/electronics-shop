import { createClient } from '@/supabase/server';
import { createClient as createBrowserClient } from '@/supabase/client';

export const authService = {
  async signUp(email: string, password: string, full_name: string) {
    const client = await createClient();

    const { data, error } = await client.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name,
        },
      },
    });

    if (error) throw error;
    return data;
  },

  async signIn(email: string, password: string) {
    const client = await createClient();

    const { data, error } = await client.auth.signInWithPassword({
      email,
      password,
    });

    if (error) throw error;
    return data;
  },

  async signOut() {
    const client = await createClient();

    const { error } = await client.auth.signOut();

    if (error) throw error;
  },

  async getCurrentUser() {
    const client = await createClient();

    const {
      data: { user },
      error,
    } = await client.auth.getUser();

    if (error) throw error;
    return user;
  },

  async getUserProfile(userId: string) {
    const client = await createClient();

    const { data, error } = await client
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .single();

    if (error) throw error;
    return data;
  },

  async updateProfile(userId: string, updates: { full_name?: string; phone?: string; bio?: string }) {
    const client = await createClient();

    const { data, error } = await client
      .from('profiles')
      .update(updates)
      .eq('id', userId)
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  async forgotPassword(email: string) {
    const client = await createClient();

    const { error } = await client.auth.resetPasswordForEmail(email, {
      redirectTo: `${process.env.NEXT_PUBLIC_API_URL}/auth/reset-password`,
    });

    if (error) throw error;
  },

  async resetPassword(password: string) {
    const client = await createClient();

    const { data, error } = await client.auth.updateUser({
      password,
    });

    if (error) throw error;
    return data;
  },

  async changePassword(oldPassword: string, newPassword: string) {
    const client = await createClient();

    // First, verify the old password by attempting to sign in
    const { data: authData } = await client.auth.getSession();
    if (!authData.session) {
      throw new Error('Not authenticated');
    }

    // Update to new password
    const { data, error } = await client.auth.updateUser({
      password: newPassword,
    });

    if (error) throw error;
    return data;
  },

  // Client-side methods
  getBrowserClient() {
    return createBrowserClient();
  },

  async getSessionClient() {
    const client = createBrowserClient();
    const { data } = await client.auth.getSession();
    return data.session;
  },
};
