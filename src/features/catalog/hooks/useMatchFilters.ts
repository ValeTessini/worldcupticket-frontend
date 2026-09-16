import { useState } from 'react';
import type { Match, StageFilter } from '@/features/catalog/types';

function normalize(text: string) {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '');
}

export function useMatchFilters(matches: Match[]) {
  /* Solo se puede filtrar por selecciones */
  const [query, setQuery] = useState('');
  /* '' = sin filtrar por estadio. */
  const [stadiumId, setStadiumId] = useState('');
  const [stage, setStage] = useState<StageFilter>('Todas');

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
