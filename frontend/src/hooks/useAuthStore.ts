import { create } from 'zustand';
import { User } from '../types';
import { login as loginService, logout as logoutService, sendCode, registerAsAuthor } from '../services/auth.service';
import { tokenStorage } from '../services/api-client';

interface AuthState {
  user: User | null;
  isLoading: boolean;
  error: string | null;

  // Actions
  sendCode: (phone: string) => Promise<void>;
  login: (phone: string, code: string) => Promise<void>;
  logout: () => Promise<void>;
  registerAsAuthor: (penName: string, bio?: string) => Promise<void>;
  hydrateFromStorage: () => Promise<void>;
  clearError: () => void;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  isLoading: false,
  error: null,

  sendCode: async (phone) => {
    set({ isLoading: true, error: null });
    try {
      await sendCode(phone);
    } catch (e: any) {
      set({ error: e.message });
      throw e;
    } finally {
      set({ isLoading: false });
    }
  },

  login: async (phone, code) => {
    set({ isLoading: true, error: null });
    try {
      const { user } = await loginService(phone, code);
      // Persist user for hydration on next app launch
      const AsyncStorage = require('@react-native-async-storage/async-storage').default;
      await AsyncStorage.setItem('@wenzhang/user', JSON.stringify(user));
      set({ user });
    } catch (e: any) {
      set({ error: e.message });
      throw e;
    } finally {
      set({ isLoading: false });
    }
  },

  logout: async () => {
    await logoutService();
    const AsyncStorage = require('@react-native-async-storage/async-storage').default;
    await AsyncStorage.removeItem('@wenzhang/user');
    set({ user: null });
  },

  registerAsAuthor: async (penName, bio) => {
    set({ isLoading: true, error: null });
    try {
      await registerAsAuthor({ penName, bio });
      const user = get().user;
      if (user) {
        const updated = { ...user, isAuthor: true };
        const AsyncStorage = require('@react-native-async-storage/async-storage').default;
        await AsyncStorage.setItem('@wenzhang/user', JSON.stringify(updated));
        set({ user: updated });
      }
    } catch (e: any) {
      set({ error: e.message });
      throw e;
    } finally {
      set({ isLoading: false });
    }
  },

  hydrateFromStorage: async () => {
    const token = await tokenStorage.load();
    if (!token) return;
    // Try to restore persisted user data
    try {
      const AsyncStorage = require('@react-native-async-storage/async-storage').default;
      const raw = await AsyncStorage.getItem('@wenzhang/user');
      if (raw) {
        set({ user: JSON.parse(raw) });
        return;
      }
    } catch {}
    // Fallback: minimal user (isAuthor unknown until next login)
    set({ user: { id: 'user-demo', phone: '13800000000', nickname: '演示用户', isAuthor: false } });
  },

  clearError: () => set({ error: null }),
}));
