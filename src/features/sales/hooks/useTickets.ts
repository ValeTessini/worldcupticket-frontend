import { useEffect, useState } from 'react';
import { getTickets } from '../api/tickets';
import type { Ticket } from '../types';

export function useTickets() {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadTickets() {
      try {
        setTickets(await getTickets());
      } catch (err) {
        console.error(err);
        setError('No se pudieron obtener tus entradas');
      } finally {
        setLoading(false);
      }
    }

    loadTickets();
  }, []);

  return { tickets, loading, error };
}
