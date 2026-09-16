import { apiFetch } from '@/shared/api/client';
import type { User } from '../types';

export function currentUser() {
  return apiFetch<User>('/api/users/me', {
    method: 'GET',
  });
}
