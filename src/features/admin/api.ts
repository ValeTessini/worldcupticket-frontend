import { apiFetch } from '@/shared/api/client';
import type { Stadium, TeamApi } from '@/features/catalog/types';
import type { AdminMatch, AdminStadiumSector, MatchRequest, SalesReport } from './types';

export function getAdminMatches() {
  return apiFetch<AdminMatch[]>('/api/catalog/matches', { method: 'GET' });
}

export function getAdminStadiums() {
  return apiFetch<Stadium[]>('/api/catalog/stadiums', { method: 'GET' });
}

export function getAdminTeams() {
  return apiFetch<TeamApi[]>('/api/catalog/teams', { method: 'GET' });
}

export function getSalesReport() {
  return apiFetch<SalesReport>('/api/sales/admin/reports/summary', { method: 'GET' });
}

export function createMatch(request: MatchRequest) {
  return apiFetch<AdminMatch>('/api/catalog/admin/matches', {
    method: 'POST',
    body: JSON.stringify(request),
  });
}

export function updateMatch(id: string, request: MatchRequest) {
  return apiFetch<AdminMatch>(`/api/catalog/admin/matches/${id}`, {
    method: 'PUT',
    body: JSON.stringify(request),
  });
}

export function setMatchSales(id: string, enabled: boolean) {
  return apiFetch<AdminMatch>(`/api/catalog/admin/matches/${id}/sales`, {
    method: 'PATCH',
    body: JSON.stringify({ enabled }),
  });
}

export function deleteMatch(id: string) {
  return apiFetch<void>(`/api/catalog/admin/matches/${id}`, { method: 'DELETE' });
}

export function updateStadiumSectors(id: string, sectors: AdminStadiumSector[]) {
  return apiFetch<Stadium>(`/api/catalog/admin/stadiums/${id}/sectors`, {
    method: 'PUT',
    body: JSON.stringify(sectors),
  });
}
