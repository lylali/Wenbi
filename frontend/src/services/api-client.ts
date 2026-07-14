import axios, { AxiosInstance, AxiosError } from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

// ─── Config ──────────────────────────────────────────────────────────────────

// Switch between dummy data and real API
// In production: set USE_DUMMY_DATA = false and point API_BASE_URL to your server
export const USE_DUMMY_DATA = true;

const API_BASE_URL = __DEV__
  ? 'http://localhost:3000/api'
  : 'https://api.wenzhang.app/api';

const TOKEN_KEY = '@wenzhang/access_token';

// ─── Axios instance ───────────────────────────────────────────────────────────

const apiClient: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  headers: { 'Content-Type': 'application/json' },
});

// Attach JWT token to every request
apiClient.interceptors.request.use(async (config) => {
  const token = await AsyncStorage.getItem(TOKEN_KEY);
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Normalize error responses
apiClient.interceptors.response.use(
  (res) => res.data,
  (error: AxiosError<{ message: string }>) => {
    const message =
      error.response?.data?.message ?? error.message ?? '网络错误，请稍后重试';
    return Promise.reject(new Error(message));
  },
);

// ─── Token helpers ────────────────────────────────────────────────────────────

export const tokenStorage = {
  save: (token: string) => AsyncStorage.setItem(TOKEN_KEY, token),
  load: () => AsyncStorage.getItem(TOKEN_KEY),
  remove: () => AsyncStorage.removeItem(TOKEN_KEY),
};

export default apiClient;
