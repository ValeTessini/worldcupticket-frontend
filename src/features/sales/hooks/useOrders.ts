import { useEffect, useState } from 'react';
import { getOrders } from '../api/orders';
import type { Order } from '../types';

export function useOrders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadOrders() {
      try {
        setOrders(await getOrders());
      } catch (err) {
        console.error(err);
        setError(err instanceof Error ? err.message : 'No se pudo obtener tu historial de compras');
      } finally {
        setLoading(false);
      }
    }

    loadOrders();
  }, []);

  return { orders, loading, error };
}
