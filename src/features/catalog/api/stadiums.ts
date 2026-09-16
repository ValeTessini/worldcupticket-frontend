import { apiFetch } from '@/shared/api/client';
import type { Stadium } from '../types';

export default function getStadiums() {
  return apiFetch<Stadium[]>('/api/catalog/stadiums', {
    method: 'GET',
  });
}
