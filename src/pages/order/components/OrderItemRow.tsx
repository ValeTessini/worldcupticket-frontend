import { MapPin } from 'lucide-react';
import TeamBadge from '@/features/catalog/components/TeamBadge';
import { formatMatchDay, formatMatchTime } from '@/features/catalog/utils';
import type { Match } from '@/features/catalog/types';
import type { OrderItem } from '@/features/sales/types';

type OrderItemRowProps = {
  item: OrderItem;
  match: Match;
};

export default function OrderItemRow({ item, match }: OrderItemRowProps) {
  const sector = match.stadium.sectors.find((s) => s.id === item.sectorId);

  return (
    <div className="flex items-center justify-between gap-4 rounded-xl border border-border/60 bg-card p-4">
      <div className="flex items-center gap-3">
        <div className="flex -space-x-3">
          <TeamBadge team={match.home} size="md" />
          <TeamBadge team={match.away} size="md" />
        </div>

        <div>
          <p className="font-semibold">
            {match.home.country} vs {match.away.country}
          </p>
          <p className="text-xs text-muted-foreground">
            {formatMatchDay(match.date)} · {formatMatchTime(match.date)}
          </p>
          <p className="flex items-center gap-1 text-xs text-muted-foreground">
            <MapPin className="size-3.5" />
            {match.stadium.name}
          </p>
          <p className="mt-1 text-sm">{sector?.name ?? item.sectorId}</p>
        </div>
      </div>

      <div className="text-right">
        <p className="text-sm text-muted-foreground">
          {item.quantity} × US$ {item.unitPrice}
        </p>
        <p className="font-display text-lg text-accent">US$ {item.unitPrice * item.quantity}</p>
      </div>
    </div>
  );
}
