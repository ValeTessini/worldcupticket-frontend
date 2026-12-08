import { env } from '@/config/env';
import { getToken } from './token';
import { notifyUnauthorized } from './onUnauthorized';

export async function apiFetch<T>(path: string, options?: RequestInit): Promise<T> {
  const url = `${env.apiUrl}${path}`;
  const token = getToken();

  const response = await fetch(url, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options?.headers,
    },
  });

  if (response.status === 401 && token) {
    // hay 401 Y había token → sesión vencida
    notifyUnauthorized();
  }

  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return response.json() as Promise<T>;
}
