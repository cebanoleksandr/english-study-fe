import { api } from './index';
import { AUTH_TOKEN_KEY } from '../constants';
import type { LoginDto, RegisterDto, AuthResponse } from './interfaces';

export const authService = {
  async register(dto: RegisterDto): Promise<AuthResponse> {
    const { data } = await api.post<AuthResponse>('/auth/register', dto);
    
    if (data.accessToken) {
      localStorage.setItem(AUTH_TOKEN_KEY, data.accessToken);
    }
    
    return data;
  },

  async login(dto: LoginDto): Promise<AuthResponse> {
    const { data } = await api.post<AuthResponse>('/auth/login', dto);
    
    if (data.accessToken) {
      localStorage.setItem(AUTH_TOKEN_KEY, data.accessToken);
    }
    
    return data;
  },

  async logout(): Promise<void> {
    try {
      await api.post('/auth/logout');
    } catch (error) {
      console.error('Помилка при запиті на логаут:', error);
    } finally {
      localStorage.removeItem(AUTH_TOKEN_KEY);
    }
  },

  getToken(): string | null {
    return localStorage.getItem(AUTH_TOKEN_KEY);
  },

  isAuthenticated(): boolean {
    return !!this.getToken();
  }
};
