import { useState } from 'react';
import { LoaderCircle, Ticket as TicketIcon, TriangleAlert } from 'lucide-react';
import StateCard from '@/shared/components/StateCard';
import { useTickets } from '@/features/sales/hooks/useTickets';
import TicketCard from './components/TicketCard';
import TicketQrModal from './components/TicketQrModal';
import type { Ticket } from '@/features/sales/types';

export default function TicketsPage() {
  const { tickets, loading, error } = useTickets();
  const [selectedTicket, setSelectedTicket] = useState<Ticket | null>(null);

  return (
    <section className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <h1 className="font-display text-2xl tracking-wide sm:text-3xl">Mis entradas</h1>
      <p className="mt-1 mb-6 text-muted-foreground">Tus entradas confirmadas para el Mundial.</p>

      {loading ? (
        <StateCard
          icon={<LoaderCircle className="size-8 animate-spin text-primary" />}
          title="Cargando tus entradas"
          description="Esto puede tardar unos segundos."
        />
      ) : error ? (
        <StateCard
          icon={<TriangleAlert className="size-8 text-destructive" />}
          title="No pudimos cargar tus entradas"
          description={error}
        />
      ) : tickets.length === 0 ? (
        <StateCard
          icon={<TicketIcon className="size-8 text-muted-foreground" />}
          title="Todavía no tenés entradas confirmadas"
          description="Cuando se confirme el pago de una compra, tus entradas van a aparecer acá."
        />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {tickets.map((ticket) => (
            <TicketCard
              key={ticket.ticketId}
              ticket={ticket}
              onShowQr={() => setSelectedTicket(ticket)}
            />
          ))}
        </div>
      )}

      {selectedTicket && (
        <TicketQrModal ticket={selectedTicket} onClose={() => setSelectedTicket(null)} />
      )}
    </section>
  );
}
