import { createClient as createBrowserClient } from '@/supabase/client';

// All methods use the browser client so this service works in both
// client components and server components (via API routes).
export const authService = {
  async signUp(email: string, password: string, full_name: string) {
    const client = createBrowserClient();
    const { data, error } = await client.auth.signUp({
      email,
      password,
      options: { data: { full_name } },
    });
    if (error) throw error;
    return data;
  },

  async signIn(email: string, password: string) {
    const client = createBrowserClient();
    const { data, error } = await client.auth.signInWithPassword({ email, password });
    if (error) throw error;
    return data;
  },

  async signOut() {
    const client = createBrowserClient();
    const { error } = await client.auth.signOut();
    if (error) throw error;
  },

  async getCurrentUser() {
    const client = createBrowserClient();
    const { data: { user }, error } = await client.auth.getUser();
    if (error) throw error;
    return user;
  },

  async getUserProfile(userId: string) {
    const client = createBrowserClient();
    const { data, error } = await client
      .from('profiles')
      .select('*, roles(name)')
      .eq('id', userId)
      .single();
    if (error) throw error;
    if (!data) return null;
    const roleName = (data.roles as { name: string } | null)?.name ?? 'user';
    return { ...data, role: roleName } as unknown as import('@/types').User;
  },

  async updateProfile(userId: string, updates: { full_name?: string; phone?: string; bio?: string }) {
    const client = createBrowserClient();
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
    const client = createBrowserClient();
    const redirectTo = typeof window !== 'undefined'
      ? `${window.location.origin}/auth/reset-password`
      : `${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/auth/reset-password`;
    const { error } = await client.auth.resetPasswordForEmail(email, { redirectTo });
    if (error) throw error;
  },

  async resetPassword(password: string) {
    const client = createBrowserClient();
    const { data, error } = await client.auth.updateUser({ password });
    if (error) throw error;
    return data;
  },

  async changePassword(_oldPassword: string, newPassword: string) {
    const client = createBrowserClient();
    const { data: authData } = await client.auth.getSession();
    if (!authData.session) throw new Error('Not authenticated');
    const { data, error } = await client.auth.updateUser({ password: newPassword });
    if (error) throw error;
    return data;
  },

  getBrowserClient() {
    return createBrowserClient();
  },

  async getSessionClient() {
    const client = createBrowserClient();
    const { data } = await client.auth.getSession();
    return data.session;
  },
};
