import { Check, Minus, Plus, ShoppingCart } from 'lucide-react';
import Button from '@/shared/components/Button';

type OrderSummaryProps = {
  quantity: number;
  onQuantityChange: (quantity: number) => void;
  /** Tope efectivo: el menor entre la regla de negocio y lo que queda del sector. */
  maxQuantity: number;
  /** La regla de negocio a secas, para el texto informativo. */
  maxPerOrder: number;
  total: number;
  /** true mientras no haya un sector elegido. */
  disabled: boolean;
  /** true justo después de agregar esta selección al carrito. */
  added: boolean;
  onAddToCart: () => void;
};

const stepper =
  'flex size-8 items-center justify-center rounded-md border border-border transition-colors hover:bg-secondary disabled:cursor-not-allowed disabled:opacity-40';

export default function OrderSummary({
  quantity,
  onQuantityChange,
  maxQuantity,
  maxPerOrder,
  total,
  disabled,
  added,
  onAddToCart,
}: OrderSummaryProps) {
  return (
    <div className="mb-4 rounded-xl border border-border/60 bg-card p-5">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium">Cantidad de entradas</span>

        <div className="flex items-center gap-3">
          <button
            type="button"
            className={stepper}
            onClick={() => onQuantityChange(Math.max(1, quantity - 1))}
            disabled={disabled || quantity <= 1}
          >
            <Minus className="size-4" />
          </button>

          <span className="w-4 text-center text-sm">{quantity}</span>

          <button
            type="button"
            className={stepper}
            onClick={() => onQuantityChange(Math.min(maxQuantity, quantity + 1))}
            disabled={disabled || quantity >= maxQuantity}
          >
            <Plus className="size-4" />
          </button>
        </div>
      </div>

      <div className="my-4 h-px bg-border/60" />

      <div className="flex items-center justify-between">
        <span className="text-sm text-muted-foreground">Total</span>
        <span className="font-display text-2xl text-accent">US$ {total}</span>
      </div>

      <span className="mb-4 block text-sm text-muted-foreground">
        Máximo {maxPerOrder} entradas por operación.
      </span>

      <Button icon={added ? Check : ShoppingCart} disabled={disabled} onClick={onAddToCart}>
        {added ? 'Agregado al carrito' : 'Agregar al carrito'}
      </Button>
    </div>
  );
}
