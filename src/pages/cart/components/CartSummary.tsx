import { Link } from 'react-router';
import { LogIn, TriangleAlert } from 'lucide-react';
import Button from '@/shared/components/Button';

type CartSummaryProps = {
  total: number;
  isAuthenticated: boolean;
  checkingOut: boolean;
  checkoutError: string;
  onCheckout: () => void;
};

export default function CartSummary({
  total,
  isAuthenticated,
  checkingOut,
  checkoutError,
  onCheckout,
}: CartSummaryProps) {
  return (
    <div className="sticky top-20 rounded-xl border border-border/60 bg-card p-5">
      <h3 className="font-display text-lg tracking-wide">Resumen</h3>

      <div className="my-4 h-px bg-border/60" />

      <div className="flex items-center justify-between">
        <span className="text-sm text-muted-foreground">Total</span>
        <span className="font-display text-2xl text-accent">US$ {total}</span>
      </div>

      <p className="mt-2 text-xs text-muted-foreground">
        Precios en dólares. MercadoPago procesa el cobro en pesos argentinos (ARS).
      </p>

      {checkoutError && (
        <p className="mt-4 flex items-start gap-2 text-sm text-destructive">
          <TriangleAlert className="mt-0.5 size-4 shrink-0" />
          {checkoutError}
        </p>
      )}

      <div className="mt-5">
        {isAuthenticated ? (
          <Button loading={checkingOut} disabled={total <= 0} onClick={onCheckout}>
            Finalizar compra
          </Button>
        ) : (
          <>
            <Link
              to="/login"
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              <LogIn className="size-4" />
              Iniciar sesión para pagar
            </Link>
            <p className="mt-2 text-center text-xs text-muted-foreground">
              Necesitás una cuenta para confirmar la compra.
            </p>
          </>
        )}
      </div>
    </div>
  );
}
