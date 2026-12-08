import { SlidersHorizontal } from 'lucide-react';
import FilterChipGroup from './FilterChipGroup';
import SearchInput from '@/shared/components/SearchInput';
import { type StageFilter, type Stadium } from '@/features/catalog/types';
import Listbox from '@/shared/components/Listbox';

const STAGE_OPTIONS: StageFilter[] = [
  'Todas',
  'Fase de grupos',
  'Dieciseisavos',
  'Octavos',
  'Cuartos',
  'Semifinales',
  'Tercer puesto',
  'Final',
];

type MatchFilterProps = {
  query: string;
  setQuery: (query: string) => void;
  stage: StageFilter;
  setStage: (stage: StageFilter) => void;
  stadiums: Stadium[];
  stadiumId: string;
  setStadiumId: (stadium: string) => void;
};

export default function MatchFilter({
  query,
  setQuery,
  stage,
  setStage,
  stadiums,
  stadiumId,
  setStadiumId,
}: MatchFilterProps) {
  return (
    <div className="mt-6 flex flex-col gap-4 rounded-xl border border-border/60 bg-card p-4">
      <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
        <SlidersHorizontal className="size-4" />
        Filtro
      </div>

      <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
        <div className="flex-1">
          <SearchInput value={query} onChange={setQuery} placeholder="Buscar por equipo..." />
        </div>
        <div className="w-full shrink-0 lg:w-64">
          <Listbox
            options={stadiums.map((stadium) => ({ value: stadium.id, label: stadium.name }))}
            value={stadiumId}
            onChange={setStadiumId}
            placeholder="Seleccionar estadio"
          />
        </div>
      </div>

      <FilterChipGroup
        options={STAGE_OPTIONS}
        value={stage}
        onChange={setStage}
        variant="primary"
      />
    </div>
  );
}
