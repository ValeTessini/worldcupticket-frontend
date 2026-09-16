import { useEffect, useState } from 'react';
import type { Match } from '../types';
import { getMatch } from '../api/matches';

export function useMatch(matchId: string) {
  const [match, setMatch] = useState<Match>();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadMatch() {
      try {
        setMatch(await getMatch(matchId));
      } catch (error) {
        console.error(error);
        setError('No se pudo obtener el partido correctamente');
      } finally {
        setLoading(false);
      }
    }

    loadMatch();
  }, [matchId]);

  return { match, loading, error };
}
