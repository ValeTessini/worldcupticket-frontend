import { apiFetch } from '@/shared/api/client';

import type { AuthResponse, RegisterRequest } from '@/features/auth/types';

export function register({ name, lastName, email, password }: RegisterRequest) {
  return apiFetch<AuthResponse>('/api/auth/register', {
    method: 'POST',
    body: JSON.stringify({ name, lastName, email, password }),
  });
}
