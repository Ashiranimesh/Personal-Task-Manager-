import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { login as loginRequest, type User } from '../services/authService';

interface AuthState {
  token: string | null;
  user: User | null;
  expiresAt: number | null;
  login: (username: string, password: string) => Promise<void>;
  logout: () => void;
  isAuthenticated: () => boolean;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      token: null,
      user: null,
      expiresAt: null,

      login: async (username, password) => {
        const response = await loginRequest(username, password);
        set({ token: response.token, user: response.user, expiresAt: response.expiresAt });
      },

      logout: () => set({ token: null, user: null, expiresAt: null }),

      isAuthenticated: () => {
        const { token, expiresAt } = get();
        return token !== null && expiresAt !== null && Date.now() < expiresAt;
      },
    }),
    {
      name: 'auth',
      storage: createJSONStorage(() => sessionStorage),
    },
  ),
);