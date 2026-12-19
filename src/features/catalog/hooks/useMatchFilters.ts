import { useSearchParams } from 'react-router';
import { STAGE_LABELS, type Match, type StageFilter } from '@/features/catalog/types';

function normalize(text: string) {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '');
}

const STAGE_VALUES = new Set<string>(['Todas', ...Object.values(STAGE_LABELS)]);

export function useMatchFilters(matches: Match[]) {
  const [searchParams, setSearchParams] = useSearchParams();

  const query = searchParams.get('q') ?? '';
  const rawStage = searchParams.get('stage');
  const stage: StageFilter =
    rawStage && STAGE_VALUES.has(rawStage) ? (rawStage as StageFilter) : 'Todas';
  const stadiumId = searchParams.get('stadium') ?? '';

  function updateParam(key: string, value: string, defaultValue: string) {
    const next = new URLSearchParams(searchParams);
    if (!value || value === defaultValue) {
      next.delete(key);
    } else {
      next.set(key, value);
    }
    setSearchParams(next, { replace: true });
  }

  const setQuery = (value: string) => updateParam('q', value, '');
  const setStadiumId = (value: string) => updateParam('stadium', value, '');
  const setStage = (value: StageFilter) => updateParam('stage', value, 'Todas');

  const normalizedQuery = normalize(query.trim());

  const filteredMatches = matches.filter((match) => {
    const matchesQuery =
      normalize(match.home.country).includes(normalizedQuery) ||
      normalize(match.away.country).includes(normalizedQuery);
    const matchesStadium = stadiumId === '' || match.stadium.id === stadiumId;
    const matchesStage = match.stage === stage || stage === 'Todas';

    return matchesQuery && matchesStadium && matchesStage;
  });

  return { filteredMatches, query, setQuery, stadiumId, setStadiumId, stage, setStage };
}
