import { useParams } from 'react-router';
import { LoaderCircle, TriangleAlert } from 'lucide-react';
import StateCard from '@/shared/components/StateCard';
import { useOrder } from '@/features/sales/hooks/useOrder';
import { useMatchesByIds } from '@/features/catalog/hooks/useMatchesByIds';
import OrderItemRow from './components/OrderItemRow';

export default function OrderDetailPage() {
  const { id } = useParams();
  const { order, loading, error } = useOrder(id!);
  const { matches } = useMatchesByIds(order?.items.map((item) => item.matchId) ?? []);

  if (loading) {
    return (
      <StateCard
        icon={<LoaderCircle className="size-8 animate-spin text-primary" />}
        title="Buscando la orden"
        description="Esto puede tardar unos segundos."
      />
    );
  }

  if (error || !order) {
    return (
      <StateCard
        icon={<TriangleAlert className="size-8 text-destructive" />}
        title="No pudimos cargar la orden"
        description={error || 'Puede que ya no exista.'}
      />
    );
  }

  return (
    <section className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-2xl tracking-wide sm:text-3xl">Orden #{order.id}</h1>
        <span className="rounded-full bg-secondary px-3 py-1 text-sm font-semibold">
          {order.status}
          {order.refunded ? ' · Reembolsado' : order.refundPending ? ' · Reembolso pendiente' : ''}
        </span>
      </div>

      <div className="mt-6 flex flex-col gap-3">
        {order.items.map((item) => {
          const match = matches[item.matchId];
          return match ? (
            <OrderItemRow key={`${item.matchId}-${item.sectorId}`} item={item} match={match} />
          ) : null;
        })}
      </div>

      <div className="mt-6 flex items-center justify-between rounded-xl border border-border/60 bg-card p-5">
        <span className="text-muted-foreground">Total</span>
        <span className="font-display text-2xl text-accent">US$ {order.totalAmount}</span>
      </div>
    </section>
  );
}
