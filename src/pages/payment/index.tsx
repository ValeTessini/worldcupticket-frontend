import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router';
import { getOrder } from '@/features/sales/api/orders';
import type { Order } from '@/features/sales/types';

type PaymentResult = 'success' | 'failure' | 'pending';

const COPY: Record<PaymentResult, { title: string; description: string }> = {
  success: {
    title: 'Pago aprobado',
    description: 'Estamos confirmando tu compra. En unos segundos vas a ver tus entradas.',
  },
  failure: {
    title: 'Pago rechazado',
    description: 'No se pudo completar el pago. Podés intentarlo nuevamente desde el carrito.',
  },
  pending: {
    title: 'Pago pendiente',
    description: 'MercadoPago está procesando el pago. Te avisaremos cuando se confirme.',
  },
};

export default function PaymentResultPage({ result }: { result: PaymentResult }) {
  const [params] = useSearchParams();
  const orderId = params.get('external_reference');
  const [order, setOrder] = useState<Order | null>(null);
  const [error, setError] = useState('');
  const isTunnelReturn =
    window.location.hostname.endsWith('.trycloudflare.com') ||
    window.location.hostname.endsWith('.lhr.life') ||
    window.location.hostname.endsWith('.ts.net');

  useEffect(() => {
    const opener = window.opener;
    const isPaymentPath = ['/payment/success', '/payment/failure', '/payment/pending'].includes(
      window.location.pathname,
    );

    if (opener && !opener.closed) {
      opener.postMessage(
        {
          type: 'payment-return',
          path: window.location.pathname,
          search: window.location.search,
        },
        '*',
      );
      window.close();
      window.setTimeout(() => {
        if (!window.closed) {
          window.location.replace(
            `http://localhost:3000${window.location.pathname}${window.location.search}${window.location.hash}`,
          );
        }
      }, 400);
      return;
    }

    if (isTunnelReturn && isPaymentPath) {
      window.location.replace(
        `http://localhost:3000${window.location.pathname}${window.location.search}${window.location.hash}`,
      );
    }
  }, [isTunnelReturn]);

  useEffect(() => {
    if (!orderId) {
      return;
    }

    let cancelled = false;
    let attempts = 0;

    async function load() {
      try {
        const data = await getOrder(orderId!);
        if (!cancelled) {
          setOrder(data);
          setError('');
        }
      } catch {
        if (!cancelled) {
          setError('No pudimos consultar el estado de la orden.');
        }
      }
    }

    load();
    const timer = setInterval(() => {
      attempts += 1;
      if (attempts > 10) {
        clearInterval(timer);
        return;
      }
      load();
    }, 3000);

    return () => {
      cancelled = true;
      clearInterval(timer);
    };
  }, [orderId]);

  const copy = COPY[result];
  const status = order?.status ?? result.toUpperCase();

  if (isTunnelReturn) {
    return null;
  }

  return (
    <section className="mx-auto max-w-xl px-4 py-16 sm:px-6">
      <div className="rounded-2xl border border-border/60 bg-card p-8 text-center">
        <p className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
          Resultado del pago
        </p>
        <h1 className="mt-2 font-display text-3xl tracking-wide">{copy.title}</h1>
        <p className="mt-3 text-muted-foreground">{copy.description}</p>

        <div className="mt-6 rounded-xl bg-secondary px-4 py-3 text-sm">
          <span className="text-muted-foreground">Estado de la orden: </span>
          <strong>{status}</strong>
          {orderId ? <span className="text-muted-foreground"> · Orden #{orderId}</span> : null}
        </div>

        {error ? <p className="mt-4 text-sm text-destructive">{error}</p> : null}

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            to="/tickets"
            className="rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground"
          >
            Ver mis entradas
          </Link>
          <Link
            to="/orders"
            className="rounded-lg border border-border px-5 py-3 text-sm font-semibold"
          >
            Ver historial
          </Link>
        </div>
      </div>
    </section>
  );
}
