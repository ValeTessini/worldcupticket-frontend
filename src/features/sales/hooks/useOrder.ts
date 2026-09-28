import { useEffect, useState } from 'react';
import { getOrder } from '../api/orders';
import type { Order } from '../types';

export function useOrder(orderId: string) {
  const [order, setOrder] = useState<Order>();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadOrder() {
      try {
        setOrder(await getOrder(orderId));
      } catch (err) {
        console.error(err);
        setError('No se pudo obtener la orden');
      } finally {
        setLoading(false);
      }
    }

    loadOrder();
  }, [orderId]);

  return { order, loading, error };
}
