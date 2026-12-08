import { apiFetch } from '@/shared/api/client';
import type { UpdateProfileRequest, User } from '../types';

export function currentUser() {
  return apiFetch<User>('/api/users/me', {
    method: 'GET',
  });
}

export function updateProfile(data: UpdateProfileRequest) {
  return apiFetch<User>('/api/users/me', {
    method: 'PUT',
    body: JSON.stringify(data),
  });
}
