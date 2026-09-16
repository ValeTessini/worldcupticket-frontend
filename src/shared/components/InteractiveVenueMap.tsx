export type VenueZone = {
  /** Coincide con el id real del sector que manda el backend. */
  id: string;
  /** El atributo "d" de un <path> SVG. */
  path: string;
};

export type VenueLayout = {
  viewBox: string;
  /** El campo verde, puramente decorativo — no es clickeable. */
  pitchPath?: string;
  zones: VenueZone[];
};

type InteractiveVenueMapProps = {
  layout: VenueLayout;
  selectedId: string | null;
  onSelect: (id: string) => void;
  colorFor: (zoneId: string) => string;
};

/**
 * No sabe qué es un "estadio" ni un "sector" — solo dibuja formas SVG
 * clickeables y avisa cuál tocaron. La geometría real vive en features/catalog.
 */
export default function InteractiveVenueMap({
  layout,
  selectedId,
  onSelect,
  colorFor,
}: InteractiveVenueMapProps) {
  return (
    <svg viewBox={layout.viewBox} className="h-auto w-full">
      {layout.pitchPath && (
        <path d={layout.pitchPath} className="fill-pitch stroke-white/70" strokeWidth={1.25} />
      )}

      {layout.zones.map((zone, index) => (
        <path
          key={`${zone.id}-${index}`}
          d={zone.path}
          onClick={() => onSelect(zone.id)}
          className="origin-center scale-90 transform-fill cursor-pointer stroke-border transition-all duration-150 hover:scale-80 hover:stroke-primary hover:opacity-100 hover:brightness-110"
          strokeWidth={2}
          fill={colorFor(zone.id)}
          opacity={zone.id === selectedId ? 1 : selectedId ? 0.55 : 0.85}
        />
      ))}
    </svg>
  );
}
