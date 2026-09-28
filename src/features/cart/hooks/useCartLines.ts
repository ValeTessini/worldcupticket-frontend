import { useCartContext } from '../context/useCartContext';
import { useMatchesByIds } from '@/features/catalog/hooks/useMatchesByIds';
import type { Match, StadiumSector } from '@/features/catalog/types';

export type CartLine = {
  matchId: string;
  sectorId: string;
  quantity: number;
  match: Match;
  sector: StadiumSector;
  unitPrice: number;
  lineTotal: number;
};

export function useCartLines() {
  const { items } = useCartContext();
  const { matches, loading, error } = useMatchesByIds(items.map((item) => item.matchId));

  const lines: CartLine[] = [];

  for (const item of items) {
    const match = matches[item.matchId];
    if (!match) continue;

    const sector = match.stadium.sectors.find((s) => s.id === item.sectorId);
    const unitPrice = match.sectorsPrice.find((s) => s.sectorId === item.sectorId)?.price ?? 0;
    if (!sector) continue;

    lines.push({
      matchId: item.matchId,
      sectorId: item.sectorId,
      quantity: item.quantity,
      match,
      sector,
      unitPrice,
      lineTotal: unitPrice * item.quantity,
    });
  }

  const total = lines.reduce((sum, line) => sum + line.lineTotal, 0);
  // Mientras loading, matches puede no tener todavía todos los ids -> algunas
  // líneas se omiten. No es un error, es el estado transitorio de carga.
  const ready = !loading && lines.length === items.length;

  return { lines, total, loading, error, ready };
}
