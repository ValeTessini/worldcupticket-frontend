import { apiFetch } from '@/shared/api/client';
import type { StockItem } from '@/features/catalog/types';

export default function getStock(matchId: string) {
  return apiFetch<StockItem[]>(`/api/sales/matches/${matchId}/stock`, {
    method: 'GET',
  });
}
