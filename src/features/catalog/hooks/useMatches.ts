import { useState, useEffect } from 'react';
import { getMatches } from '../api/matches';
import type { Match } from '../types';

export function useMatches() {
  const [matches, setMatches] = useState<Match[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadMatches() {
      try {
        setMatches(await getMatches());
      } catch (err) {
        console.error(err);
        setError('No se pudo obtener la lista de partidos');
      } finally {
        setLoading(false);
      }
    }
    loadMatches();
  }, []);

  return { matches, loading, error };
}
