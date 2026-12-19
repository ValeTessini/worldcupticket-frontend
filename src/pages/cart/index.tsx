import { useState } from 'react';
import { LoaderCircle, ShoppingCart } from 'lucide-react';
import StateCard from '@/shared/components/StateCard';
import { useCartContext } from '@/features/cart/context/useCartContext';
import { useCartLines } from '@/features/cart/hooks/useCartLines';
import { useAuthContext } from '@/features/auth/context/useAuthContext';
import { checkout } from '@/features/sales/api/orders';
import CartLineItem from './components/CartLineItem';
import CartSummary from './components/CartSummary';

export default function CartPage() {
  const { items, clearCart } = useCartContext();
  const { lines, total, loading, error } = useCartLines();
  const { isAuthenticated } = useAuthContext();
  const [checkingOut, setCheckingOut] = useState(false);
  const [checkoutError, setCheckoutError] = useState('');

  async function handleCheckout() {
    setCheckingOut(true);
    setCheckoutError('');
    const paymentTab = window.open('about:blank', '_blank');

    try {
      const { payment } = await checkout(items);
      clearCart();
      if (paymentTab) {
        paymentTab.location.href = payment.initPoint;
        setCheckingOut(false);
      } else {
        window.location.href = payment.initPoint;
      }
    } catch (err) {
      if (paymentTab) {
        paymentTab.close();
      }
      console.error(err);
      // El backend no distingue qué ítem fue rechazado (ej. stock
      // insuficiente) — como mucho podemos mostrar un error genérico.
      // Las líneas del carrito se conservan intactas ante un error.
      setCheckoutError(
        err instanceof Error
          ? err.message
          : 'No pudimos completar la compra. Intentá nuevamente en unos segundos.',
      );
      setCheckingOut(false);
    }
  }

  return (
    <section className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <h1 className="font-display text-2xl tracking-wide sm:text-3xl">Tu carrito</h1>
      <p className="mt-1 mb-6 text-muted-foreground">Revisá tus entradas antes de pagar.</p>

      {items.length === 0 ? (
        <StateCard
          icon={<ShoppingCart className="size-8 text-muted-foreground" />}
          title="Tu carrito está vacío"
          description="Elegí un partido y agregá entradas para verlas acá."
        />
      ) : loading ? (
        <StateCard
          icon={<LoaderCircle className="size-8 animate-spin text-primary" />}
          title="Cargando tu carrito"
          description="Esto puede tardar unos segundos."
        />
      ) : error ? (
        <StateCard title="No pudimos cargar tu carrito" description={error} />
      ) : (
        <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
          <div className="flex flex-col gap-3">
            {lines.map((line) => (
              <CartLineItem key={`${line.matchId}-${line.sectorId}`} line={line} />
            ))}
          </div>

          <CartSummary
            total={total}
            isAuthenticated={isAuthenticated}
            checkingOut={checkingOut}
            checkoutError={checkoutError}
            onCheckout={handleCheckout}
          />
        </div>
      )}
    </section>
  );
}
