import { Users } from 'lucide-react';

import type { MatchSector } from '@/features/sales/hooks/useMatchSectors';

type SectorCardProps = {
  sector: MatchSector;
  isSelected: boolean;
  onSelect: () => void;
};

export default function SectorCard({ sector, isSelected, onSelect }: SectorCardProps) {
  const soldOut = sector.available === 0;

  return (
    <button
      type="button"
      disabled={soldOut}
      onClick={onSelect}
      className={`w-full rounded-lg border p-4 text-left transition-colors ${
        soldOut
          ? 'cursor-not-allowed border-border bg-card opacity-50'
          : isSelected
            ? 'cursor-pointer border-primary bg-primary/10'
            : 'cursor-pointer border-border bg-card hover:border-border/80'
      }`}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="font-semibold">{sector.name}</span>
        <span className="font-display text-lg text-accent">
          {sector.price !== null ? `US$ ${sector.price}` : '—'}
        </span>
      </div>

      <div className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground">
        <Users className="size-3.5" />
        {soldOut
          ? 'Agotado'
          : sector.available !== null
            ? `${sector.available} disponibles`
            : 'Consultando disponibilidad…'}
      </div>
    </button>
  );
}
