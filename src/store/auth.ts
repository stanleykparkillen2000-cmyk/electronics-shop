import { create } from 'zustand';
import type { AuthUser, User } from '@/types';

interface AuthStore {
  user: AuthUser | null;
  profile: User | null;
  isLoading: boolean;
  setUser: (user: AuthUser | null) => void;
  setProfile: (profile: User | null) => void;
  setIsLoading: (isLoading: boolean) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthStore>((set) => ({
  user: null,
  profile: null,
  isLoading: true,

  setUser: (user) => set({ user }),
  setProfile: (profile) => set({ profile }),
  setIsLoading: (isLoading) => set({ isLoading }),
  logout: () => set({ user: null, profile: null }),
}));
