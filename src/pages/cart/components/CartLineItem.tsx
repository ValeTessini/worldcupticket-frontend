import { Link } from 'react-router';
import { Minus, MapPin, Plus, Trash2 } from 'lucide-react';
import TeamBadge from '@/features/catalog/components/TeamBadge';
import { formatMatchDay, formatMatchTime } from '@/features/catalog/utils';
import { useCartContext } from '@/features/cart/context/useCartContext';
import { MAX_QTY_PER_LINE } from '@/features/cart/constants';
import type { CartLine } from '@/features/cart/hooks/useCartLines';

type CartLineItemProps = {
  line: CartLine;
};

const stepper =
  'flex size-7 items-center justify-center rounded-md border border-border transition-colors hover:bg-secondary disabled:cursor-not-allowed disabled:opacity-40';

export default function CartLineItem({ line }: CartLineItemProps) {
  const { updateQuantity, removeItem } = useCartContext();
  const { match, sector, matchId, sectorId, quantity, unitPrice, lineTotal } = line;

  return (
    <div className="flex flex-col gap-4 rounded-xl border border-border/60 bg-card p-4 sm:flex-row sm:items-center sm:justify-between">
      <Link to={`/matches/${match.id}`} className="flex flex-1 items-center gap-3">
        <div className="flex -space-x-3">
          <TeamBadge team={match.home} size="md" />
          <TeamBadge team={match.away} size="md" />
        </div>

        <div className="min-w-0">
          <p className="truncate font-semibold">
            {match.home.country} vs {match.away.country}
          </p>
          <p className="text-xs text-muted-foreground">
            {formatMatchDay(match.date)} · {formatMatchTime(match.date)}
          </p>
          <p className="flex items-center gap-1 text-xs text-muted-foreground">
            <MapPin className="size-3.5" />
            {match.stadium.name}
          </p>
          <p className="mt-1 text-sm">
            {sector.name} <span className="text-muted-foreground">· US$ {unitPrice} c/u</span>
          </p>
        </div>
      </Link>

      <div className="flex items-center justify-between gap-4 sm:justify-end">
        <div className="flex items-center gap-2">
          <button
            type="button"
            className={stepper}
            onClick={() => updateQuantity(matchId, sectorId, quantity - 1)}
            disabled={quantity <= 1}
            aria-label="Restar una entrada"
          >
            <Minus className="size-3.5" />
          </button>

          <span className="w-4 text-center text-sm">{quantity}</span>

          <button
            type="button"
            className={stepper}
            onClick={() => updateQuantity(matchId, sectorId, quantity + 1)}
            disabled={quantity >= MAX_QTY_PER_LINE}
            aria-label="Sumar una entrada"
          >
            <Plus className="size-3.5" />
          </button>
        </div>

        <span className="w-20 shrink-0 text-right font-display text-lg text-accent">
          US$ {lineTotal}
        </span>

        <button
          type="button"
          onClick={() => removeItem(matchId, sectorId)}
          className="flex size-8 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
          aria-label="Quitar del carrito"
        >
          <Trash2 className="size-4" />
        </button>
      </div>
    </div>
  );
}
