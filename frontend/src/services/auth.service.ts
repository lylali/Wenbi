import apiClient, { USE_DUMMY_DATA, tokenStorage } from './api-client';
import { User } from '../types';

const DUMMY_USER: User = {
  id: 'user-demo',
  phone: '13800000000',
  nickname: '演示用户',
  isAuthor: false,
};

export async function sendCode(phone: string): Promise<void> {
  if (USE_DUMMY_DATA) {
    console.log(`[DUMMY] OTP for ${phone}: 123456`);
    return;
  }
  return apiClient.post('/auth/send-code', { phone });
}

export async function login(
  phone: string,
  code: string,
): Promise<{ user: User; accessToken: string }> {
  if (USE_DUMMY_DATA) {
    const token = 'dummy-jwt-token';
    await tokenStorage.save(token);
    return { user: DUMMY_USER, accessToken: token };
  }
  const result = await apiClient.post<any, { user: User; accessToken: string }>(
    '/auth/login',
    { phone, code },
  );
  await tokenStorage.save(result.accessToken);
  return result;
}

export async function logout(): Promise<void> {
  await tokenStorage.remove();
}

export async function registerAsAuthor(payload: {
  penName: string;
  bio?: string;
}): Promise<void> {
  if (USE_DUMMY_DATA) {
    DUMMY_USER.isAuthor = true;
    return;
  }
  return apiClient.post('/authors/register', payload);
}
