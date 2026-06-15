import axios from 'axios';
import { useAuthStore } from '@/store/authStore';

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  withCredentials: true,
  headers: {
    'x-api-key': process.env.NEXT_PUBLIC_API_KEY,
  },
});

// Request interceptor — attach JWT
api.interceptors.request.use((config) => {
  const token = useAuthStore.getState().accessToken;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response interceptor — handle 401 with token refresh
api.interceptors.response.use(
  (response) => {
    // If the response follows the SuccessResponse structure, unwrap the data
    if (response.data && response.data.success && response.data.data !== undefined) {
      const unwrapped: any = { ...response, data: response.data.data };
      if (response.data.pagination) {
        unwrapped.pagination = response.data.pagination;
      }
      return unwrapped;
    }
    return response;
  },
  async (error) => {
    const original = error.config;
    if (error.response?.status === 401 && !original._retry) {
      original._retry = true;
      try {
        const refreshToken = useAuthStore.getState().refreshToken;
        const res = await axios.post(
          `${process.env.NEXT_PUBLIC_API_URL}/auth/token/refresh`,
          { refreshToken },
          { headers: { 'x-api-key': process.env.NEXT_PUBLIC_API_KEY } }
        );
        const { accessToken, refreshToken: newRefresh } = res.data;
        useAuthStore.getState().setTokens(accessToken, newRefresh);
        original.headers.Authorization = `Bearer ${accessToken}`;
        return api(original);
      } catch {
        useAuthStore.getState().clearAuth();
        if (typeof window !== 'undefined') {
          window.location.href = '/signin';
        }
      }
    }
    return Promise.reject(error);
  }
);

export default api;
