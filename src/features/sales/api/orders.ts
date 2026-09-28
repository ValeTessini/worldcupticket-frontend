import { apiFetch } from '@/shared/api/client';
import type { CartItem } from '@/features/cart/types';
import type { CheckoutResponse, Order } from '../types';

export function checkout(items: CartItem[]) {
  return apiFetch<CheckoutResponse>('/api/sales/orders', {
    method: 'POST',
    body: JSON.stringify({ items }),
  });
}

export function getOrders() {
  return apiFetch<Order[]>('/api/sales/orders', {
    method: 'GET',
  });
}

export function getOrder(orderId: string) {
  return apiFetch<Order>(`/api/sales/orders/${orderId}`, {
    method: 'GET',
  });
}
