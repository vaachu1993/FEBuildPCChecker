import { create } from 'zustand';
import * as authApi from '../api/auth.api';
import * as userApi from '../api/user.api';
import { User } from '../api/user.api';

interface AuthState {
  token: string | null;
  user: User | null;
  isAuthenticated: boolean;
  loading: boolean;
  login: (payload: { email: string; password: string }) => Promise<{ success: boolean }>;
  logout: () => Promise<void>;
  setToken: (token: string | null) => void;
  fetchUser: () => Promise<void>;
}

const useAuthStore = create<AuthState>((set) => ({
  token: localStorage.getItem('auth_token') || null,
  user: null,
  isAuthenticated: !!localStorage.getItem('auth_token'),
  loading: false,

  /**
   * Login with username and password
   * @param payload - { username, password }
   */
  login: async (payload) => {
    set({ loading: true });
    try {
      const response = await authApi.login(payload);
      const token = response.token;

      localStorage.setItem('auth_token', token);
      
      set({ 
        token, 
        isAuthenticated: true, 
        loading: false 
      });

      // Fetch user data after successful login
      try {
        const user = await userApi.getMe();
        set({ user });
      } catch (error) {
        console.error('Failed to fetch user data:', error);
      }

      return { success: true };
    } catch (error) {
      set({ loading: false });
      throw error;
    }
  },

  /**
   * Logout and clear authentication state
   */
  logout: async () => {
    try {
      await authApi.logout();
    } catch (error) {
      // Continue with logout even if API call fails
    } finally {
      localStorage.removeItem('auth_token');
      
      set({ 
        token: null,
        user: null,
        isAuthenticated: false, 
        loading: false 
      });
    }
  },

  /**
   * Set token manually (used after token refresh)
   * @param token - JWT token
   */
  setToken: (token) => {
    if (token) {
      localStorage.setItem('auth_token', token);
      set({ 
        token, 
        isAuthenticated: true 
      });
    } else {
      localStorage.removeItem('auth_token');
      set({ 
        token: null,
        user: null,
        isAuthenticated: false 
      });
    }
  },

  /**
   * Fetch current user data
   */
  fetchUser: async () => {
    try {
      const user = await userApi.getMe();
      set({ user });
    } catch (error) {
      console.error('Failed to fetch user data:', error);
      // If fetch fails, token might be invalid
      set({ 
        token: null,
        user: null,
        isAuthenticated: false 
      });
      localStorage.removeItem('auth_token');
    }
  },
}));

export default useAuthStore;
