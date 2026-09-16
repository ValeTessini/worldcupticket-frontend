import { apiFetch } from '@/shared/api/client';

import type { LoginRequest, AuthResponse } from '@/features/auth/types';

export function login({ email, password }: LoginRequest) {
  return apiFetch<AuthResponse>('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });
}
