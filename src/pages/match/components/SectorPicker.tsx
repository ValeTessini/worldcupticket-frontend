import { useState } from 'react';
import InteractiveVenueMap from '@/shared/components/InteractiveVenueMap';
import { getStadiumLayout } from '@/features/catalog/data/stadiumLayouts';
import { useMatchSectors } from '@/features/sales/hooks/useMatchSectors';
import { useCartContext } from '@/features/cart/context/useCartContext';
import { MAX_QTY_PER_LINE } from '@/features/cart/constants';
import SectorCard from './SectorCard';
import OrderSummary from './OrderSummary';

import type { Match } from '@/features/catalog/types';

type SectorPickerProps = {
  match: Match;
};

const SECTOR_TYPE_COLOR: Record<'GENERAL' | 'VIP', string> = {
  GENERAL: 'var(--color-secondary)',
  VIP: 'var(--color-accent)',
};

export default function SectorPicker({ match }: SectorPickerProps) {
  const sectors = useMatchSectors(match);
  const { addItem } = useCartContext();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const layout = getStadiumLayout(match.stadium.layout);

  const selectedSector = sectors.find((sector) => sector.id === selectedId);
  // El tope real es el menor entre la regla de negocio y lo que queda del sector.
  const maxQuantity = Math.min(MAX_QTY_PER_LINE, selectedSector?.available ?? MAX_QTY_PER_LINE);
  const total = quantity * (selectedSector?.price ?? 0);

  function colorFor(zoneId: string) {
    if (zoneId === selectedId) return 'var(--color-primary)';

    const sector = sectors.find((s) => s.id === zoneId);
    return sector ? SECTOR_TYPE_COLOR[sector.type] : 'var(--color-muted)';
  }

  // Cambiar de sector resetea la cantidad: la anterior puede superar el stock del nuevo.
  function selectSector(sectorId: string) {
    setSelectedId(sectorId);
    setQuantity(1);
    setAdded(false);
  }

  // Agregar al carrito es público (no requiere sesión): la sesión recién se
  // exige al confirmar la compra desde /cart. Nos quedamos en la página para
  // que el usuario pueda seguir agregando otros partidos sin fricción.
  function handleAddToCart() {
    if (!selectedId) return;

    addItem(match.id, selectedId, quantity);
    setAdded(true);
  }

  return (
    <section className="mx-auto max-w-6xl px-4 pt-10 sm:px-6">
      <div>
        <h2 className="font-display text-2xl tracking-wide sm:text-3xl">Comprar entradas</h2>
        <p className="mt-1 mb-6 text-muted-foreground">
          Seleccioná el sector y la cantidad de entradas que querés.
        </p>
      </div>

      <div className="grid gap-x-6 gap-y-3 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <h3 className="font-display text-lg tracking-wide">Elegí tu sector</h3>
          <p className="text-sm text-muted-foreground">
            Tocá una zona del estadio para seleccionar la categoría.
          </p>
        </div>
        {/* Espaciador: alinea el mapa y la lista en la misma fila de la grilla. */}
        <div aria-hidden="true" className="hidden lg:block" />

        <div className="mb-4 self-start rounded-lg border border-border bg-card p-4">
          <InteractiveVenueMap
            layout={layout}
            selectedId={selectedId}
            onSelect={setSelectedId}
            colorFor={colorFor}
          />
        </div>

        <div className="flex flex-col gap-4">
          <div className="flex flex-col justify-center gap-2.5">
            {sectors.map((sector) => (
              <SectorCard
                key={sector.id}
                sector={sector}
                isSelected={selectedId === sector.id}
                onSelect={() => selectSector(sector.id)}
              />
            ))}
          </div>

          <OrderSummary
            quantity={quantity}
            onQuantityChange={(value) => {
              setQuantity(value);
              setAdded(false);
            }}
            maxQuantity={maxQuantity}
            maxPerOrder={MAX_QTY_PER_LINE}
            total={total}
            disabled={!selectedId}
            added={added}
            onAddToCart={handleAddToCart}
          />
        </div>
      </div>
    </section>
  );
}
