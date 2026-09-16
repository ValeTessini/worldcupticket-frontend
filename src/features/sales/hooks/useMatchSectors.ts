import { useStock } from './useStock';

import type { Match, StadiumSector } from '@/features/catalog/types';

/**
 * Un sector del estadio con los datos de ESTE partido agregados.
 * El sector en sí es del estadio (catálogo), el precio es del partido
 * (catálogo) y la disponibilidad es de ventas — tres fuentes distintas.
 */
export type MatchSector = StadiumSector & {
  /** null si el partido no tiene precio cargado para este sector. */
  price: number | null;
  /** null mientras el stock no llegó, o si el pedido falló. */
  available: number | null;
};

export function useMatchSectors(match: Match): MatchSector[] {
  const { stock } = useStock(match.id);

  function priceForSector(sectorId: string): number | null {
    return match.sectorsPrice.find((entry) => entry.sectorId === sectorId)?.price ?? null;
  }

  function availabilityForSector(sectorId: string): number | null {
    return stock.find((entry) => entry.sectorId === sectorId)?.availableTickets ?? null;
  }

  return match.stadium.sectors.map((sector) => ({
    ...sector,
    price: priceForSector(sector.id),
    available: availabilityForSector(sector.id),
  }));
}
