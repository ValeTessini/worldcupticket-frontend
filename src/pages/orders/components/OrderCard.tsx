import { Link } from 'react-router';
import { ArrowRight, Ticket } from 'lucide-react';
import type { Order } from '@/features/sales/types';

type OrderCardProps = {
  order: Order;
};

const STATUS_STYLE: Record<string, string> = {
  PENDING: 'bg-accent/15 text-accent',
  PAID: 'bg-primary/15 text-primary',
  CANCELLED: 'bg-destructive/15 text-destructive',
};

export default function OrderCard({ order }: OrderCardProps) {
  const itemCount = order.items.reduce((sum, item) => sum + item.quantity, 0);
  const statusClass = STATUS_STYLE[order.status] ?? 'bg-secondary text-foreground';

  return (
    <Link
      to={`/orders/${order.id}`}
      className="flex items-center justify-between gap-4 rounded-xl border border-border/60 bg-card p-5 transition-colors hover:border-accent/70"
    >
      <div>
        <div className="flex items-center gap-2">
          <span className="font-display text-lg">Orden #{order.id}</span>
          <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${statusClass}`}>
            {order.status}
            {order.refunded ? ' · Reembolsado' : order.refundPending ? ' · Reembolso pendiente' : ''}
          </span>
        </div>
        <p className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
          <Ticket className="size-3.5" />
          {itemCount} {itemCount === 1 ? 'entrada' : 'entradas'}
        </p>
      </div>

      <div className="flex items-center gap-3">
        <span className="font-display text-xl text-accent">US$ {order.totalAmount}</span>
        <ArrowRight className="size-4 text-muted-foreground" />
      </div>
    </Link>
  );
}
