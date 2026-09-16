import { useEffect, useState } from 'react';
import type { Stadium } from '../types';
import getStadiums from '../api/stadiums';

export function useStadiums() {
  const [stadiums, setStadiums] = useState<Stadium[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadStadiums() {
      try {
        setStadiums(await getStadiums());
      } catch (err) {
        console.error(err);
        setError('No se pudo obtener la lista de estadios');
      } finally {
        setLoading(false);
      }
    }
    loadStadiums();
  }, []);

  return { stadiums, loading, error };
}
