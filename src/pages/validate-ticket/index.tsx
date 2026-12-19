import { useEffect, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router';
import { CheckCircle2, LoaderCircle, XCircle } from 'lucide-react';
import StateCard from '@/shared/components/StateCard';
import { validateTicket } from '@/features/sales/api/tickets';
import type { TicketValidation } from '@/features/sales/types';

export default function ValidateTicketPage() {
  const { ticketId } = useParams();
  const [params] = useSearchParams();
  const signature = params.get('sig');
  const [result, setResult] = useState<TicketValidation | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let cancelled = false;

    async function load() {
      if (!ticketId) {
        setError('Entrada inválida.');
        setLoading(false);
        return;
      }
      try {
        const data = await validateTicket(ticketId, signature);
        if (!cancelled) {
          setResult(data);
        }
      } catch (err) {
        console.error(err);
        if (!cancelled) {
          setError('No pudimos validar la entrada.');
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [ticketId, signature]);

  if (loading) {
    return (
      <StateCard
        icon={<LoaderCircle className="size-8 animate-spin text-primary" />}
        title="Validando entrada"
        description="Esto puede tardar unos segundos."
      />
    );
  }

  if (error || !result || !result.valid || !result.ticket) {
    return (
      <section className="mx-auto max-w-xl px-4 py-16 sm:px-6">
        <StateCard
          icon={<XCircle className="size-8 text-destructive" />}
          title="Entrada inválida"
          description={error || result?.message || 'No pudimos verificar esta entrada.'}
        />
        <div className="mt-6 flex justify-center">
          <Link to="/" className="rounded-lg border border-border px-5 py-3 text-sm font-semibold">
            Volver al inicio
          </Link>
        </div>
      </section>
    );
  }

  const ticket = result.ticket;

  return (
    <section className="mx-auto max-w-xl px-4 py-16 sm:px-6">
      <div className="rounded-2xl border border-emerald-500/30 bg-card p-8 text-center">
        <CheckCircle2 className="mx-auto size-12 text-emerald-400" />
        <h1 className="mt-4 font-display text-3xl tracking-wide">Entrada válida</h1>
        <p className="mt-2 text-muted-foreground">{result.message}</p>

        <div className="mt-6 space-y-2 rounded-xl bg-secondary p-4 text-left text-sm">
          <p className="font-semibold">
            {ticket.localTeam} vs {ticket.awayTeam}
          </p>
          <p className="text-muted-foreground">
            {ticket.stadiumName}, {ticket.city}
          </p>
          <p className="text-muted-foreground">
            {ticket.sectorName} · Entrada {ticket.ticketNumber}
          </p>
          <p className="text-muted-foreground">
            Orden #{ticket.orderId} · Entrada {ticket.ticketId}
          </p>
        </div>

        <div className="mt-8">
          <Link
            to="/"
            className="inline-flex rounded-lg border border-border px-5 py-3 text-sm font-semibold"
          >
            Volver al inicio
          </Link>
        </div>
      </div>
    </section>
  );
}
