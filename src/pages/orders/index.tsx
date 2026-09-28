import { LoaderCircle, TriangleAlert, Clock } from 'lucide-react';
import StateCard from '@/shared/components/StateCard';
import { useOrders } from '@/features/sales/hooks/useOrders';
import OrderCard from './components/OrderCard';

export default function OrdersPage() {
  const { orders, loading, error } = useOrders();

  return (
    <section className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <h1 className="font-display text-2xl tracking-wide sm:text-3xl">Historial de compras</h1>
      <p className="mt-1 mb-6 text-muted-foreground">Tus órdenes anteriores.</p>

      {loading ? (
        <StateCard
          icon={<LoaderCircle className="size-8 animate-spin text-primary" />}
          title="Cargando tu historial"
          description="Esto puede tardar unos segundos."
        />
      ) : error ? (
        <StateCard
          icon={<TriangleAlert className="size-8 text-destructive" />}
          title="No pudimos cargar tu historial"
          description={error}
        />
      ) : orders.length === 0 ? (
        <StateCard
          icon={<Clock className="size-8 text-muted-foreground" />}
          title="Todavía no compraste entradas"
          description="Cuando confirmes una compra, la vas a ver acá."
        />
      ) : (
        <div className="flex flex-col gap-3">
          {orders.map((order) => (
            <OrderCard key={order.id} order={order} />
          ))}
        </div>
      )}
    </section>
  );
}
