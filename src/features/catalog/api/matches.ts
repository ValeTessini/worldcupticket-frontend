import { apiFetch } from '@/shared/api/client';
import { STAGE_LABELS, type Match, type MatchApi, type Team, type TeamApi } from '../types';

export async function getMatches() {
  const matches = await apiFetch<MatchApi[]>('/api/catalog/matches', {
    method: 'GET',
  });

  return matches.map((match) => toMatch(match));
}

export async function getMatch(id: string) {
  const match = await apiFetch<MatchApi>(`/api/catalog/matches/${id}`, {
    method: 'GET',
  });

  return toMatch(match);
}

export function toMatch(dto: MatchApi): Match {
  return {
    id: dto.id,
    stage: STAGE_LABELS[dto.stage],
    group: dto.localTeam.group,
    date: dto.date,
    home: toTeam(dto.localTeam),
    away: toTeam(dto.awayTeam),
    stadium: dto.stadium,
    sectorsPrice: dto.sectorsPrice,
    salesEnabled: dto.salesEnabled ?? true,
    matchNumber: dto.matchNumber ?? undefined,
    homeScore: dto.localScore ?? null,
    awayScore: dto.awayScore ?? null,
    homePenaltyScore: dto.localPenaltyScore ?? null,
    awayPenaltyScore: dto.awayPenaltyScore ?? null,
  };
}

function toTeam(dto: TeamApi): Team {
  return {
    id: dto.id,
    country: dto.country,
    group: dto.group,
    flag: dto.flag,
  };
}
