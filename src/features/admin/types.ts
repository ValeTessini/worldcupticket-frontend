import type { MatchApi, Stadium, StadiumSector, TeamApi } from '@/features/catalog/types';

export type MatchRequest = {
  stadiumId: string;
  sectorsPrice: Array<{ sectorId: string; price: number }>;
  localTeamId: string;
  awayTeamId: string;
  date: string;
  stage: MatchApi['stage'];
  salesEnabled: boolean;
};

export type SalesSectorReport = {
  matchId: string;
  sectorId: string;
  quantity: number;
  revenue: number;
};

export type SalesReport = {
  completedOrders: number;
  ticketsSold: number;
  totalRevenue: number;
  bySector: SalesSectorReport[];
};

export type AdminMatch = MatchApi;
export type AdminStadium = Stadium;
export type AdminStadiumSector = StadiumSector;
export type AdminTeam = TeamApi;
