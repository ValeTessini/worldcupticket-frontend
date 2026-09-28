import { useEffect, useState } from 'react';
import { getMatch } from '../api/matches';
import type { Match } from '../types';

export function useMatchesByIds(ids: string[]) {
  const [matches, setMatches] = useState<Record<string, Match>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // ids llega como un array nuevo en cada render del caller — derivamos una
  // clave primitiva estable para no re-disparar el fetch en loop.
  const uniqueIds = [...new Set(ids)].sort();
  const key = uniqueIds.join(',');

  useEffect(() => {
    let cancelled = false;

    async function loadMatches() {
      if (uniqueIds.length === 0) {
        if (!cancelled) {
          setMatches({});
          setLoading(false);
        }
        return;
      }

      try {
        setLoading(true);
        const results = await Promise.all(uniqueIds.map((id) => getMatch(id)));
        if (cancelled) return;

        setMatches(Object.fromEntries(results.map((match) => [match.id, match])));
      } catch (err) {
        if (cancelled) return;
        console.error(err);
        setError('No se pudieron obtener los partidos');
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadMatches();

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  return { matches, loading, error };
}
