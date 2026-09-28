import { useEffect } from 'react';
import { LoaderCircle, TriangleAlert, X } from 'lucide-react';
import { useTicketQr } from '@/features/sales/hooks/useTicketQr';
import type { Ticket } from '@/features/sales/types';

type TicketQrModalProps = {
  ticket: Ticket;
  onClose: () => void;
};

export default function TicketQrModal({ ticket, onClose }: TicketQrModalProps) {
  const { blobUrl, loading, error } = useTicketQr(ticket.qrCodeUrl);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-sm rounded-xl border border-border bg-card p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-3 right-3 flex size-8 items-center justify-center rounded-md text-muted-foreground hover:bg-secondary"
          aria-label="Cerrar"
        >
          <X className="size-4" />
        </button>

        <p className="pr-8 font-display text-lg tracking-wide">
          {ticket.localTeam} vs {ticket.awayTeam}
        </p>
        <p className="mt-1 text-sm text-muted-foreground">
          {ticket.sectorName} · {ticket.quantity} {ticket.quantity === 1 ? 'entrada' : 'entradas'}
        </p>

        <div className="mt-5 flex aspect-square items-center justify-center rounded-lg bg-white p-4">
          {loading ? (
            <LoaderCircle className="size-8 animate-spin text-muted" />
          ) : error ? (
            <div className="flex flex-col items-center gap-2 text-center">
              <TriangleAlert className="size-8 text-destructive" />
              <p className="text-sm text-destructive">{error}</p>
            </div>
          ) : (
            <img src={blobUrl} alt="Código QR de la entrada" className="size-full object-contain" />
          )}
        </div>

        <p className="mt-4 text-center text-xs text-muted-foreground">
          Mostrá este código en el ingreso al estadio.
        </p>
      </div>
    </div>
  );
}
