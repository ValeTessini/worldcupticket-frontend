/** Las fases reales de un partido. */
export type Stage =
  | 'Fase de grupos'
  | 'Dieciseisavos'
  | 'Octavos'
  | 'Cuartos'
  | 'Semifinales'
  | 'Tercer puesto'
  | 'Final';

/** Lo que puede valer el filtro: una fase o el centinela "sin filtrar". */
export type StageFilter = Stage | 'Todas';

export const STAGE_LABELS: Record<MatchApi['stage'], Stage> = {
  GROUP_STAGE: 'Fase de grupos',
  ROUND_OF_32: 'Dieciseisavos',
  ROUND_OF_16: 'Octavos',
  QUARTER_FINALS: 'Cuartos',
  SEMI_FINALS: 'Semifinales',
  THIRD_PLACE: 'Tercer puesto',
  FINAL: 'Final',
};

export type TeamApi = {
  id: string;
  country: string;
  flag: string;
  group: string;
};

export type Team = {
  id: string;
  country: string;
  group?: string;
  /* El campo "flag" de Team guarda el codigo ISO 3166-1 alpha-2 en minuscula */
  flag: string;
};

/** Qué mapa visual (SVG) usa el front para este estadio — lo decide el backend. */
export type StadiumLayoutKey = 'GENERIC' | 'AZTECA';

export type Stadium = {
  id: string;
  name: string;
  city: string;
  country: string;
  sectors: StadiumSector[];
  layout: StadiumLayoutKey;
};

export type StadiumSector = {
  id: string;
  name: string;
  capacity: number;
  type: 'GENERAL' | 'VIP';
};

// La forma REAL que devuelve el back
export type MatchApi = {
  id: string;
  stadium: Stadium;
  sectorsPrice: SectorPrice[];
  localTeam: TeamApi;
  awayTeam: TeamApi;
  date: string;
  stage:
    | 'GROUP_STAGE'
    | 'ROUND_OF_32'
    | 'ROUND_OF_16'
    | 'QUARTER_FINALS'
    | 'SEMI_FINALS'
    | 'THIRD_PLACE'
    | 'FINAL';
  salesEnabled?: boolean;
  matchNumber?: number | null;
  localScore?: number | null;
  awayScore?: number | null;
  localPenaltyScore?: number | null;
  awayPenaltyScore?: number | null;
};

export type Match = {
  id: string;
  stage: Stage;
  group?: string;
  /* ISO local, ej. '2026-07-19T16:00' */
  date: string;
  home: Team;
  away: Team;
  stadium: Stadium;
  sectorsPrice: SectorPrice[];
  salesEnabled?: boolean;
  matchNumber?: number;
  homeScore?: number | null;
  awayScore?: number | null;
  homePenaltyScore?: number | null;
  awayPenaltyScore?: number | null;
};

export type SectorPrice = {
  sectorId: string;
  price: number;
};

export type StockItem = {
  sectorId: string;
  availableTickets: number;
};
