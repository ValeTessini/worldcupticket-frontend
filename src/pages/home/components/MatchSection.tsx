import { LoaderCircle, TriangleAlert } from 'lucide-react';
import MatchFilter from '@/features/catalog/components/MatchFilter';
import MatchGrid from '@/features/catalog/components/MatchGrid';
import { useMatchFilters } from '@/features/catalog/hooks/useMatchFilters';
import { useMatches } from '@/features/catalog/hooks/useMatches';
import { useStadiums } from '@/features/catalog/hooks/useStadiums';
import StateCard from '@/shared/components/StateCard';

export default function MatchSection() {
  const { matches, loading, error } = useMatches();
  const { stadiums } = useStadiums();
  const { query, setQuery, stage, setStage, stadiumId, setStadiumId, filteredMatches } =
    useMatchFilters(matches);

  return (
    <section id="partidos" className="scroll-mt-15 mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="font-display text-3xl tracking-wide sm:text-4xl">Todos los partidos</h2>
          <p className="mt-1 text-muted-foreground">
            Elegí tu partido y asegurá tu lugar en la historia.
          </p>
        </div>
        {!loading && !error && (
          <p className="text-sm text-muted-foreground">
            {filteredMatches.length} {filteredMatches.length === 1 ? 'resultado' : 'resultados'}
          </p>
        )}
      </div>

      <MatchFilter
        query={query}
        setQuery={setQuery}
        stage={stage}
        setStage={setStage}
        stadiums={stadiums}
        stadiumId={stadiumId}
        setStadiumId={setStadiumId}
      />

      {loading ? (
        <StateCard
          icon={<LoaderCircle className="size-8 animate-spin text-primary" />}
          title="Buscando partidos"
          description="Esto puede tardar unos segundos."
        />
      ) : error ? (
        <StateCard
          icon={<TriangleAlert className="size-8 text-destructive" />}
          title="No pudimos cargar los partidos"
          description={error}
        />
      ) : filteredMatches.length === 0 ? (
        <StateCard
          title="Sin resultados"
          description="Probá con otros filtros o limpiá la búsqueda."
        />
      ) : (
        <MatchGrid matches={filteredMatches} />
      )}
    </section>
  );
}
