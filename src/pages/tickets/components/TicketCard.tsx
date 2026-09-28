import { Calendar, MapPin, QrCode, Users } from 'lucide-react';
import { formatMatchDay, formatMatchTime } from '@/features/catalog/utils';
import { STAGE_LABELS } from '@/features/catalog/types';
import type { Ticket } from '@/features/sales/types';

type TicketCardProps = {
  ticket: Ticket;
  onShowQr: () => void;
};

export default function TicketCard({ ticket, onShowQr }: TicketCardProps) {
  return (
    <div className="flex flex-col overflow-hidden rounded-xl border border-border/60 bg-card">
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 border-b border-border/60 px-5 py-3">
        <span className="whitespace-nowrap rounded-full bg-primary/15 px-2.5 py-1 text-xs font-semibold text-primary">
          {STAGE_LABELS[ticket.stage]}
        </span>
        <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <Calendar className="size-3.5" />
          {formatMatchDay(ticket.date)} · {formatMatchTime(ticket.date)}
        </span>
      </div>

      <div className="px-5 py-4">
        <p className="font-display text-lg tracking-wide">
          {ticket.localTeam} <span className="text-muted-foreground">vs</span> {ticket.awayTeam}
        </p>

        <p className="mt-2 flex items-center gap-1.5 text-sm text-muted-foreground">
          <MapPin className="size-3.5" />
          {ticket.stadiumName}, {ticket.city}
        </p>

        <p className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
          <Users className="size-3.5" />
          {ticket.sectorName} · {ticket.quantity} {ticket.quantity === 1 ? 'entrada' : 'entradas'}
        </p>
      </div>

      <button
        type="button"
        onClick={onShowQr}
        className="flex items-center justify-center gap-2 border-t border-border/60 py-3 text-sm font-semibold text-primary transition-colors hover:bg-secondary"
      >
        <QrCode className="size-4" />
        Ver QR
      </button>
    </div>
  );
}
