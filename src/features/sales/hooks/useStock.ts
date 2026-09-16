import { useEffect, useState } from 'react';
import getStock from '../api/stock';

import type { StockItem } from '@/features/catalog/types';

export function useStock(matchId: string) {
  const [stock, setStock] = useState<StockItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadStock() {
      try {
        setStock(await getStock(matchId));
      } catch (err) {
        console.error(err);
        setError('No se pudo obtener la disponibilidad del partido');
      } finally {
        setLoading(false);
      }
    }
    loadStock();
  }, [matchId]);

  return { stock, loading, error };
}
